// All dispatch events belong to this browser-local training simulation.
const $ = (selector) => document.querySelector(selector);
const mapsKey = "YOUR_GOOGLE_MAPS_API_KEY";
const paths = {
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
  truck:
    '<path d="M2 5h12v11H2zM14 9h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  box: '<path d="m3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7 5l10 5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  alert: '<path d="m12 3 10 17H2zM12 9v4m0 3v.1"/>',
  layers: '<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  sort: '<path d="M3 6h16M3 12h11M3 18h6"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  moon: '<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  book: '<path d="M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3zM12 6v15"/>',
  route:
    '<circle cx="5" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h8a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h7"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
};
const icon = (name) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
  paths[name] +
  "</svg>";
document
  .querySelectorAll("[data-icon]")
  .forEach((node) => (node.innerHTML = icon(node.dataset.icon)));
const states = {
  Pending: ["pending", "clock"],
  "In Transit": ["transit", "truck"],
  Delayed: ["delayed", "alert"],
  Delivered: ["delivered", "check"],
};
const badge = (status) =>
  '<span class="badge ' +
  states[status][0] +
  '">' +
  icon(states[status][1]) +
  status +
  "</span>";
const photos = Object.fromEntries(
  ["coffee", "electronics", "flowers", "clothes", "boxes", "warehouse"].map(
    (name) => [name, "./assets/" + name + ".webp"],
  ),
);
const fallbackPhoto =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 70"><rect width="100" height="70" fill="#efe4cc"/><path d="m25 25 25-13 25 13v24L50 62 25 49Zm0 0 25 13 25-13M50 38v24" fill="none" stroke="#775638" stroke-width="3"/></svg>',
  );
document.addEventListener(
  "error",
  (event) => {
    if (
      event.target instanceof HTMLImageElement &&
      event.target.src !== fallbackPhoto
    )
      event.target.src = fallbackPhoto;
  },
  true,
);
// Each manifest entry contains a client, both endpoints and the operational data.
const manifest = [
  [
    "FT-1001",
    "Alto Coffee Co.",
    "Pereira",
    "Manizales",
    "Daniel Ríos",
    "10:45",
    "Critical",
    64,
    "Delayed",
    "coffee",
    "Roasted coffee beans",
    "Valeria Cruz",
    "18 Market Street",
    "Box truck 07",
    180,
    "Traffic congestion on the main approach to Manizales.",
  ],
  [
    "FT-1002",
    "Nodo Electronics",
    "Armenia",
    "Pereira",
    "Sara León",
    "11:15",
    "High",
    43,
    "In Transit",
    "electronics",
    "Audio equipment",
    "Leo Mora",
    "24 Station Avenue",
    "Cargo van 12",
    42,
    "",
  ],
  [
    "FT-1003",
    "Bloom Studio",
    "Manizales",
    "Santa Rosa",
    "Mía Ruiz",
    "11:40",
    "High",
    58,
    "Delayed",
    "flowers",
    "Fresh-cut flowers",
    "Eva Luna",
    "12 Garden Lane",
    "Chilled van 03",
    36,
    "Heavy rain has slowed the mountain crossing.",
  ],
  [
    "FT-1004",
    "Forma Apparel",
    "Pereira",
    "Armenia",
    "Juan Gil",
    "12:20",
    "Standard",
    32,
    "In Transit",
    "clothes",
    "Apparel collection",
    "Noah Vega",
    "48 South Avenue",
    "Cargo van 08",
    65,
    "",
  ],
  [
    "FT-1005",
    "Mercado Norte",
    "Dosquebradas",
    "Pereira",
    "Ana Díaz",
    "13:10",
    "Standard",
    0,
    "Pending",
    "boxes",
    "Retail gift bags",
    "Iris Silva",
    "51 Oak Street",
    "City van 14",
    28,
    "",
  ],
  [
    "FT-1006",
    "Andes Supply",
    "Armenia",
    "Cartago",
    "Alex Vera",
    "12:50",
    "High",
    76,
    "In Transit",
    "warehouse",
    "Warehouse supplies",
    "Luis Torres",
    "62 Depot Road",
    "Box truck 10",
    220,
    "",
  ],
  [
    "FT-1007",
    "Línea Textiles",
    "Cartago",
    "Dosquebradas",
    "Lina Paz",
    "14:35",
    "Standard",
    0,
    "Pending",
    "clothes",
    "Cotton garments",
    "Sara Soto",
    "17 River Lane",
    "Cargo van 06",
    58,
    "",
  ],
  [
    "FT-1008",
    "Sierra Roasters",
    "Santa Rosa",
    "Armenia",
    "Tomás Rey",
    "14:00",
    "Standard",
    24,
    "In Transit",
    "coffee",
    "Coffee bean samples",
    "Nora Lara",
    "39 Central Avenue",
    "City van 11",
    19,
    "",
  ],
];
const shipments = manifest.map(
  ([
    id,
    client,
    origin,
    destination,
    driver,
    eta,
    priority,
    progress,
    status,
    image,
    cargo,
    recipient,
    address,
    vehicle,
    weight,
    cause,
  ]) => ({
    id,
    client,
    origin,
    destination,
    driver,
    eta,
    priority,
    progress,
    status,
    image,
    cargo,
    recipient,
    address,
    vehicle,
    weight,
    cause,
    events: [],
  }),
);
const rank = { Critical: 0, High: 1, Standard: 2 };
function priorityOrder(a, b) {
  return (
    Number(b.status === "Delayed") - Number(a.status === "Delayed") ||
    Number(a.status === "Delivered") - Number(b.status === "Delivered") ||
    rank[a.priority] - rank[b.priority] ||
    a.eta.localeCompare(b.eta)
  );
}
let filter = "All",
  selected = null,
  returnTarget = null;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const countFor = (status) =>
  shipments.filter((s) => s.status === status).length;
