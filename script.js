// Full Indian batting lineup
let players = [
  { name: "Rohit Sharma", runs: 0, out: false },
  { name: "KL Rahul", runs: 0, out: false },
  { name: "Virat Kohli", runs: 0, out: false },
  { name: "Shubman Gill", runs: 0, out: false },
  { name: "Suryakumar Yadav", runs: 0, out: false },
  { name: "Rishabh Pant", runs: 0, out: false },
  { name: "Hardik Pandya", runs: 0, out: false },
  { name: "Ravindra Jadeja", runs: 0, out: false },
  { name: "Bhuvneshwar Kumar", runs: 0, out: false },
  { name: "Mohammed Shami", runs: 0, out: false },
  { name: "Jasprit Bumrah", runs: 0, out: false }
];

let striker = 0;
let nonStriker = 1;
let nextPlayerIndex = 2;

let teamRuns = 0;
let wickets = 0;
let balls = 0;
let overs = 0;
let isFreeHit = false;

updateDisplay();

// Update scoreboard and player list
function updateDisplay() {
  document.getElementById("teamScore").innerText = `${teamRuns}/${wickets} (${overs}.${balls} Overs)`;

  let html = players.map((p, index) => {
    let classes = "";
    if (index === striker) classes = "striker";
    else if (index === nonStriker) classes = "non-striker";
    else if (p.out) classes = "out-player";

    return `<span class="${classes}">
              ${p.name}: ${p.runs}${index === striker ? '*' : ''}${p.out ? ' (Out)' : ''}
            </span>`;
  }).join("<br>");

  document.getElementById("playersList").innerHTML = html;
}





// Handle ball progression
function nextBall(valid) {
  if (valid) {
    balls++;
    if (balls === 6) {
      overs++;
      balls = 0;
      switchStriker(); // End of over switch
    }
  }
  isFreeHit = false;
  updateDisplay();
}

// Run scoring
function addRun(run) {
  if (wickets >= 10) { alert("All Out! Cannot add runs."); return; }

  teamRuns += run;
  players[striker].runs += run;

  if (run % 2 === 1) switchStriker(); // Odd runs switch striker

  nextBall(true);
}

// Extras
function wide() { if (wickets>=10) return; teamRuns++; updateDisplay(); }
function noball() { if (wickets>=10) return; teamRuns++; players[striker].runs++; isFreeHit=true; updateDisplay(); }
function bye() { if (wickets>=10) return; teamRuns++; nextBall(true); }
function legBye() { if (wickets>=10) return; teamRuns++; nextBall(true); }
function freeHit() { if (wickets>=10) return; teamRuns++; isFreeHit=true; updateDisplay(); }

// Wickets
function wicket() {
  if (wickets >= 10) { alert("All Out!"); return; }
  if (isFreeHit) { alert("No wicket on Free Hit!"); isFreeHit=false; return; }

  wickets++;
  players[striker].out = true;

  if (nextPlayerIndex < players.length) striker = nextPlayerIndex++;
  else { alert("All Out!"); striker = null; }

  nextBall(true);
}
function lbw() { wicket(); }

// Switch striker manually
function switchStriker() {
  [striker, nonStriker] = [nonStriker, striker];
  updateDisplay();
}

// Reset game
function resetGame() {
  players.forEach(p => { p.runs=0; p.out=false; });
  striker=0; nonStriker=1; nextPlayerIndex=2;
  teamRuns=wickets=balls=overs=0;
  isFreeHit=false;
  updateDisplay();
}
