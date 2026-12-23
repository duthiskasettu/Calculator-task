(() => {
  const css = document.createElement("style");
  css.textContent = "button{transition:transform .1s,filter .1s} button:hover{filter:brightness(.92)} button:active,button.pressed{transform:scale(.93);filter:brightness(.85)} button:focus-visible{outline:3px solid #f59e0b}";
  document.head.appendChild(css);

  const keys = {
    "+": ["+", "\u2795"], "-": ["-", "\u2212", "\u2013", "\u2796"],
    "*": ["\u00d7", "*", "\u2716"], "/": ["\u00f7", "/", "\u2797"],
    "Enter": ["="], "=": ["="], "Escape": ["C", "AC"], "Backspace": ["\u232b"]
  };

  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const names = keys[e.key] || (/^[0-9.%]$/.test(e.key) ? [e.key] : null);
    if (!names) return;
    const button = [...document.querySelectorAll("button")]
      .find(b => names.includes(b.textContent.replace(/\uFE0F/g, "").trim()));
    if (!button) return;

    e.preventDefault();
    e.stopImmediatePropagation();
    button.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1 }));
    button.classList.add("pressed");
    setTimeout(() => button.classList.remove("pressed"), 120);
  }, true);
})();
