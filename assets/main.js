"use strict";
const $ = (q) => document.querySelector(q),
  all = (q) => document.querySelectorAll(q);
const menu = $("#menu"),
  nav = $("#nav");
function toggle(on) {
  nav.classList.toggle("navopen", on);
  menu.setAttribute("aria-expanded", String(on));
}
menu.onclick = () => toggle(!nav.classList.contains("navopen"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header")) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("navopen")) {
    toggle(false);
    menu.focus();
  }
});
const form = $("#brief"),
  { person, type, budget, task, channel, reply } = form.elements;
const prepared = $("#prepared"),
  statusBox = $("#status"),
  message = $("#message"),
  send = $("#send");
function resetPreview() {
  if (!prepared.hidden)
    statusBox.textContent = "Данные изменились. Подготовьте сообщение заново.";
  prepared.hidden = true;
  send.removeAttribute("href");
  message.value = "";
}
form.hidden = false;
form.noValidate = true;
function clearError(el) {
  el.removeAttribute("aria-invalid");
  el.removeAttribute("aria-describedby");
  el.parentElement.querySelector(".problem")?.remove();
}
function validate(el) {
  clearError(el);
  el.setCustomValidity("");
  if (el.disabled) return;
  if (el.required && !el.value.trim())
    el.setCustomValidity(
      el === person
        ? "Укажите имя."
        : el === task
          ? "Коротко опишите задачу."
          : "Укажите контакт для связи.",
    );
  else if (
    el === reply &&
    channel.selectedIndex === 1 &&
    !/^\+?[\d\s()–-]+$/.test(reply.value.trim())
  )
    el.setCustomValidity("Проверьте номер телефона.");
  else if (
    el === reply &&
    channel.selectedIndex === 1 &&
    !/^\d{7,15}$/.test(reply.value.replace(/\D/g, ""))
  )
    el.setCustomValidity("Введите от 7 до 15 цифр.");
}
function setChannel() {
  reply.disabled = reply.parentElement.hidden = channel.selectedIndex === 0;
  reply.required = !reply.disabled;
  const phone = channel.selectedIndex === 1;
  reply.type = phone ? "tel" : "text";
  $("#hint").textContent = phone ? "Номер телефона" : "Способ связи и контакт";
  reply.placeholder = phone ? "+7 900 000-00-00" : "Например, адрес почты";
  reply.setCustomValidity("");
  clearError(reply);
}
setChannel();
channel.onchange = () => {
  reply.value = "";
  setChannel();
  resetPreview();
};
form.addEventListener("input", (e) => {
  resetPreview();
  validate(e.target);
});
form.onsubmit = (e) => {
  e.preventDefault();
  [person, task, reply].forEach(validate);
  const errors = [person, task, reply].filter((el) => !el.validity.valid);
  for (const el of errors) {
    const note = document.createElement("span");
    note.className = "problem";
    note.id = el.name + "-error";
    note.textContent = el.validationMessage;
    el.after(note);
    el.setAttribute("aria-invalid", "true");
    el.setAttribute("aria-describedby", note.id);
  }
  if (errors.length) {
    errors[0].focus();
    return;
  }
  const text = [
    "Здравствуйте, Егор!",
    "Меня зовут " + person.value.trim() + ".",
    "Проект: " + type.value,
    "Бюджет: " + (budget.value.trim() || "обсудим"),
    "Задача: " + task.value.trim(),
    "Связь: " +
      channel.value +
      (reply.disabled ? "" : " — " + reply.value.trim()),
  ].join("\n");
  message.value = text;
  send.href = "https://t.me/gerasuka?text=" + encodeURIComponent(text);
  prepared.hidden = false;
  statusBox.textContent =
    "Сообщение подготовлено, но не отправлено. Если чат откроется без текста, скопируйте его из формы и вставьте в чат.";
  message.focus();
};
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    statusBox.textContent = "Текст скопирован. Отправьте его в чате.";
  } catch {
    message.focus();
    message.select();
    statusBox.textContent = "Текст выделен. Скопируйте его вручную.";
  }
};
all("[data-type]").forEach(
  (a) =>
    (a.onclick = () => {
      type.selectedIndex = +a.dataset.type;
      resetPreview();
    }),
);
const viewer = $("#viewer"),
  enlarged = $("#enlarged"),
  viewport = $("#viewport");
