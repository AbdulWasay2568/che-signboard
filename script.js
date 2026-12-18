// ---------- Data ----------
const ASSETS = {
  mh:    "assets/mh-global-group.png",
  che:   "assets/connectedhe.png",
  ahz:   "assets/ahz.png",
  globe: "assets/globe.png",
};

const COMPANIES = [
  "MIE English Academy", "MIE Services", "MIE Pathways", "Course Hunter",
  "MIE Learn", "DMH Foundation", "Alumni Bridge", "MIE Connect",
  "EduPayOS", "MIE Academy", "Campus UAC", "MIE Digital",
];

const svg = (inner) => `<svg viewBox="0 0 24 24">${inner}</svg>`;
const ICONS = {
  phone: svg('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>'),
  mail:  svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  globe: `<img class="gi" src="${ASSETS.globe}" alt="">`,
  pin:   svg('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
};

// Order matters: the CSS places the address first in the footer bars.
const CONTACTS = [
  { icon: "phone", text: "+92 342 0006622" },
  { icon: "mail",  text: "pakistan.bd@connectedhe.com" },
  { icon: "globe", text: "www.connectedhe.com" },
  { icon: "pin",   text: "14-D Plaza (2nd Floor), PIA Main Boulevard, Johar Town, Lahore" },
];

// One entry per design.
//   cls    : CSS class(es) that give the board its layout
//   list   : "flow" (names in rows) or "cols" (dot beside each name, 3 per column)
//   breaks : after which company numbers a flow row ends (the last name of a row has no dot)
const DESIGNS = [
  { cls: "d1 d1r",     list: "cols" },
  { cls: "d6 d6c",     list: "cols" },
  { cls: "d5",         list: "flow", breaks: [6] },
  { cls: "d5 d5b",     list: "flow", breaks: [6] },
];

// ---------- Rendering (array mapping) ----------
const companyItems = (breaks = []) =>
  COMPANIES.map((name, i) => {
    const endsRow = breaks.includes(i + 1);
    const li = `<li${endsRow ? ' class="e"' : ""}>${name}</li>`;
    return endsRow && i < COMPANIES.length - 1 ? li + '<li class="br"></li>' : li;
  }).join("");

const contactItems = () =>
  CONTACTS.map(({ icon, text }) => `<div>${ICONS[icon]}${text}</div>`).join("");

const renderDesign = (d, i) => `
  <h2>Design ${i + 1}</h2>
  <div class="fit">
    <div class="board ${d.cls}">
      <i class="x1"></i><i class="x2"></i><i class="x3"></i><i class="x4"></i><i class="x5"></i>
      <div class="mh"><img src="${ASSETS.mh}" alt="MH Global Group"></div>
      <div class="che"><img src="${ASSETS.che}" alt="ConnectedHE"></div>
      <div class="ahz"><img src="${ASSETS.ahz}" alt="AHZ Global University Representative"></div>
      <ul class="list ${d.list}">${companyItems(d.breaks)}</ul>
      <div class="ct">${contactItems()}</div>
    </div>
  </div>
  <div class="dim">24 ft 10 in wide, 4 ft high</div>`;

document.getElementById("out").innerHTML = DESIGNS.map(renderDesign).join("");

// ---------- Scale each 2980 x 480 board to fit its frame ----------
function fitBoards() {
  document.querySelectorAll(".fit").forEach((frame) => {
    frame.firstElementChild.style.transform = `scale(${frame.clientWidth / 2980})`;
  });
}
addEventListener("resize", fitBoards);
fitBoards();