function showMetrics(first = false) {
  const items = [
    ["Total shipments", shipments.length, "box", "", "On manifest"],
    ["Pending", countFor("Pending"), "clock", "pending", "Awaiting pickup"],
    ["In Transit", countFor("In Transit"), "truck", "transit", "On the road"],
    ["Delayed", countFor("Delayed"), "alert", "delayed", "Need attention"],
  ];
  $("#kpis").innerHTML = items
    .map(
      ([name, value, symbol, style, hint], i) =>
        `<article class="metric metric-${style || "all"}" style="--delay:${i * 60}ms"><span class="metric-name">${name}</span><i class="metric-icon ${style}">${icon(symbol)}</i><strong data-total="${value}">${value}</strong><small>${hint}</small><span class="fleet-share" aria-hidden="true">${shipments.map((_, n) => (n < value ? '<b class="filled"></b>' : "<b></b>")).join("")}</span></article>`,
    )
    .join("");
  if (first && !reduced) {
    const start = performance.now();
    function tick(now) {
      const part = Math.min(1, (now - start) / 550);
      document
        .querySelectorAll("[data-total]")
        .forEach(
          (n) => (n.textContent = Math.round(part * Number(n.dataset.total))),
        );
      if (part < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
}
function showFilters() {
  const options = ["All", "Pending", "In Transit", "Delayed"];
  if (countFor("Delivered")) options.push("Delivered");
  $("#filters").innerHTML = options
    .map(
      (s) =>
        `<button type="button" data-filter="${s}" aria-pressed="${s === filter}"><span class="legend">${s === "All" ? "" : icon(states[s][1])}${s}</span></button>`,
    )
    .join("");
}
function meter(s) {
  return `<span class="meter" style="--bar:${s.status === "Delayed" ? "#d57555" : "#5488a6"}"><progress max="100" value="${s.progress}" aria-label="Delivery progress"></progress><span>${s.progress}%</span></span>`;
}
function showRows() {
  const query = $("#search").value.toLowerCase().trim();
  const visible = shipments.filter(
    (s) =>
      (filter === "All" || s.status === filter) &&
      [
        s.id,
        s.client,
        s.origin,
        s.destination,
        s.driver,
        s.cargo,
        s.status,
        s.priority,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query),
  );
  const order = $("#sort").value;
  visible.sort(
    order === "priority"
      ? priorityOrder
      : (a, b) => a[order].localeCompare(b[order]),
  );
  $("#rows").innerHTML =
    visible
      .map(
        (s) =>
          `<button class="row" data-open="${s.id}" aria-label="View shipment ${s.id}, ${s.client}, ${s.status}"><span class="shipment-cell"><img class="thumb" src="${photos[s.image]}" alt="${s.cargo}"><span><strong>${s.id}</strong><small>${s.client}</small><small>${s.priority} priority</small></span></span><span class="route">${s.origin} → ${s.destination}<small>${s.driver} · ${s.eta}</small></span><span class="status-cell">${badge(s.status)}${meter(s)}</span><i>${icon("chevron")}</i></button>`,
      )
      .join("") ||
    '<p class="empty">No shipments match your search and status filter.</p>';
  $("#count").textContent =
    `Showing ${visible.length} of ${shipments.length} shipments · ETA in Colombia time`;
}
function showDispatch() {
  const active = shipments
    .filter((s) => s.status !== "Delivered")
    .sort(priorityOrder);
  $("#queue").innerHTML =
    active
      .slice(0, 3)
      .map(
        (s, i) =>
          `<button class="queue-entry" data-open="${s.id}"><span class="qnum">0${i + 1}</span><span><strong>${s.id}</strong><small>${s.origin} → ${s.destination}</small></span><span class="priority ${s.priority.toLowerCase()}">${s.priority}</span></button>`,
      )
      .join("") || '<p class="empty">All shipments delivered.</p>';
  $("#alert-list").innerHTML =
    active
      .filter((s) => s.status === "Delayed")
      .map(
        (s) =>
          `<div class="alert-item"><h3>${s.id} · ${s.destination}</h3><p>${s.cause}</p><button class="alert-btn" data-open="${s.id}">Review delay</button></div>`,
      )
      .join("") || "<p>All delays resolved.</p>";
}
const coordinates = {
  Pereira: [4.81, -75.69],
  Manizales: [5.07, -75.52],
  "Santa Rosa": [4.87, -75.62],
  Armenia: [4.53, -75.68],
  Cartago: [4.75, -75.91],
  Dosquebradas: [4.84, -75.67],
};
function routeMap(s) {
  if (mapsKey !== "YOUR_GOOGLE_MAPS_API_KEY")
    return `<iframe class="map" title="Directions from ${s.origin} to ${s.destination}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" src="https://www.google.com/maps/embed/v1/directions?key=${encodeURIComponent(mapsKey)}&origin=${encodeURIComponent(s.origin + ", Colombia")}&destination=${encodeURIComponent(s.destination + ", Colombia")}"></iframe>`;
  // Offline geographic inset. Endpoints follow real city coordinates; the dashed leg is schematic.
  const places = [s.origin, s.destination].map((city) => coordinates[city]);
  const scale = Math.min(
    175 / Math.max(0.02, Math.abs(places[0][1] - places[1][1])),
    67 / Math.max(0.02, Math.abs(places[0][0] - places[1][0])),
  );
  const points = places.map(([lat, lon]) => [
    180 + (lon - (places[0][1] + places[1][1]) / 2) * scale,
    70 - (lat - (places[0][0] + places[1][0]) / 2) * scale,
  ]);
  const [a, b] = points;
  return `<svg class="map" viewBox="0 0 360 145" role="img" aria-label="Route schematic from ${s.origin} to ${s.destination}"><defs><pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse" patternTransform="rotate(17)"><path d="M0 0H25V25" fill="none" stroke="#bec8b6"/></pattern></defs><rect width="360" height="145" fill="url(#grid)"/><path d="M8 145Q68 100 61 77T120 0" fill="none" stroke="#a8cfcc" stroke-width="7"/><path d="M${a} L${b}" fill="none" stroke="#a25425" stroke-width="3" stroke-dasharray="6 3"/>${points.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="#283d32"/><text x="${x}" y="${y + (i === 0 ? -10 : 19)}" text-anchor="middle" font-size="13" fill="#17281e" stroke="#e8ebdf" stroke-width="4" paint-order="stroke">${i ? s.destination : s.origin}</text>`).join("")}<text x="9" y="138" font-size="10" fill="#465747">SCHEMATIC · COLOMBIA</text></svg>`;
}
const actions = [
  "Reassign driver",
  "Notify customer",
  "Reroute delivery",
  "Escalate to supervisor",
];
function showDetail(s) {
  $("#detail-title").textContent = s.id;
  const stage = s.status === "Pending" ? 0 : s.status === "Delivered" ? 3 : 2;
  const facts = [
    ["Sender", s.client],
    ["Recipient", s.recipient],
    ["Delivery address", s.address + ", " + s.destination],
    ["Driver", s.driver],
    ["Vehicle", s.vehicle],
    ["Package weight", s.weight + " kg"],
    ["ETA (Colombia time)", s.eta],
    ["Priority", s.priority],
  ];
  $("#detail").innerHTML =
    `${badge(s.status)}<h3 class="detail-title">${s.origin} → ${s.destination}</h3>${meter(s)}
  ${s.status === "Delayed" ? `<div class="detail-alert"><strong>Delay needs attention</strong><p>${s.cause}</p></div><div class="actions">${actions.map((a, i) => `<button class="action" data-action="${i}" ${s.events.some((e) => e.action === i) ? "disabled" : ""}>${a}</button>`).join("")}</div>` : ""}
  <div class="response" id="action-feedback" role="status">${s.events.map((e) => "<p>✓ " + e.text + "</p>").join("")}</div>
  <img class="detail-image" src="${photos[s.image]}" alt="${s.cargo}"><strong>${s.cargo}</strong><dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
  <h3>Route map</h3>${routeMap(s)}<h3>Shipment timeline</h3><ol class="timeline">${["Order placed", "Picked up", "In transit", "Delivered"].map((v, i) => `<li class="${i <= stage ? "done" : ""}">${v} · ${i < stage || stage === 3 ? "Complete" : i === stage ? "Current" : "Upcoming"}</li>`).join("")}</ol>`;
}
function openShipment(id, trigger) {
  selected = shipments.find((s) => s.id === id);
  returnTarget = trigger;
  showDetail(selected);
  $("#drawer").showModal();
  $("#close").focus();
}
let toastTimer;
function notify(message) {
  const toast = $("#toast");
  // Keep feedback in the top layer while the drawer is open.
  ($("#drawer").open ? $("#drawer") : document.body).append(toast);
  toast.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.textContent = ""), 3200);
}
function applyAction(index) {
  const s = selected;
  if (!s || s.status !== "Delayed" || s.events.some((e) => e.action === index))
    return;
  let message;
  if (index === 0) {
    s.driver = "Emma Reed";
    message = "Relief driver Emma Reed assigned.";
  }
  if (index === 1)
    message = "Customer notified of the delay in this simulation.";
  if (index === 2) {
    s.status = "In Transit";
    const [hour, minute] = s.eta.split(":").map(Number);
    s.eta = [(hour + Math.floor((minute + 20) / 60)) % 24, (minute + 20) % 60]
      .map((v) => String(v).padStart(2, "0"))
      .join(":");
    message = "Alternate route accepted. Revised ETA: " + s.eta + ".";
  }
  if (index === 3) {
    s.priority = "Critical";
    message = "Supervisor review requested. Priority is critical.";
  }
  s.events.push({ action: index, text: message });
  showDetail(s);
  showMetrics();
  showRows();
  showDispatch();
  notify(message);
  ($("#detail .action:not(:disabled)") || $("#close")).focus();
}
const plan = [
  [
    "truck",
    "Live monitoring",
    "Follow each active shipment as its delivery progress changes.",
  ],
  [
    "alert",
    "Automatic alerts",
    "Identify a delay and read its cause before choosing a response.",
  ],
  [
    "route",
    "Route reassignment",
    "Switch a delayed shipment to an alternate route and update its ETA.",
  ],
  [
    "mail",
    "Customer updates",
    "Record a customer notification directly in the shipment history.",
  ],
];
$("#solutions").innerHTML = plan
  .map(
    ([symbol, title, body]) =>
      `<article><div class="solution-diagram" aria-hidden="true"><svg viewBox="0 0 220 64" preserveAspectRatio="none"><path class="branch" d="M-5 51h60l34-36h57l25 25h53"/><path class="main-route" d="M-5 41h59l30-22h55l27 24h58"/><circle cx="84" cy="19" r="3"/><circle cx="166" cy="43" r="3"/></svg><i class="solution-icon">${icon(symbol)}</i></div><h3>${title}</h3><p>${body}</p></article>`,
  )
  .join("");
const questions = [
  [
    "How can workers monitor all deliveries?",
    "The shipment board brings eight fictional deliveries together. Each row shows the client, route, driver, ETA, priority and progress.",
    "Explore the board",
    "board",
  ],
  [
    "How can workers recognize a delivery status?",
    "A clock marks pending orders, a truck marks orders in transit and a warning triangle marks delays. Each badge includes the status in words.",
    "Filter by status",
    "filter",
  ],
  [
    "Where can workers find the details of one shipment?",
    "Select any shipment to check its recipient, address, vehicle, weight, map and timeline in one place.",
    "Open a shipment",
    "detail",
  ],
  [
    "What can workers do when a delivery is late?",
    "Review the cause, then reassign the driver, notify the customer, reroute the delivery or escalate it. The shipment records the response.",
    "Review delay alerts",
    "alert",
  ],
  [
    "Which shipments should workers handle first?",
    "The Priority Queue puts delayed shipments first, then considers priority and ETA. The board opens in the same order.",
    "See the priority queue",
    "queue",
  ],
];
$("#answers").innerHTML = questions
  .map(
    ([q, a, label, key], i) =>
      `<article class="answer"><span class="kicker">REQUIREMENT 0${i + 1}</span><h3>${q}</h3><p>${a}</p><button class="evidence" data-evidence="${key}">${label}</button></article>`,
  )
  .join("");
function go(target) {
  target.scrollIntoView({ block: "start" });
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  if (btn.dataset.open) openShipment(btn.dataset.open, btn);
  if (btn.dataset.filter) {
    filter = btn.dataset.filter;
    showFilters();
    showRows();
    $("#filters [aria-pressed=true]").focus({ preventScroll: true });
  }
  if (btn.dataset.action !== undefined) applyAction(Number(btn.dataset.action));
  if (btn.dataset.evidence) {
    $("#brief").close();
    const key = btn.dataset.evidence;
    if (key === "detail") openShipment(shipments[0].id, $("#show-brief"));
    else if (key === "filter") {
      filter = "In Transit";
      $("#search").value = "";
      showFilters();
      showRows();
      go($("#filters [aria-pressed=true]"));
    } else
      go(
        $(
          key === "alert"
            ? "#alerts"
            : key === "queue"
              ? ".queue"
              : "#shipments",
        ),
      );
  }
});
$("#sort").addEventListener("change", showRows);
$("#search").addEventListener("input", () => {
  showRows();
  $("#shipments").scrollIntoView({ block: "start", behavior: "instant" });
});
$("#show-brief").onclick = () => $("#brief").showModal();
$("#close-brief").onclick = () => $("#brief").close();
$("#close").onclick = () => $("#drawer").close();
for (const dialog of document.querySelectorAll("dialog"))
  dialog.addEventListener("click", (e) => {
    const r = dialog.getBoundingClientRect();
    if (
      e.target === dialog &&
      (e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom)
    )
      dialog.close();
  });
$("#drawer").addEventListener("close", () => {
  const id = selected?.id;
  selected = null;
  document.body.append($("#toast"));
  $("#toast").textContent = "";
  (returnTarget?.isConnected
    ? returnTarget
    : document.querySelector(`[data-open="${id}"]`) || $("#show-brief")
  ).focus({ preventScroll: true });
});
function setTheme(value) {
  document.documentElement.dataset.theme = value;
  $("#theme").innerHTML = icon(value === "dark" ? "sun" : "moon");
  $("#theme").setAttribute(
    "aria-label",
    "Switch to " + (value === "dark" ? "light" : "dark") + " mode",
  );
  try {
    localStorage.setItem("ft-theme", value);
  } catch {
    /* Storage is optional. */
  }
}
let initialTheme = "light";
try {
  initialTheme = localStorage.getItem("ft-theme") || "light";
} catch {}
setTheme(initialTheme);
$("#theme").onclick = () =>
  setTheme(
    document.documentElement.dataset.theme === "dark" ? "light" : "dark",
  );
function menu(open) {
  $("#nav").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", String(open));
  $("#menu").setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
}
$("#menu").onclick = () => menu(!$("#nav").classList.contains("open"));
$("#nav").onclick = () => menu(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#nav").classList.contains("open")) {
    menu(false);
    $("#menu").focus();
  }
});
let navFrame,
  navIntent = "";
function syncNav() {
  const links = [...$("#nav").querySelectorAll("a")];
  let id = "dashboard";
  if ($("#shipments").getBoundingClientRect().top < innerHeight * 0.45)
    id = "shipments";
  if (
    $("#about").getBoundingClientRect().top < innerHeight * 0.48 ||
    window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3
  )
    id = "about";
  if (navIntent) id = navIntent;
  links.forEach((link) => {
    const active = link.hash === "#" + id;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener(
  "scroll",
  () => {
    cancelAnimationFrame(navFrame);
    navFrame = requestAnimationFrame(syncNav);
  },
  { passive: true },
);
document.querySelectorAll("header a").forEach(
  (a) =>
    (a.onclick = () => {
      navIntent = a.hash.slice(1);
      syncNav();
    }),
);
for (const event of ["wheel", "touchmove", "keydown"])
  window.addEventListener(
    event,
    () => {
      navIntent = "";
      syncNav();
    },
    { passive: true },
  );
showMetrics(true);
showFilters();
showRows();
showDispatch();
syncNav();
// Update progress in place to preserve keyboard focus and avoid moving an open map.
setInterval(() => {
  let finished = false;
  for (const s of shipments.filter((item) => item.status === "In Transit")) {
    s.progress = Math.min(100, s.progress + 1);
    if (s.progress === 100) {
      s.status = "Delivered";
      finished = true;
    }
    const row = document.querySelector(`.row[data-open="${s.id}"] .meter`);
    const detail = selected === s ? $("#detail .meter") : null;
    for (const node of [row, detail].filter(Boolean)) {
      node.querySelector("progress").value = s.progress;
      node.querySelector("span").textContent = s.progress + "%";
    }
  }
  if (finished) {
    const focused = document.activeElement?.closest(".row")?.dataset.open;
    showMetrics();
    showFilters();
    showRows();
    showDispatch();
    if (selected) showDetail(selected);
    if (focused)
      (
        document.querySelector(`.row[data-open="${focused}"]`) ||
        $("#filters [aria-pressed=true]")
      ).focus({ preventScroll: true });
  }
}, 9000);
