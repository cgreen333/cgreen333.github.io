(() => {
  const samples = {
    cat: [" /\\_/\\", "( o.o )", " > ^ <", " /   \\", "(_____)"],
    rocket: ["    /\\", "   /  \\", "  |    |", "  | () |", "  |    |", " /|    |\\", "/_|____|_\\", "   /\\/\\", "    \\/"],
    mountains: ["         /\\", "        /  \\      /\\", "   /\\  /    \\    /  \\", "  /  \\/      \\  /    \\", " /            \\/      \\", "/______________________\\"]
  };
  const root = document.getElementById("ascii-project");
  if (!root) return;
  const select = root.querySelector("#ascii-sample");
  const output = root.querySelector("#ascii-art");
  const status = root.querySelector("#ascii-status");
  let timer;
  function show() {
    clearTimeout(timer);
    output.textContent = samples[select.value].join("\n");
    status.textContent = "Complete";
  }
  function play() {
    clearTimeout(timer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show();
      return;
    }
    const rows = samples[select.value];
    const frame = rows.map(() => "");
    let row = rows.length - 1;
    status.textContent = "Animating...";
    function step() {
      frame[row] = rows[row];
      output.textContent = frame.join("\n");
      if (--row >= 0) timer = setTimeout(step, 80);
      else status.textContent = "Complete";
    }
    step();
  }
  root.querySelector("#ascii-play").addEventListener("click", play);
  root.querySelector("#ascii-show").addEventListener("click", show);
  select.addEventListener("change", play);
  show();
})();