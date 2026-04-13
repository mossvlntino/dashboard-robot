/* =========================================================
   Renderer — reads the per-robot blocks from robots.js
   Page 1: Robot 1–11 (+ legend card as the last grid item)
   Page 2: Robot 12–21 (+ legend card)
   ========================================================= */

const $ = (sel) => document.querySelector(sel);
const board = $("#dashboard");

function ledClass(status){ return status === "red" ? "red" : status === "yellow" ? "yellow" : "green"; }
function effClass(e){ if (e < 80) return "bad"; if (e < 95) return "warn"; return "ok"; }

function makePart(part){
  const eff = part.plan > 0 ? (part.actual / part.plan) * 100 : 0;
  const effCls = eff < 80 ? "bad" : eff < 95 ? "warn" : "ok";
  const el = document.createElement("div");
  el.className = "part";
  el.innerHTML = `
    <div class="part__title">
      <span class="info-led ${ledClass(part.status || 'green')}"></span>
      JOB: ${part.job}
    </div>

    <div class="part__rows"><span>PLANNING</span><span>${part.plan}</span></div>
    <div class="part__rows"><span>ACTUAL</span><span>${part.actual}</span></div>
    <div class="part__rows"><span>EFFICIENCY</span>
        <div class="part__eff ${effClass(eff)}">${eff.toFixed(1)}%</div>
  `;
  return el;
}

function makeRobotCard(robot){
  const card = document.createElement("section");
  card.className = "robot";
  card.innerHTML = `
    <div class="robot__head">
      <span class="led ${ledClass(robot.status)}" aria-hidden="true"></span>
      ROBOT ${robot.id}
    </div>
  `;
  const body = document.createElement("div");
  body.className = "robot__body";
  robot.parts.forEach(p => body.appendChild(makePart(p)));
  card.appendChild(body);
  return card;
}

function legendBox(){
  const el = document.createElement("section");
  el.className = "legend";
  el.innerHTML = `
    <div class="legend__title">LEGEND</div>
    <ul>
      <li class="green">Green  : Active / Running</li>
      <li class="yellow">Yellow : Paused / Changeover / Standby</li>
      <li class="red">Red    : Down / Fault (Dead)</li>
    </ul>
  `;
  return el;
}

function robotsForPage(page){
  // Page 1: 1–11; Page 2: 12–21 (Robot 12 moved to page 2)
  return page === 1
    ? ROBOTS.filter(r => r.id >= 1  && r.id <= 11)
    : ROBOTS.filter(r => r.id >= 12 && r.id <= 21);
}

function render(page){
  board.innerHTML = "";
  const list = robotsForPage(page);
  list.forEach(r => board.appendChild(makeRobotCard(r)));
  board.appendChild(legendBox()); // last grid cell
}

let currentPage = 1;
render(currentPage);

$("#togglePage").addEventListener("click", () => {
  currentPage = currentPage === 1 ? 2 : 1;
  $("#togglePage").textContent = currentPage === 1 ? "Next Page" : "Previous Page";
  render(currentPage);
});
