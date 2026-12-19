import { CATEGORIES } from "../data/sign-categories.js";
import { $, $$ } from "../utils/dom.js";
import { getSignSVG } from "../utils/svg.js";

// Feature state: the active category is kept here instead of in shared DOM attributes.
let activeFilter = "all";

function titleCase(value) {
  return value.charAt(0) + value.slice(1).toLowerCase();
}

export function renderSignGuide() {
  const guide = $("#guide");
  const query = $("#q").value.trim().toLowerCase();
  const chips = $("#chips");
  const empty = $("#empty");
  const total = CATEGORIES.reduce((count, category) => count + category.signs.length, 0);

  chips.innerHTML = [
    { id: "all", label: `Todas (${total})` },
    ...CATEGORIES.map((category) => ({
      id: category.id,
      label: titleCase(category.title),
    })),
  ]
    .map(
      ({ id, label }) =>
        `<button type="button" class="chip" data-f="${id}" aria-pressed="${id === activeFilter}">${label}</button>`,
    )
    .join("");

  let visible = 0;
  guide.innerHTML = CATEGORIES.filter(
    (category) => activeFilter === "all" || activeFilter === category.id,
  )
    .map((category) => {
      const signs = category.signs.filter((sign) => {
        if (!query) return true;
        return [sign.num, sign.name, sign.how, sign.meaning, sign.cue, category.title].some(
          (value) => value.toLowerCase().includes(query),
        );
      });
      if (!signs.length) return "";

      visible += signs.length;
      return `
        <section class="sec" id="${category.id}">
          <div class="sec-head">
            <div>
              <h2>${titleCase(category.title)}</h2>
              <p>${category.description}</p>
            </div>
            <span class="count">${signs.length} ${signs.length === 1 ? "seña" : "señas"}</span>
          </div>
          <div class="grid">
            ${signs
              .map(
                (sign) => `
                  <article class="card sign">
                    <header><span class="num">${sign.num}</span><h3>${sign.name}</h3></header>
                    <figure>${getSignSVG(sign.num)}<figcaption>${sign.cue}</figcaption></figure>
                    <div class="body">
                      <div><h4>Cómo hacerla</h4><p>${sign.how}</p></div>
                      <div><h4>Qué significa</h4><p>${sign.meaning}</p></div>
                    </div>
                  </article>`,
              )
              .join("")}
          </div>
        </section>`;
    })
    .join("");

  empty.hidden = visible > 0;
  const status = $("#playbackStatus");
  if (status) {
    status.textContent = visible === 0
      ? "No se encontraron señas."
      : `${visible} ${visible === 1 ? "seña encontrada" : "señas encontradas"}.`;
  }
}

export function initSignGuide() {
  $("#q").addEventListener("input", renderSignGuide);
  $("#chips").addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;

    activeFilter = chip.dataset.f;
    $$(".chip").forEach((item) =>
      item.setAttribute("aria-pressed", String(item.dataset.f === activeFilter)),
    );
    renderSignGuide();
  });
  renderSignGuide();
}
