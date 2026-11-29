(function () {
  "use strict";

  const tabs = Array.from(document.querySelectorAll("[role=tab][data-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-panel]"));
  const order = tabs.map((tab) => tab.dataset.tab);

  function select(name, focusTab) {
    if (!order.includes(name)) return;
    for (const tab of tabs) {
      const selected = tab.dataset.tab === name;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focusTab) tab.focus();
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.panel !== name;
    }
    if (history.replaceState) {
      history.replaceState(null, "", "#demo-" + name);
    }
  }

  for (const tab of tabs) {
    tab.addEventListener("click", () => select(tab.dataset.tab, false));
    tab.addEventListener("keydown", (event) => {
      const index = order.indexOf(tab.dataset.tab);
      let next = -1;
      if (event.key === "ArrowRight") next = (index + 1) % order.length;
      if (event.key === "ArrowLeft") next = (index - 1 + order.length) % order.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = order.length - 1;
      if (next >= 0) {
        event.preventDefault();
        select(order[next], true);
      }
    });
  }

  const initial = location.hash.startsWith("#demo-") ? location.hash.slice(6) : "";
  if (initial) {
    select(initial, false);
    const section = document.getElementById("demo");
    if (section) requestAnimationFrame(() => section.scrollIntoView({ block: "start", behavior: "instant" }));
  }
  window.addEventListener("hashchange", () => {
    if (!location.hash.startsWith("#demo-")) return;
    select(location.hash.slice(6), false);
    const section = document.getElementById("demo");
    if (section) section.scrollIntoView({ block: "start", behavior: "instant" });
  });

  const dialog = document.getElementById("shot-dialog");
  const dialogImage = document.getElementById("shot-image");
  const dialogCaption = document.getElementById("shot-caption");
  const closeButton = document.getElementById("shot-close");

  for (const button of document.querySelectorAll("[data-zoom]")) {
    button.addEventListener("click", () => {
      if (!dialog || !dialogImage || !dialogCaption) return;
      dialogImage.src = button.dataset.zoom;
      dialogImage.alt = button.dataset.alt || "";
      dialogCaption.textContent = button.dataset.caption || "";
      if (typeof dialog.showModal === "function") dialog.showModal();
    });
  }

  if (closeButton) {
    closeButton.addEventListener("click", () => {
      if (dialog && typeof dialog.close === "function") dialog.close();
    });
  }

  if (dialog) {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }
})();
