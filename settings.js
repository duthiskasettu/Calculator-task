(() => {
  const oldToggle = document.getElementById("soundToggle");
  if (oldToggle) oldToggle.checked = false;
  document.getElementById("settingsBtn")?.remove();
  document.getElementById("settings")?.remove();

  const box = document.createElement("div");
  box.style.cssText = "position:absolute;top:10px;right:10px;text-align:right;z-index:10";
  box.innerHTML = '<button type="button">&#9881;</button><div hidden><button type="button">Sound: ON</button></div>';
  const title = [...document.querySelectorAll("h1,h2,h3")].find(h => h.textContent.includes("My Calculator")); const card = title ? title.parentElement : document.body; card.style.position = "relative"; card.appendChild(box);

  const [gear, toggle] = box.querySelectorAll("button");
  const panel = box.querySelector("div");
  const style = "width:auto;padding:8px 14px;margin:2px;border:1px solid #ccc;border-radius:8px;background:#fff;color:#000;font-size:18px;cursor:pointer";
  gear.style.cssText = toggle.style.cssText = style;

  let soundOn = true;
  let audio;
  function beep() {
    if (!soundOn) return;
    audio = audio || new AudioContext();
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = 600;
    volume.gain.value = 0.1;
    tone.connect(volume).connect(audio.destination);
    tone.start();
    tone.stop(audio.currentTime + 0.06);
  }

  const closeMenu = (e) => { if (e.type === "keydown" || e.target !== gear) panel.hidden = true; }; document.addEventListener("click", closeMenu); document.addEventListener("keydown", closeMenu); gear.onclick = () => { panel.hidden = !panel.hidden; };
  toggle.onclick = () => {
    soundOn = !soundOn;
    toggle.textContent = soundOn ? "Sound: ON" : "Sound: OFF";
    beep();
  };

  document.addEventListener("click", (e) => {
    if (e.detail && !box.contains(e.target) && e.target.closest("button")) beep();
  }, true);
  document.addEventListener("keydown", (e) => {
    if (/^[0-9.+\-*/%=]$/.test(e.key) || ["Enter", "Backspace", "Escape"].includes(e.key)) beep();
  });
})();