let openGallery;
function fitImage(reset = true) {
  if (reset) {
    viewport.classList.remove("magnified");
    $("#zoom").setAttribute("aria-pressed", "false");
    $("#zoom").textContent = "Увеличить";
  }
  viewport.scrollLeft = viewport.scrollTop = 0;
}
$("#zoom").onclick = () => {
  const on = viewport.classList.toggle("magnified");
  $("#zoom").textContent = on ? "Уместить" : "Увеличить";
  $("#zoom").setAttribute("aria-pressed", String(on));
  if (on) {
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
  } else fitImage();
};
viewer.querySelector(".close").onclick = () => viewer.close();
viewer.onclose = () => {
  fitImage();
  enlarged.removeAttribute("src");
  openGallery = null;
};
$("#prev").onclick = () => openGallery.move(-1);
$("#next").onclick = () => openGallery.move(1);
function swipe(el, move) {
  let origin;
  el.addEventListener("pointerdown", (e) => {
    if (e.isPrimary && e.button === 0 && !el.classList.contains("magnified"))
      origin = [e.clientX, e.clientY, e.pointerId];
  });
  el.addEventListener("pointercancel", () => (origin = null));
  el.addEventListener("pointerup", (e) => {
    if (!origin || origin[2] !== e.pointerId) return;
    const dx = e.clientX - origin[0],
      dy = Math.abs(e.clientY - origin[1]);
    origin = null;
    if (Math.abs(dx) > Math.max(38, dy * 1.35)) {
      move(dx > 0 ? -1 : 1);
      el.addEventListener("click", cancel, { once: true, capture: true });
      setTimeout(() => el.removeEventListener("click", cancel, true), 380);
    }
  });
  function cancel(e) {
    e.stopImmediatePropagation();
    e.preventDefault();
  }
}
swipe(viewport, (step) => openGallery.move(step));
function gallery(dialog) {
  const buttons = [...dialog.querySelectorAll("[data-shot]")];
  const stage = dialog.querySelector(".stage");
  const pic = stage.querySelector("img");
  const name = dialog.querySelector("h2").textContent;
  let index = 0;
  function sync() {
    fitImage();
    enlarged.src = pic.src;
    enlarged.alt = pic.alt;
    enlarged.classList.toggle("tall", pic.classList.contains("portrait"));
    $("#caption").textContent =
      pic.alt + " · " + (index + 1) + " / " + buttons.length;
  }
  function show(i) {
    index = (i + buttons.length) % buttons.length;
    const btn = buttons[index];
    for (const button of buttons)
      button.setAttribute("aria-pressed", String(button === btn));
    pic.src = "assets/" + btn.dataset.shot + ".webp";
    pic.alt = name + " — " + (btn.dataset.caption || btn.textContent);
    stage.setAttribute(
      "aria-label",
      "Увеличить изображение «" + btn.textContent + "» проекта " + name,
    );
    pic.classList.toggle("portrait", btn.dataset.shot === "mobile");
    if (!motion.matches && pic.animate)
      pic.animate(
        [
          { opacity: 0.42, transform: "translateY(4px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 220 },
      );
    if (viewer.open) sync();
  }
  function move(step) {
    show(index + step);
  }
  swipe(stage, move);
  buttons.forEach((b, i) => (b.onclick = () => show(i)));
  stage.onclick = () => {
    openGallery = { move };
    viewer.showModal();
    sync();
  };
  dialog.onkeydown = (e) => {
    if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
      if (buttons.includes(e.target)) buttons[index].focus();
    }
  };
  return show;
}
viewer.onkeydown = (e) => {
  if (
    !viewport.classList.contains("magnified") &&
    ["ArrowRight", "ArrowLeft"].includes(e.key)
  ) {
    e.preventDefault();
    openGallery.move(e.key === "ArrowRight" ? 1 : -1);
  }
};

const motion = matchMedia("(prefers-reduced-motion: reduce)");
let generated = "";
function startBrief(kind, description) {
  resetPreview();
  type.selectedIndex = kind;
  if (!task.value.trim() || task.value === generated) {
    task.value = generated = description;
    validate(task);
  }
  location.hash = "contact";
  form.scrollIntoView({block: "start"});
  person.focus({preventScroll: true});
}

// Keep direct case links independent of the anchors used to jump between cards.
const projects = {
  biysk3d: $("#caseBiysk"),
  gdk: $("#caseGdk"),
  evolift: $("#evo"),
  plotnikov: $("#plot"),
};
const briefs = {
  biysk3d: [7, "Хочу интерактивную карту с 3D-моделями и маршрутами, как в «БИЙСК 3D». "],
  gdk: [7, "Хочу сайт с 3D-моделью здания и панорамой, как у Бийского ГДК. "],
  evolift: [5, "Хочу приложение в Telegram с личным кабинетом и статистикой, как в EVOLIFT. "],
  plotnikov: [3, "Нужен каталог с фильтрами и заявкой на расчёт, как в PLOTNIKOV. "],
};
const galleries = new Map();
function caseRoute() {
  const name = location.hash.slice("#case-".length);
  return location.hash.startsWith("#case-") && Object.hasOwn(projects, name)
    ? name : null;
}
function showCase(key) {
  const dialog = projects[key];
  if (dialog.open) return;
  galleries.get(key)?.(0);
  dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector(".close").focus({preventScroll:true});
}
function fromLocation() {
  const key = caseRoute();
  for (const [name, dialog] of Object.entries(projects)) {
    if (name !== key && dialog.open) {
      if (viewer.open) viewer.close();
      dialog.close();
    }
  }
  if (key) {
    document.getElementById(key).scrollIntoView({behavior: "instant"});
    showCase(key);
  }
}
function outsideClose(dialog) {
  dialog.addEventListener("click", e => {
    const r = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right ||
      e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
  });
  dialog.querySelector(".close").onclick = () => dialog.close();
}
for (const trigger of all("[data-case]")) {
  trigger.onclick = () => {
    const key = trigger.dataset.case;
    if (!Object.hasOwn(projects, key)) return;
    history.pushState({caseReturn: location.hash}, "", "#case-" + key);
    showCase(key);
  };
}
for (const [key, dialog] of Object.entries(projects)) {
  if (dialog.querySelector(".stage")) galleries.set(key, gallery(dialog));
  outsideClose(dialog);
  dialog.addEventListener("close", () => {
    if (caseRoute() !== key) return;
    const hash = history.state?.caseReturn ?? "#" + key;
    history.replaceState(null, "", location.pathname + location.search + hash);
  });
  dialog.querySelector(".similar").onclick = () => {
    dialog.close();
    startBrief(...briefs[key]);
  };
  const button = dialog.querySelector(".share");
  let copyTimer;
  button.onclick = async () => {
    const url = new URL("#case-" + key, "https://egorfolio.pages.dev/").href;
    try {
      await navigator.clipboard.writeText(url);
      const note = button.querySelector("span");
      note.textContent = "Скопировано";
      button.classList.add("copied");
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        note.textContent = "Ссылка на кейс";
        button.classList.remove("copied");
      }, 2400);
    } catch {
      window.prompt("Скопируйте ссылку на кейс", url);
    }
  };
}
window.addEventListener("hashchange", fromLocation);
window.addEventListener("DOMContentLoaded", fromLocation);

