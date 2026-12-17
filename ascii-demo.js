(() => {
  const samples = {
    cat: [" /\\_/\\", "( o.o )", " > ^ <", " /   \\", "(_____)"],
    rocket: ["    /\\", "   /  \\", "  |    |", "  | () |", "  |    |", " /|    |\\", "/_|____|_\\", "   /\\/\\", "    \\/"],
    mountains: ["         /\\", "        /  \\      /\\", "   /\\  /    \\    /  \\", "  /  \\/      \\  /    \\", " /            \\/      \\", "/______________________\\"]
  };
  Object.assign(samples, {"dog":[" / \\__","(    @\\___"," /         O","/   (_____/","/_____/"],"tree":["    /\\","   /  \\","  /____\\","   /  \\","  /____\\","    ||"],"boat":["    |\\","    | \\","    |__\\"," ___|____"," \\______/","~~~~~~~~~~"],"computer":[" __________","|          |","|   >_     |","|__________|","    |__|","  ________"],"flower":["  .-.-."," (  o  )","  '-'-'","    |","  \\ | /","   \\|/"],"castle":[" _   _   _","| |_| |_| |","|         |","|  [] []  |","|    _    |","|___| |___|"],"car":["    ______"," __/|_||_\\`.__","(   _    _ _\\"," `-(_)---(_)-'"]});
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
  select.addEventListener("change", play);
  show();
})();