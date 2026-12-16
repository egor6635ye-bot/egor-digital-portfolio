/* The original E outline in logo coordinates. No external 3D runtime. */
(() => {
  const panel = document.querySelector(".art");
  const canvas = panel.querySelector("canvas");

  const mode = panel.querySelector(".wire");
  const layersButton = panel.querySelector(".explode");
  const reset = panel.querySelector(".reset");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const { sin, cos, hypot, PI } = Math;
  const limit = (v, min, max) => Math.min(max, Math.max(min, v));
  const outline = [
    [132, 118],
    [319, 118],
    [291, 171],
    [167, 171],
    [151, 201],
    [274, 201],
    [246, 254],
    [123, 254],
    [106, 285],
    [230, 285],
    [202, 338],
    [17, 338],
  ].map(([x, y]) => [x - 168, 228 - y]);
  const sub = ([x, y], [a, b]) => [x - a, y - b];
  const move = ([x, y], [a, b], d) => [x + a * d, y + b * d];
  const unit = ([x, y]) => [x / hypot(x, y), y / hypot(x, y)];
  const normal = ([x, y]) => [-y, x];
  const cross = ([x, y], [a, b], [u, v]) =>
    (a - x) * (v - y) - (b - y) * (u - x);
  const corners = outline.map((p, i) => {
    const a = unit(sub(p, outline[(i + 11) % 12]));
    const b = unit(sub(outline[(i + 1) % 12], p));
    const na = normal(a),
      nb = normal(b);
    const m = 1 + a[0] * b[0] + a[1] * b[1];
    return { p, a, b, bisect: [(na[0] + nb[0]) / m, (na[1] + nb[1]) / m] };
  });
  // Each cross section uses the same sampling order so bevels join without seams.
  function ring(inset, z, angle) {
    const pts = [];
    for (const { p, a, b, bisect } of corners) {
      const o = move(p, bisect, -inset);
      const radius = 4.2;
      for (let j = 0; j <= 6; j++) {
        const t = j / 6,
          u = 1 - t;
        const pt = move(move(o, a, -radius * u * u), b, radius * t * t);
        const n = normal(unit([u * a[0] + t * b[0], u * a[1] + t * b[1]]));
        pts.push([...pt, z, n[0] * cos(angle), n[1] * cos(angle), sin(angle)]);
      }
    }
    return pts;
  }
  function geometry() {
    const faces = [],
      wire = [];
    let layer = 0;
    function cap(loop, material) {
      const pts = loop.slice();
      while (pts.length > 2) {
        const index = pts.findIndex((v, i) => {
          const a = pts[(i + pts.length - 1) % pts.length],
            c = pts[(i + 1) % pts.length];
          return (
            cross(a, v, c) < 0 &&
            !pts.some(
              (p) =>
                p !== v &&
                p !== a &&
                p !== c &&
                cross(a, v, p) <= 0 &&
                cross(v, c, p) <= 0 &&
                cross(c, a, p) <= 0,
            )
          );
        });
        if (index < 0) break;
        for (const v of [
          pts[(index + pts.length - 1) % pts.length],
          pts[index],
          pts[(index + 1) % pts.length],
        ])
          faces.push(...v, material, layer);
        pts.splice(index, 1);
      }
    }
    function join(a, b, m) {
      for (let i = 0; i < a.length; i++) {
        const j = (i + 1) % a.length;
        for (const v of [a[i], a[j], b[i], b[i], a[j], b[j]])
          faces.push(...v, m, layer);
      }
    }
    function trace(a, b) {
      const segment = (v, w) => wire.push(...v, 4, layer, ...w, 4, layer);
      a.forEach((v, i) => {
        const j = (i + 1) % a.length;
        segment(v, a[j]);
        segment(b[i], b[j]);
        if (i % 7 === 3) segment(v, b[i]);
      });
    }
    function slab(front, back, inset, bevel, material) {
      const f = [],
        b = [];
      for (let i = 0; i <= 6; i++) {
        const angle = (i * PI) / 12;
        const offset = inset + bevel * (1 - cos(angle));
        const rise = bevel * (1 - sin(angle));
        f.push(ring(offset, front - rise, angle));
        b.push(ring(offset, back + rise, -angle));
        if (i) {
          join(f[i - 1], f[i], material);
          join(b[i - 1], b[i], material);
        }
      }
      join(f[0], b[0], material);
      cap(f[6], material);
      cap(b[6], material);
      trace(f[0], b[0]);
    }
    parts.forEach((part, i) => {
      layer = 2 - i;
      slab(...part);
    });
    return { faces, wire };
  }
  const vertex = `
    attribute vec3 point, normal;
    attribute float material, layer;
    uniform float spread;
    uniform mat3 rotation;
    uniform vec2 projection;
    varying vec3 pos, norm, local;
    varying float mat;
    void main(){
      pos=rotation*(point+vec3(0.,0.,layer*spread));
      norm=rotation*normal;
      local=point;
      mat=material;
      float w=1.0-pos.z/870.0;
      gl_Position=vec4((pos.xy+vec2(-1.,1.))*projection,-pos.z/300.0,w);
    }`;
  const fragment = `
    precision highp float;
    varying vec3 pos,norm,local;
    varying float mat;
    float band(float v,float center,float width,float feather){
      return 1.-smoothstep(width,width+feather,abs(v-center));
    }
    void main(){
      if(mat>3.5){gl_FragColor=vec4(.76,1.,.04,.74+.16*pos.z/170.);return;}
      vec3 n=normalize(norm);
      vec3 view=normalize(vec3(0.,0.,870.)-pos);
      vec3 r=reflect(-view,n);
      float rim=pow(1.-max(0.,dot(n,view)),3.);
      float light=max(0.,dot(n,normalize(vec3(-.48,.8,.55))));
      float x=r.x*.93+r.y*.52+pos.x*.0022+pos.y*.0009;
      float y=r.y-.27*r.x+pos.y*.002;
      // Reflections of the long overhead softbox and two narrow studio strips.
      float key=band(x,-.64,.045,.36)+.74*band(x,.51,.035,.16);
      float streak=band(y,-.75,.024,.12)+.85*band(y,.51,.017,.19);
      float soft=band(x,-.34,.10,.55);
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5;
      float z=local.z;
      vec3 c;
      if(mat<.5){
        float edge=smoothstep(.04,.55,abs(z-37.));
        float strength=.54+.48*light+.11*key+.10*local.y/110.;
        vec3 base=mix(vec3(.48,.71,.004),vec3(.755,1.,.004),clamp(strength,0.,1.));
        c=base*(1.-edge*.24)+vec3(.062,.04,.145)*soft;
        c+=edge*(key*.49+streak*.56+rim*.18)*vec3(.94,1.,.74);
        c+=vec3(.09,.04,.21)*band(x,-1.06,.025,.18);
        c*=.64+.36*smoothstep(18.,23.,z);
        c+=grain*.018;
      }else if(mat<2.5){
        float core=step(1.5,mat);
        float env=.055+.20*light+.67*key+.38*soft+.72*streak+.18*rim;
        float fine=band(x,.24,.009,.05)+band(y,-.38,.01,.05);
        float grooves=.76+.24*cos(z*3.14159);
        float ends=smoothstep(0.,.9,min(abs(z-12.),abs(z+18.)));
        vec3 alloy=mix(vec3(.75,.82,.81),vec3(.29,.34,.30)*grooves,core);
        c=(env+.53*fine)*alloy;
        c+=vec3(.57,.82,.01)*(.48*exp(-abs(z-18.)*.25)+.6*exp(-abs(z+20.)*.25));
        c*=.6+.4*ends;
        c+=grain*.027;
      }else{
        c=vec3(.72,.99,.015)+vec3(.14,.08,.28)*key;
      }
      gl_FragColor=vec4(c,1.);
    }`;
  const parts = [
    [37, 18, 0, 3.8, 0], // satin lime
    [18, 12, 1.1, 1.4, 1], // polished metal
    [12, -18, 2, 2.2, 2], // milled core
    [-18, -23, 1.5, 1.1, 3], // light strip
    [-23, -38, 0.5, 3, 1],
  ];
  function camera(yaw, pitch, roll) {
    const a = cos(yaw),
      b = sin(yaw),
      c = cos(pitch),
      d = sin(pitch),
      e = cos(roll),
      f = sin(roll);
    const m = [
      a * e - b * d * f,
      a * f + b * d * e,
      -b * c,
      -c * f,
      c * e,
      d,
      b * e + a * d * f,
      b * f - a * d * e,
      a * c,
    ];

    // Fit the whole silhouette, including the bevel, at every rotation.
    const aspect = canvas.width / canvas.height;
    let extent = 0;
    for (const [x, y] of outline)
      for (const z of [-38 - 2 * spread, 37 + 2 * spread]) {
        const px = m[0] * x + m[3] * y + m[6] * z - 1;
        const py = m[1] * x + m[4] * y + m[7] * z + 1;
        const pz = m[2] * x + m[5] * y + m[8] * z;
        extent = Math.max(extent, Math.max(Math.abs(px), aspect * Math.abs(py)) / (1 - pz / 870));
      }
    const scale = 0.00476 / Math.max(1, (extent * 0.00476) / 0.926);
    return { m, scale, aspect };
  }
  // Software projection keeps the same model, camera and user controls on browsers without WebGL.
  function software() {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const layers = parts.map(([front, back, inset, b, material], i) => ({
      offset: 2 - i,
      front,
      back,
      material,
      loops: [
        [inset + b, front],
        [inset, front - b],
        [inset, back + b],
        [inset + b, back],
      ].map(([r, z]) => ring(r, z, 0).filter((_, i) => (i % 7) % 3 === 0)),
    }));
    function path(points) {
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let j = 1; j < points.length; j++)
        ctx.lineTo(points[j][0], points[j][1]);
      ctx.closePath();
    }
    function fill(points, color) {
      path(points);
      ctx.fillStyle = ctx.strokeStyle = color;
      ctx.fill();
      ctx.stroke();
    }
    function sheen(x0, y0, x1, y1, colors) {
      const gr = ctx.createLinearGradient(x0, y0, x1, y1);
      colors.forEach((v, i) => gr.addColorStop(i / (colors.length - 1), v));
      return gr;
    }
    function paint(yaw, pitch, roll, lines) {
      const { m, scale } = camera(yaw, pitch, roll);
      const w = canvas.width,
        h = canvas.height;
      let dz = 0;
      function project([x, y, z]) {
        z += dz;
        const depth = m[2] * x + m[5] * y + m[8] * z;
        const s = (w * 0.5 * scale) / (1 - depth / 870);
        return [
          w * 0.5 + s * (m[0] * x + m[3] * y + m[6] * z - 1),
          h * 0.5 - s * (m[1] * x + m[4] * y + m[7] * z + 1),
          depth,
        ];
      }
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = lines ? Math.max(1, w / 850) : 0.83;
      ctx.lineJoin = "round";
      const eye = m[8] * 870;
      const axis = w * (0.5 + 0.32 * m[6]);
      const green = sheen(axis - 0.47 * w, 0, axis + 0.42 * w, h, [
        "#9ce800",
        "#c2ff00",
        "#dfff42",
        "#c4ff04",
        "#acfa00",
      ]);
      const metal = sheen(0, h * 0.25, w, h * 0.75, [
        "#171a16",
        "#ccd3c8",
        "#5f685f",
        "#151813",
        "#fcfff0",
        "#787f74",
        "#363e36",
        "#eef9ea",
        "#252924",
      ]);
      const dark = sheen(0, h * 0.5, w, h * 0.82, [
        "#151912",
        "#454941",
        "#151914",
        "#373d32",
        "#1c2419",
      ]);
      const materials = [green, metal, dark, "#caff10"];
      // Draw the far plate first. Sort side walls within each plate to handle the two recesses in E.
      const distance = (l) =>
        Math.max(0, l.back + l.offset * spread - eye, eye - l.front - l.offset * spread);
      const order = layers.slice().sort((a, b) => distance(b) - distance(a));
      for (const { loops, material, front, back, offset } of order) {
        dz = offset * spread;
        const layers2d = loops.map((loop) => loop.map(project));
        if (lines) {
          ctx.strokeStyle = "rgba(194,255,0,0.73)";
          const a = layers2d[1],
            b = layers2d[2];
          path(a);
          ctx.stroke();
          path(b);
          ctx.stroke();
          ctx.beginPath();
          for (let i = 1; i < a.length; i += 3) {
            ctx.moveTo(a[i][0], a[i][1]);
            ctx.lineTo(b[i][0], b[i][1]);
          }
          ctx.stroke();
          continue;
        }
        const faces = [];
        for (let band = 0; band < 3; band++) {
          const a = layers2d[band],
            b = layers2d[band + 1];
          for (let i = 0; i < a.length; i++) {
            const j = (i + 1) % a.length;
            const v = [a[i], a[j], b[j], b[i]];
            if (cross(v[0], v[1], v[2]) > 0) continue;
            const depth = v.reduce((acc, p) => acc + p[2], 0);
            const c =
              material === 0
                ? band === 1
                  ? i % 9 < 3
                    ? "#aace05"
                    : "#799806"
                  : a[j][0] - a[i][0] > 0
                    ? "#f4ffaa"
                    : "#d2f759"
                : material === 1 && band !== 1
                  ? "#a4aa9d"
                  : materials[material];
            faces.push({ depth, v, c });
          }
        }
        faces.sort((a, b) => a.depth - b.depth);
        for (const face of faces) fill(face.v, face.c);
        if (eye > front + dz || eye < back + dz)
          fill(layers2d[eye > front + dz ? 0 : 3], materials[material]);
      }
    }
    return paint;
  }
  function renderer() {
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    if (!gl) return;
    const program = gl.createProgram();
    for (const [type, src] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ]) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
        throw new Error(gl.getShaderInfoLog(sh));
      gl.attachShader(program, sh);
      gl.deleteShader(sh);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const { faces, wire } = geometry();
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array(faces.concat(wire)),
      gl.STATIC_DRAW,
    );
    for (const [name, n, offset] of [
      ["point", 3, 0],
      ["normal", 3, 12],
      ["material", 1, 24],
      ["layer", 1, 28],
    ]) {
      const loc = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 32, offset);
    }
    const model = gl.getUniformLocation(program, "rotation"),
      distance = gl.getUniformLocation(program, "spread"),
      proj = gl.getUniformLocation(program, "projection");
    gl.blendFuncSeparate(
      gl.SRC_ALPHA,
      gl.ONE_MINUS_SRC_ALPHA,
      gl.ONE,
      gl.ONE_MINUS_SRC_ALPHA,
    );
    function draw(yaw, pitch, roll, lines) {
      const { m, scale, aspect } = camera(yaw, pitch, roll);
      gl.uniformMatrix3fv(model, false, m);
      gl.uniform1f(distance, spread);
      gl.uniform2f(proj, scale, scale * aspect);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (lines) {
        gl.disable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.drawArrays(gl.LINES, faces.length / 8, wire.length / 8);
      } else {
        gl.disable(gl.BLEND);
        gl.enable(gl.DEPTH_TEST);
        gl.drawArrays(gl.TRIANGLES, 0, faces.length / 8);
      }
    }
    return draw;
  }
  const Y = -0.47,
    X = -0.35,
    Z = 0.035;
  let draw,
    lines = false,
    spread = 0,
    targetSpread = 0,
    yaw = Y,
    pitch = X,
    ty = Y,
    tx = X,
    sweep = 0,
    tilt = 0,
    drag = null,
    raf = 0,
    visible = true,
    last = 0;
  function render() {
    draw(yaw, pitch, Z, lines);
  }
  function size(force = false) {
    const ratio = Math.min(
      2,
      window.devicePixelRatio || 1,
      1280 / canvas.clientWidth,
    );
    if (!canvas.clientWidth) return;
    const width = Math.round(canvas.clientWidth * ratio),
      height = Math.round(canvas.clientHeight * ratio);
    if (!force && canvas.width === width && canvas.height === height) return;
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    render();
  }
  function tick(time) {
    raf = 0;
    if (!visible || document.hidden || !draw) return;
    const blend = reduced.matches
      ? 1
      : 1 - Math.exp(-limit(time - last, 8, 50) / (drag ? 50 : 136));
    last = time;
    const dy = ty + sweep - yaw,
      dx = tx + tilt - pitch,
      ds = targetSpread - spread;
    spread += ds * blend;
    yaw += dy * blend;
    pitch += dx * blend;
    render();
    if ((Math.abs(dy) + Math.abs(dx) + Math.abs(ds) / 42) * (1 - blend) > 0.0005) wake();
  }
  function wake() {
    if (!raf && visible && draw) raf = requestAnimationFrame(tick);
  }
  const home = () => {
    targetSpread = 0;
    lines = false;
    layersButton.setAttribute("aria-pressed", "false");
    mode.setAttribute("aria-pressed", "false");
    ty = Y;
    tx = X;
    tilt = sweep = 0;
    wake();
  };
  function init() {
    try {
      draw = renderer() || software();
    } catch {
      draw = null;
    }
    if (!draw) {
      layersButton.hidden = mode.hidden = reset.hidden = true;
      canvas.setAttribute("aria-hidden", "true");
      canvas.tabIndex = -1;
      const notice = document.createElement("span");
      notice.role = "status";
      notice.textContent = "Статичный вид";
      panel.querySelector(".model-bar").append(notice);
      return;
    }
    size(true);
    panel.classList.add("ready");
    canvas.removeAttribute("aria-hidden");
    canvas.tabIndex = 0;
    layersButton.hidden = mode.hidden = reset.hidden = false;
  }
  function load() {
    if (draw) return;
    init();
    if (!draw) return;
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      draw = null;
      panel.classList.remove("ready");
      canvas.setAttribute("aria-hidden", "true");
      canvas.tabIndex = -1;
      layersButton.hidden = mode.hidden = reset.hidden = true;
    });
    canvas.addEventListener("webglcontextrestored", init);
    if ("ResizeObserver" in window)
      new ResizeObserver(() => {
        if (draw && visible) size();
      }).observe(canvas);
    else
      window.addEventListener("resize", () => {
        if (draw) size();
      });
    if ("IntersectionObserver" in window)
      new IntersectionObserver(([entry]) => {
        if (visible === entry.isIntersecting) return;
        visible = entry.isIntersecting;
        if (visible && draw) {
          size();
          wake();
        }
      }).observe(panel);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) wake();
    });
    reduced.addEventListener?.("change", home);
    canvas.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, yaw, pitch, id: e.pointerId };
      sweep = tilt = 0;
      ty = yaw;
      tx = pitch;
    };
    canvas.onpointermove = (e) => {
      if (!e.isPrimary) return;
      const w = canvas.clientWidth;
      if (drag) {
        ty = drag.yaw + ((e.clientX - drag.x) * 5) / w;
        tx = limit(drag.pitch + ((e.clientY - drag.y) * 2.8) / w, -1.35, 1.35);
      } else if (e.pointerType === "mouse" && !reduced.matches) {
        sweep = (e.offsetX / w - 0.5) * 0.49;
        tilt = (e.offsetY / canvas.clientHeight - 0.5) * 0.36;
      } else return;
      wake();
    };
    canvas.onpointerleave = () => {
      if (!drag) {
        sweep = tilt = 0;
        wake();
      }
    };
    canvas.onlostpointercapture = () => {
      const full = 2 * PI * Math.round(ty / (2 * PI));
      drag = null;
      ty -= full;
      yaw -= full;
      wake();
    };
    canvas.onkeydown = (e) => {
      if (e.key === "Home") {
        e.preventDefault();
        home();
        return;
      }
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
        return;
      e.preventDefault();
      ty +=
        (Number(e.key === "ArrowRight") - Number(e.key === "ArrowLeft")) * 0.28;
      tx = limit(
        tx +
          (Number(e.key === "ArrowDown") - Number(e.key === "ArrowUp")) * 0.21,
        -1.35,
        1.35,
      );
      wake();
    };
    mode.onclick = () => {
      lines = !lines;
      mode.setAttribute("aria-pressed", String(lines));
      wake();
    };
    layersButton.onclick = () => {
      targetSpread = targetSpread ? 0 : 43;
      layersButton.setAttribute("aria-pressed", String(Boolean(targetSpread)));
      sweep = tilt = 0;
      ty = targetSpread ? -1.02 : Y;
      tx = targetSpread ? -0.29 : X;
      wake();
    };
    reset.onclick = home;
  }
  if (
    navigator.connection?.saveData ||
    navigator.deviceMemory <= 2 ||
    reduced.matches
  ) {
    panel.querySelector(".enable").hidden = false;
    panel.querySelector(".enable").onclick = (e) => {
      e.currentTarget.hidden = true;
      load();
    };
  } else {
    // Defer creating the GPU context until someone reaches for the model.
    panel.classList.add("primed");
    layersButton.hidden = mode.hidden = reset.hidden = false;
    canvas.removeAttribute("aria-hidden");
    canvas.tabIndex = 0;
    const events = [
      "pointerenter",
      "pointerdown",
      "focusin",
      "click",
      "keydown",
    ];
    function start() {
      for (const type of events) panel.removeEventListener(type, start, true);
      panel.classList.remove("primed");
      load();
    }
    for (const type of events) panel.addEventListener(type, start, true);
  }
})();
