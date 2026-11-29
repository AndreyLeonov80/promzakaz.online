(() => {
  "use strict";

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    }));
  }

  const filters = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".opportunity-card[data-category]");
  filters.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    cards.forEach(card => {
      card.hidden = !(filter === "all" || card.dataset.category === filter);
    });
  }));

  const form = document.querySelector("#pilot-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const company = String(data.get("company") || "").trim();
      const goal = String(data.get("goal") || "").trim();
      const sources = String(data.get("sources") || "").trim();
      if (!name || !goal) {
        document.querySelector("#form-feedback").textContent = "Пожалуйста, заполните имя и выберите задачу.";
        return;
      }
      const subject = encodeURIComponent("InvestFlow — обсуждение пилотного проекта");
      const body = encodeURIComponent(
        `Здравствуйте!\n\nХочу обсудить пилот InvestFlow.\n\nИмя: ${name}\nКомпания / отрасль: ${company || "Не указано"}\nЗадача: ${goal}\nДоступные данные: ${sources || "Пока не указано"}\n\nПрошу связаться со мной для обсуждения следующего шага.`
      );
      document.querySelector("#form-feedback").textContent = "Открываем почтовое приложение с подготовленным текстом обращения.";
      window.location.href = `mailto:?subject=${subject}&body=${body}`;
    });
  }
})();