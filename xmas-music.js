/* Unspoken Christmas music: a tiny original bell arrangement of the public-domain Jingle Bells melody. */
(function () {
  if (document.getElementById("unspoken-xmas-audio-control")) return;
  var button = document.createElement("button");
  button.id = "unspoken-xmas-audio-control";
  button.type = "button";
  button.textContent = "♫ Play Christmas bells";
  button.setAttribute("aria-pressed", "false");
  button.setAttribute("aria-label", "Play Christmas bell music");
  button.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:9999;padding:12px 16px;border:1px solid #d9c6a0;border-radius:999px;background:#123d2b;color:#fff8e9;font:13px Georgia,serif;letter-spacing:.2px;box-shadow:0 5px 20px rgba(0,0,0,.25);cursor:pointer;";
  document.body.appendChild(button);

  var ctx = null, timer = null, playing = false, nextTime = 0, noteIndex = 0;
  var melody = [
    [659.25,.22],[659.25,.22],[659.25,.44],[659.25,.22],[659.25,.22],[659.25,.44],
    [659.25,.22],[783.99,.22],[523.25,.30],[587.33,.30],[659.25,.60],
    [698.46,.22],[698.46,.22],[698.46,.30],[698.46,.22],[698.46,.22],[698.46,.30],
    [698.46,.22],[659.25,.22],[659.25,.30],[659.25,.22],[587.33,.22],[587.33,.22],[659.25,.22],[587.33,.44],[783.99,.44]
  ];
  function bell(freq, start, duration) {
    var fundamental = ctx.createOscillator();
    var overtone = ctx.createOscillator();
    var gain = ctx.createGain();
    var overtoneGain = ctx.createGain();
    fundamental.type = "sine";
    overtone.type = "sine";
    fundamental.frequency.setValueAtTime(freq, start);
    overtone.frequency.setValueAtTime(freq * 2.76, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.12, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration + 0.65);
    overtoneGain.gain.setValueAtTime(0.0001, start);
    overtoneGain.gain.exponentialRampToValueAtTime(0.025, start + 0.01);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, start + duration + 0.35);
    fundamental.connect(gain); gain.connect(ctx.destination);
    overtone.connect(overtoneGain); overtoneGain.connect(ctx.destination);
    fundamental.start(start); overtone.start(start);
    fundamental.stop(start + duration + 0.7); overtone.stop(start + duration + 0.4);
  }
  function schedule() {
    if (!playing || !ctx) return;
    while (nextTime < ctx.currentTime + 1.2) {
      var note = melody[noteIndex % melody.length];
      bell(note[0], nextTime, note[1]);
      nextTime += note[1] + 0.055;
      noteIndex++;
      if (noteIndex % melody.length === 0) nextTime += 1.0;
    }
  }
  function stop() {
    playing = false;
    if (timer) window.clearInterval(timer);
    timer = null;
    if (ctx && ctx.state !== "closed") ctx.suspend();
    button.textContent = "♫ Play Christmas bells";
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", "Play Christmas bell music");
  }
  button.addEventListener("click", function () {
    if (playing) { stop(); return; }
    var AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      button.textContent = "Music unavailable in this browser";
      return;
    }
    if (!ctx || ctx.state === "closed") ctx = new AudioContext();
    ctx.resume().then(function () {
      playing = true;
      nextTime = ctx.currentTime + 0.08;
      schedule();
      timer = window.setInterval(schedule, 250);
      button.textContent = "♫ Pause Christmas bells";
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", "Pause Christmas bell music");
    }).catch(stop);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && playing) stop();
  });
})();