// Choose a starting point for the brief without asking visitors to know service names.
const chooser = $("#match");
outsideClose(chooser);
const choices = [
  ["Узнать о компании", "Сколько информации нужно показать?", [
    ["Услуги, работы и контакты на одной странице", 0, "Соберу портфолио, список услуг и контакты. Ссылку удобно отправлять после знакомства.", "Нужна страница с услугами, примерами работ и контактами."],
    ["Несколько направлений с отдельными страницами", 2, "У каждой услуги будет своя страница с примерами и формой заявки. Посетитель сможет сразу перейти в нужный раздел.", "Нужен сайт компании с отдельными страницами услуг, примерами работ и формой заявки."],
  ]],
  ["Записаться или оставить заявку", "Откуда будут приходить заявки?", [
    ["Из рекламы или поиска", 1, "На одной странице покажу предложение, условия, примеры и форму записи. Заявки можно получать в Telegram.", "Нужен лендинг с описанием услуги, примерами и формой записи."],
    ["Из переписки в Telegram", 4, "Бот уточнит услугу и удобное время, соберёт контакты и передаст заявку вам.", "Нужен Telegram-бот для записи на услуги и сбора контактов."],
  ]],
  ["Выбрать или купить товар", "Как клиент оформит заказ?", [
    ["Оставит заявку на расчёт", 3, "Соберу каталог с фильтрами и карточками товаров. В заявке вы увидите, какую модель выбрал клиент.", "Нужен каталог с фильтрами, карточками и заявкой на расчёт."],
    ["Соберёт корзину и оплатит", 3, "Покупатель сможет выбрать варианты товара, оформить доставку и перейти к оплате. Способ оплаты подберём под ваш бизнес.", "Нужен интернет-магазин с корзиной, оформлением заказа, доставкой и оплатой."],
  ]],
  ["Пользоваться сервисом в Telegram", "Что клиент будет делать чаще?", [
    ["Отвечать на вопросы и получать напоминания", 4, "Для диалога подойдёт бот с кнопками, подсказками и напоминаниями по расписанию.", "Нужен Telegram-бот с кнопками и напоминаниями."],
    ["Работать с личным кабинетом и статистикой", 5, "Внутри Telegram откроется приложение с экранами для профиля, истории и графиков. Посмотрите, как это выглядит в EVOLIFT.", "Нужно мини-приложение в Telegram с личным кабинетом, историей и графиками."],
  ]],
  ["Удобнее пользоваться текущим сайтом", "Что хотите улучшить в первую очередь?", [
    ["Внешний вид и мобильную версию", 6, "Начну с проверки на телефоне. Разберу навигацию, размер текста и кнопок, затем предложу правки ключевых экранов.", "Хочу обновить дизайн и мобильную версию существующего сайта."],
    ["Формы, заявки и интеграции", 6, "Проверю путь от клика до получения заявки. Определим, какие поля оставить и куда передавать обращения.", "Нужно доработать формы и передачу заявок с существующего сайта."],
  ]],
];
const matchTitle = $("#matchTitle"), matchBody = $("#matchBody");
const changeChoice = $(".match-back button");
function step(group, result) {
  const items = group ? group[2] : choices;
  matchTitle.textContent = result ? type.options[result[1]].text : group ? group[1] : "Что нужно клиентам?";
  matchBody.replaceChildren();
  changeChoice.hidden = !group;
  changeChoice.onclick = () => step(result ? group : null);
  const addButton = (text, className, action) => {
    const el = document.createElement("button");
    el.type = "button";
    el.textContent = text;
    el.className = className;
    el.onclick = action;
    matchBody.append(el);
  };
  if (result) {
    const copy = document.createElement("p");
    copy.textContent = result[2];
    matchBody.append(copy);
    if (result[1] === 5 || result[1] === 3) {
      const key = result[1] === 5 ? "evolift" : "plotnikov";
      addButton(key === "evolift" ? "Попробовать EVOLIFT" : "Посмотреть PLOTNIKOV", "inline", () => {
        chooser.close();
        document.querySelector("#" + key + " [data-case]").click();
      });
    }
    addButton("Перенести в заявку", "btn lime", () => {
      chooser.close();
      startBrief(result[1], result[3] + " ");
    });
  } else {
    for (const item of items) {
      addButton(item[0], "match-option", () => group ? step(group, item) : step(item));
    }
  }
  chooser.scrollTop = 0;
  if (chooser.open) matchTitle.focus({preventScroll: true});
}
for (const button of all("[data-match]")) {
  button.hidden = false;
  button.onclick = () => {
    step();
    chooser.showModal();
    matchTitle.focus({preventScroll:true});
  };
}

