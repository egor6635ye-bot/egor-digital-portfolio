/* A self-contained, in-memory walkthrough. No profile, account or network calls. */
(() => {
  "use strict";
  // Selected icons from EVOLIFT (Lucide, see lucide-license.txt).
  const paths = {
    "Activity": "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/>",
    "BicepsFlexed": "<path d=\"M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1\"/><path d=\"M15 14a5 5 0 0 0-7.584 2\"/><path d=\"M9.964 6.825C8.019 7.977 9.5 13 8 15\"/>",
    "ChartNoAxesCombined": "<path d=\"M12 16v5\"/><path d=\"M16 14v7\"/><path d=\"M20 10v11\"/><path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\"/><path d=\"M4 18v3\"/><path d=\"M8 14v7\"/>",
    "Check": "<path d=\"M20 6 9 17l-5-5\"/>",
    "CircleCheck": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>",
    "Droplet": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\"/>",
    "Dumbbell": "<path d=\"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z\"/><path d=\"m2.5 21.5 1.4-1.4\"/><path d=\"m20.1 3.9 1.4-1.4\"/><path d=\"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z\"/><path d=\"m9.6 14.4 4.8-4.8\"/>",
    "Flame": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\"/>",
    "Footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>",
    "Gauge": "<path d=\"m12 14 4-4\"/><path d=\"M3.34 19a10 10 0 1 1 17.32 0\"/>",
    "LayoutGrid": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>",
    "Moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>",
    "Play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>",
    "Utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/><path d=\"M7 2v20\"/><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>",
    "Zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/>"
};
  const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[key] + '</svg>';
  const logo = '<svg viewBox="0 0 46 36" fill="currentColor" aria-hidden="true"><path d="M10 2h35L38 10H7Z M6 14h30l-7 8H3Z M2 26h25l-7 8H0Z"/></svg>';
  const dialog = document.querySelector("#evo");
  const demo = dialog.querySelector(".demo-phone");
  const sections = {
    home: ["Обзор", "LayoutGrid"],
    gym: ["Тренировка", "Dumbbell"],
    food: ["Питание", "Utensils"],
    stats: ["Аналитика", "ChartNoAxesCombined"],
  };
  const clean = () => ({page: "home", reserve: 2, done: false, water: 0, metric: "steps"});
  let state = clean();
  const number = x => x.toLocaleString("ru-RU");
  const goals = () => 3 + Number(state.done) + Number(state.water > 0);
  const navbar = page => '<span class="fit-nav">' + Object.entries(sections)
    .map(([k, [title, glyph]]) => `<button type="button" aria-pressed="${page === k}" data-screen="${k}">${icon(glyph)}${title}</button>`).join("") + '</span>';
  const brand = () => `<span class="fit-brand">${logo}EVOLIFT<span>ДЕМО</span></span>`;
  const panelHead = (name, title) => `<span class="fit-head">${icon(name)}${title}</span>`;
  const bar = (pct, color = "var(--acid)") => `<span class="fit-bar"><span style="width:${pct}%;background:${color}"></span></span>`;
  function ring(count, id) {
    const n = count * 20;
    return `<span class="fit-ring">
      <svg viewBox="0 0 240 240" aria-hidden="true">
        <defs><linearGradient id="titan-${id}" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#f6ffbc"/><stop offset=".25" stop-color="#b6fa27"/><stop offset=".57" stop-color="#6b9412"/><stop offset="1" stop-color="#d6ff69"/></linearGradient></defs>
        <g fill="none" transform="rotate(-90 120 120)">
          <circle cx="120" cy="120" r="115" stroke="#fcffeb40" stroke-dasharray="1 5" stroke-width="4"/>
          <circle cx="120" cy="120" r="105" stroke="url(#titan-${id})" stroke-width="1.6"/>
          <circle cx="120" cy="120" r="94" stroke="#2b3123" stroke-width="14"/>
          <circle cx="120" cy="120" r="94" stroke="#c5ff42" stroke-width="14" pathLength="100" stroke-dasharray="${n} 100" class="fit-arc"/>
          <circle cx="120" cy="120" r="94" stroke="#d0ed7766" stroke-dasharray="1 3.92" stroke-width="13"/>
          <circle cx="120" cy="120" r="83" stroke="#adf92d77" stroke-width="1"/>
          <circle cx="120" cy="120" r="78" stroke="#ecffdb62" stroke-dasharray="2 12.455" stroke-width="3"/>
          <circle cx="120" cy="120" r="94" pathLength="100" stroke="black" stroke-width="15" stroke-dasharray=".65 19.35"/>
          <circle cx="214" cy="120" r="5" fill="#c6ff3d" transform="rotate(${n * 3.6} 120 120)"/>
        </g>
      </svg>
      ${icon("Zap")}<strong>${n}<sup>%</sup></strong><small>${count} из 5 целей</small>
    </span>`;
  }
  function home(id) {
    const stats = [["Flame", "Серия", "7 дн."], ["Footprints", "Шаги", "8 420"], ["Moon", "Сон", "7 ч 40 мин"]];
    return `<span class="fit-panel fit-hero">
      ${panelHead("Activity", "Прогресс дня")}${ring(goals(), id)}
      <span class="fit-daily">${stats.map(([glyph, k, v]) =>
        `<span>${icon(glyph)}<small>${k}</small><b>${v}</b></span>`).join("")}</span>
    </span>
    <span class="fit-panel fit-plan">
      ${panelHead("Dumbbell", "Тренировка дня")}
      <span class="fit-bell"></span>
      <b>Верх тела</b><small>Зал · Жим гантелей · 3 подхода</small>
      <button type="button" class="fit-action" data-screen="${state.done ? "stats" : "gym"}">
        ${state.done ? icon("Check") + "Смотреть результат" : icon("Play") + "Начать тренировку"}
      </button>
    </span>`;
  }
  function gym() {
    const {done, reserve} = state;
    return `<span class="fit-panel sets">
      ${panelHead("Dumbbell", "Жим гантелей")}
      <span class="fit-set labels"><span>Подход</span><span>кг</span><span>Раз</span><span>RPE</span><span>RIR</span></span>
      ${[1,2,3].map(i => {
        const ready = i < 3 || done, rir = i === 3 ? reserve : 4 - i;
        return `<span class="fit-set ${ready ? "recorded" : ""}"><span>${ready ? icon("CircleCheck") : i}</span><b>20</b><b>10</b><b>${10-rir}</b><b>${rir}</b></span>`;
      }).join("")}
      ${bar(done ? 100 : 200/3)}<small>${done ? 3 : 2} из 3 подходов</small>
    </span>
    <span class="fit-panel reserve">
    ${done
        ? `${panelHead("CircleCheck", "Тренировка записана")}
          <span class="fit-big">600 <small>кг</small></span><small>Объём · 20 кг × 10 повторов × 3</small>
          <button type="button" class="fit-action" data-screen="stats">Смотреть аналитику</button>
          <button type="button" class="fit-undo" data-act="undoSet">Отменить запись</button>`
        : `${panelHead("Gauge", "Запас повторов")}
          <span>Сколько повторов осталось в запасе?</span>
          <span class="fit-seg">${[0,1,2,3].map(v => `<button type="button" data-rir="${v}" aria-label="Повторов в запасе — ${v}" aria-pressed="${v === reserve}">${v}</button>`).join("")}</span>
          <small>Трудность (RPE) ${10 - reserve} · Запас (RIR) ${reserve}</small>
          <button type="button" class="fit-action" data-act="set">${icon("Check")}Записать подход</button>`}
    </span>`;
  }
  function food() {
    const items = [["Белки", 102, 140, "#bcf245"],["Жиры", 52, 80, "#b19aff"],["Углеводы", 174, 280, "#ffb55e"]];
    return `<span class="fit-panel macros">
      ${panelHead("Flame", "Энергия и КБЖУ")}
      <span class="fit-big">1 572 <small>/ 2 400 ккал</small></span>
      ${items.map(([name, value, total, color]) => `<span class="fit-meter"><b>${name}</b><span>${value} / ${total} г</span></span>${bar(100*value/total,color)}`).join("")}
    </span>
    <span class="fit-panel fit-water">
      ${panelHead("Droplet", "Вода")}
      <span class="fit-big">${number(state.water)} <small>/ 2 500 мл</small></span>
      <span class="wave" style="--level:${Math.min(state.water/2500*70,70)}%"></span>
      <span class="fit-seg">${[150,250,500].map(v=>`<button type="button" data-add="${v}" ${state.water+v>2500?"disabled":""}>+${v} мл</button>`).join("")}</span>
      <button type="button" class="fit-undo" data-act="resetWater" ${state.water ? "" : "disabled"}>Сбросить воду</button>
    </span>`;
  }
  function chart(id) {
    const values = {
      steps: [4210,6820,5130,7720,6910,9780,8420],
      kg: [450,0,540,0,480,0,state.done?600:0],
      water: [1600,1300,2050,1800,2300,2100,state.water],
    }[state.metric];
    const peak = Math.max(...values);
    const points = values.map((n,i) => [5 + i * 48, 132 - n / peak * 116]);
    const line = points.map(p => p.join(",")).join(" L");
    const amount = values.reduce((a,b)=>a+b,0);
    const unit = {kg:"кг",steps:"шагов",water:"мл"}[state.metric];
    return `<span class="fit-big">${number(amount)} <small>${unit} за неделю</small></span>
      <svg viewBox="0 0 298 143" class="fit-graph" aria-hidden="true">
        <defs><linearGradient id="fill-${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#bafa2a" stop-opacity=".42"/><stop offset="1" stop-color="#bbef26" stop-opacity="0"/></linearGradient></defs>
        ${[20,55,90,125].map(y => `<path d="M0 ${y} H298" stroke="#383b3c" stroke-dasharray="4 5"/>`).join("")}
        <path fill="url(#fill-${id})" d="M${line} V141 H5 Z"/>
        <path class="fit-line" stroke="#cbff4a" stroke-width="3" stroke-linejoin="round" fill="none" pathLength="1" d="M${line}"/>
        ${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#cbff4a"/>`).join("")}
      </svg><span class="fit-days">${["Пн","Вт","Ср","Чт","Пт","Сб","Вс"].map(d=>"<span>"+d+"</span>").join("")}</span>
      <small>Сегодня · ${number(values[6])} ${unit}</small>`;
  }
  function stats(id) {
    const groups = [["Грудь",state.done ? 9 : 6],["Спина",6],["Ноги",5]];
    return `<span class="fit-panel fit-trends">
      ${panelHead("Activity", "Динамика")}
      <span class="fit-seg">${[["steps","Шаги"],["kg","Объём"],["water","Вода"]].map(([k,l]) => `<button type="button" data-metric="${k}" aria-pressed="${state.metric === k}">${l}</button>`).join("")}</span>
      ${chart(id)}
    </span>
    <span class="fit-panel fit-groups">
      ${panelHead("BicepsFlexed","По мышцам")}
      ${groups.map(([name,n])=>`<span class="fit-meter"><b>${name}</b><span>${n} подх.</span></span>${bar(100*n/groups[0][1])}`).join("")}
    </span>`;
  }
  function screen(key, id) {
    return `${brand()}<span class="fit-title">${key === "home" ? "Обзор дня" : sections[key][0]}</span>
      <span class="fit-content">${({home,gym,food,stats})[key](id)}</span>${navbar(key)}`;
  }
  // The covers are noninteractive copies inside a single accessible button.
  document.querySelectorAll("[data-poster]").forEach(el => {
    const page = el.dataset.poster;
    el.innerHTML = screen(page, "poster-" + page)
      .replace(/<button type="button"/g, "<span").replace(/<\/button>/g,"</span>");
  });
  const guide = () => ({
    home: goals() === 5
      ? ["Все цели закрыты", "Кольцо заполнено. В аналитике можно сравнить шаги, объём тренировок и воду за неделю."]
      : ["Обзор дня", "На сегодня уже отмечены сон, самочувствие и питание. " +
          (!state.done ? "Нажмите «Начать тренировку» и запишите последний подход." : "Перейдите в питание и добавьте стакан воды.")],
    gym: state.done
      ? ["Подход записан", "Недельный объём вырос на 600 кг. Откройте аналитику, чтобы увидеть результат на графике."]
      : ["Нагрузка в зале", "Первые два подхода уже в журнале. Выберите, сколько повторов осталось в запасе. Оценка трудности изменится вместе с ответом."],
    food: ["Питание и вода", "Дневник суммирует калории, белки, жиры и углеводы. Добавьте воду и вернитесь к обзору, чтобы увидеть, как заполнится кольцо."],
    stats: ["Динамика за неделю", "Переключайте показатели на графике. Запишите подход или добавьте воду, чтобы увидеть, как изменятся итоги недели."],
  });
  function render(focusKey) {
    demo.innerHTML = screen(state.page, "walkthrough");
    const [title, note] = guide()[state.page];
    dialog.querySelector(".ev-notes h3").textContent = title;
    dialog.querySelector(".ev-notes p").textContent = note;
    dialog.querySelectorAll(".ev-tabs button").forEach(b =>
      b.setAttribute("aria-pressed", String(b.dataset.screen === state.page)));
    if (focusKey) {
      const dest = demo.querySelector(focusKey + ":not(:disabled)") ||
        demo.querySelector(".fit-action") || demo.querySelector('.fit-nav [aria-pressed="true"]');
      dest?.focus({preventScroll: true});
    }
  }
  dialog.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const data = button.dataset;
    let focusKey = demo.contains(button) ? '.fit-nav [aria-pressed="true"]' : "";
    if (data.screen) {
      state.page = data.screen;
      if (matchMedia("(max-width: 760px)").matches) dialog.scrollTop = 0;
    } else if (data.rir !== undefined) {
      state.reserve = Number(data.rir);
      focusKey = '[data-rir="' + data.rir + '"]';
    } else if (data.add) {
      state.water = Math.min(2500, state.water + Number(data.add));
      focusKey = '[data-add="' + data.add + '"]';
    } else if (data.act === "resetWater") {
      state.water = 0;
      focusKey = "[data-add]";
    } else if (data.metric) {
      state.metric = data.metric;
      focusKey = '[data-metric="' + data.metric + '"]';
    } else if (data.act === "set" || data.act === "undoSet") {
      state.done = data.act === "set";
      state.metric = "kg";
      focusKey = ".fit-action";
    } else if ("reset" in data) {
      state = clean();
    } else return;
    render(focusKey);
  });
  render();
})();