if (!motion.matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("appear");
        io.unobserve(e.target);
      }
    }),
  );
  all("section").forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) io.observe(el);
  });
}

if ("IntersectionObserver" in window) {
  const bar = new IntersectionObserver(
    ([entry]) => {
      document.body.classList.toggle(
        "scrolled",
        entry.boundingClientRect.bottom <= 65,
      );
    },
    { rootMargin: "-65px 0px 0px 0px" },
  );
  bar.observe(document.querySelector(".hero"));
} else document.body.classList.add("scrolled");
const navigation = [...nav.querySelectorAll("a")];
const sections = navigation.map((link) => document.querySelector(link.hash));
if ("IntersectionObserver" in window) {
  const reached = new Set();
  const highlight = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        e.isIntersecting ? reached.add(e.target) : reached.delete(e.target);
      const current = sections.find((el) => reached.has(el));
      navigation.forEach((link, i) => {
        if (sections[i] === current)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-80px 0px -24% 0px" },
  );
  for (const section of sections) highlight.observe(section);
}
for (const cover of all(".cover")) {
  let frame = 0;
  cover.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || motion.matches || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const box = cover.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width,
        y = (e.clientY - box.top) / box.height;
      cover.style.setProperty("--ax", (0.5 - y) * 10 + "deg");
      cover.style.setProperty("--ay", (x - 0.5) * 12 + "deg");
      cover.style.setProperty("--light-x", x * 100 + "%");
      cover.style.setProperty("--light-y", y * 100 + "%");
    });
  });
  cover.addEventListener("pointerleave", () => {
    cancelAnimationFrame(frame);
    frame = 0;
    cover.style.removeProperty("--ax");
    cover.style.removeProperty("--ay");
  });
}
