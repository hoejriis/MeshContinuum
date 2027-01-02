// Front-page activity map.
//
// Draws the public nodes of the anonymous observation projection, a short
// violet pulse each time one is heard, and a thin line to each radio that
// heard it. The data comes from a feed (feeds.js). The live page sets
// `data-feed="poll"` on the map element and reads the public feed on its own
// origin; `data-feed="stream"` selects the stream adapter, and without either
// the synthetic fixture feed runs, labelled as a demonstration, so no request
// leaves this origin.
//
// Rules carried from the approved specification and the draft feed:
// - only nodes with an approved location are drawn; unlocated nodes are
//   absent, not counted and not listed;
// - every node is the same turquoise dot, with no clustering or filters;
// - a pulse and its lines last until the event's expiry, at most 15 seconds,
//   are refreshed by later activity, and are never drawn for an event that
//   has already expired (no replay);
// - a line is keyed by its short-lived reference: a repeated reference
//   refreshes the line instead of drawing a second one;
// - events are deduplicated by event id;
// - a revoked node, or one missing from a fresh catalogue, is removed at
//   once with its pulse and every line touching it;
// - when the feed is not live, every pulse and line is cleared;
// - with reduced motion, pulses and lines are still, with the same expiry.
//
// A node's page is the panel under the map, at `#/nodes/<public_node_id>`:
// a click on a dot opens it, and the link can be shared. It is a fragment,
// so the page claims no route beyond the contract's `/` and `/site/**`, and
// the key never reaches a server. It shows only what the map itself shows:
// name, type, position as published, last heard, the key, and the pulses
// seen for that node while the page is open. Nothing is fetched for it.
//
// Keyboard and touch: "Find a radio by name" beside the map opens a node's
// page without a pointer, and on a coarse pointer each dot gets a larger,
// invisible hit circle (radius 12 px, a 24 px target) in a pane below the
// dots, so a tap right on a dot still opens that dot and the circle takes
// only a near miss.

import { fixtureFeed, pollFeed, streamFeed } from "./feeds.js";

const L = window.L;
const HERE = new URL(".", import.meta.url);
const PULSE_MS = 15000;
const SEEN_LIMIT = 2000;
const LINE_LIMIT = 400;
const TYPE_WORDS = { companion: "Companion", repeater: "Repeater", room: "Room server", sensor: "Sensor" };

const root = document.getElementById("live-map");
const statusEl = document.getElementById("map-status");
const panel = document.getElementById("node-panel");
const findForm = document.getElementById("map-find");
const findInput = document.getElementById("map-find-input");
const findList = document.getElementById("map-find-names");
const findStatus = document.getElementById("map-find-status");
// A node id: the feed gives 64 hex characters, the fixtures 64 letters and
// digits. Up to 128 letters and digits are accepted; anything else in the
// fragment is not a node page. The id is only ever a map key and text.
const NODE_FRAGMENT = /^#\/nodes\/([0-9A-Za-z]{1,128})$/;

export function nodeIdFromHash(hash) {
  const match = NODE_FRAGMENT.exec(hash || "");
  return match ? match[1] : null;
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Denmark and southern Sweden, the view a wide map opens on.
const WIDE_VIEW = [
  [54.6, 8.0],
  [58.0, 15.2],
];

function narrowMap() {
  // Judged by the map's own width: on a tablet or desktop it has half the page.
  return root.clientWidth < 600;
}

// Fades a drawn layer over the last quarter of its remaining life. This uses
// the Web Animations API: an inline style would be refused by the page's
// content policy (WebKit applies style-src to it). With reduced motion
// nothing fades; the layer simply goes when its timer removes it.
function setLife(layer, ms) {
  const el = layer.getElement && layer.getElement();
  if (!el || !el.animate || reducedMotion()) return;
  el.animate([{ opacity: 1 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], { duration: Math.max(1, Math.round(ms)), fill: "forwards" });
}

function relativeTime(iso, now) {
  const seconds = Math.max(0, Math.round((now - Date.parse(iso)) / 1000));
  if (!Number.isFinite(seconds)) return "unknown";
  if (seconds < 90) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 90) return `${minutes} minutes ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 36) return `${hours} hours ago`;
  return `${Math.round(hours / 24)} days ago`;
}

function tooltipContent(node) {
  // Built with text nodes only: a public name is never parsed as HTML.
  const box = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = node.name || node.public_node_id.slice(0, 8);
  const type = document.createElement("div");
  type.textContent = TYPE_WORDS[node.type] || "Node";
  const heard = document.createElement("div");
  heard.textContent = `Last heard ${relativeTime(node.last_heard, Date.now())}`;
  box.append(name, type, heard);
  return box;
}

function utcTime(iso) {
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return "";
  return `${new Date(ms).toISOString().slice(0, 16).replace("T", " ")} UTC`;
}

function activityText(activity) {
  if (activity.count === 0) return "No activity seen since the page opened";
  const last = relativeTime(new Date(activity.last).toISOString(), Date.now());
  return `${activity.count} ${activity.count === 1 ? "pulse" : "pulses"} since the page opened, the last one ${last}`;
}

function element(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (className) el.className = className;
  return el;
}

// Builds the panel with text nodes only: a public name or key is never
// parsed as HTML.
function panelContent(id, entry, state, activity, onClose) {
  const head = element("div", undefined, "node-panel-head");
  const title = element("h3");
  title.id = "node-panel-title";
  title.tabIndex = -1;
  const close = element("button", "Close", "node-panel-close");
  close.type = "button";
  close.addEventListener("click", onClose);
  head.append(title, close);
  const parts = [head];

  if (!entry) {
    title.textContent = state === "waiting" ? "Looking for this radio" : "Not on the public map now";
    if (state !== "waiting") {
      parts.push(
        element(
          "p",
          "No radio with this key is on the public map now. A radio is shown once a participating receiver has heard it, and only while it publishes its own position.",
        ),
      );
    }
    const facts = element("dl", undefined, "node-facts");
    const key = element("dd");
    key.append(element("code", id));
    facts.append(element("dt", "Key"), key);
    parts.push(facts);
    return parts;
  }

  const node = entry.node;
  title.textContent = node.name || id.slice(0, 8);
  const facts = element("dl", undefined, "node-facts");
  const add = (term, value) => {
    const dd = element("dd");
    if (value instanceof Node) dd.append(value);
    else dd.textContent = value;
    facts.append(element("dt", term), dd);
    return dd;
  };
  add("Type", TYPE_WORDS[node.type] || "Node");
  add("Position", `${node.location.lat}, ${node.location.lon} (as the radio publishes it)`);
  const heard = utcTime(node.last_heard);
  add("Last heard", heard ? `${relativeTime(node.last_heard, Date.now())} (${heard})` : "unknown");
  add("Key", element("code", node.public_node_id));
  // Updated in place on each pulse, so focus and a text selection survive.
  add("On this page", activityText(activity)).id = "node-panel-activity";
  parts.push(facts);
  const link = element("a", "Link to this radio");
  link.href = `#/nodes/${node.public_node_id}`;
  const linkLine = element("p");
  linkLine.append(link);
  parts.push(linkLine);
  return parts;
}

function sameSpot(a, lat, lon) {
  return Math.abs(a.lat - lat) < 1e-6 && Math.abs(a.lng - lon) < 1e-6;
}

async function main() {
  if (!root || !L) return;
  root.classList.add("live-map-ready");
  const map = L.map(root, {
    zoomSnap: 0.5,
    minZoom: 5,
    maxZoom: 10,
    maxBounds: [
      [49, -6],
      [66, 30],
    ],
    // One finger scrolls the page on touch screens; two fingers zoom.
    dragging: !L.Browser.mobile,
    tap: false,
    scrollWheelZoom: false,
    zoomControl: true,
    attributionControl: true,
  });
  // Phones open closer on Denmark; a wider map fits southern Sweden too.
  if (narrowMap()) map.setView([56.1, 10.6], 6);
  else map.fitBounds(WIDE_VIEW);
  // A live feed credits its sources beside the map, as well as below it.
  map.attributionControl.setPrefix(
    root.dataset.feed === "poll" || root.dataset.feed === "stream"
      ? 'Leaflet · Natural Earth · Activity: MECON, <a href="https://meshat.se/" target="_blank" rel="noopener noreferrer">Meshat.se</a>'
      : "Leaflet · Natural Earth",
  );

  const counts = { nodes: 0, pulses: 0, lines: 0, dropped_stale: 0, dropped_duplicate: 0, revoked: 0 };
  const report = () => {
    counts.pulses = pulses.size;
    counts.lines = lines.size;
    counts.nodes = markers.size;
    for (const [key, value] of Object.entries(counts)) root.dataset[key] = String(value);
  };

  const response = await fetch(new URL("basemap.json", HERE), { credentials: "omit" });
  if (response.ok) {
    L.geoJSON(await response.json(), {
      interactive: false,
      style: () => ({ className: "basemap-land", weight: 0.8, fillOpacity: 1 }),
    }).addTo(map);
  }

  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  // The hit circles' own pane sits below the overlay pane (map.css), so a
  // dot drawn later never loses a direct tap to a neighbour's circle.
  const hitRenderer = coarsePointer ? (map.createPane("nodeHits"), L.svg({ pane: "nodeHits" })) : null;
  const markers = new Map(); // public_node_id -> {marker, hit, node}
  const pulses = new Map(); // public_node_id -> {layer, timer}
  const lines = new Map(); // ref -> {layer, timer, from}
  const seen = new Set();
  let live = false;
  let label = "";
  let haveCatalogue = false;
  // The node whose page is open, and what this page has seen of it.
  let selected = { id: null, count: 0, last: 0, centred: false, marked: null };

  // The option a name search offers for a node: its name, type and the
  // first characters of its key, so two radios with one name stay apart.
  function displayName(node) {
    return (node.name || "").trim() || node.public_node_id.slice(0, 8);
  }

  function findLabel(node) {
    const name = displayName(node);
    return `${name} · ${TYPE_WORDS[node.type] || "Node"} · ${node.public_node_id.slice(0, 8)}`;
  }

  function openNode(id) {
    const target = `#/nodes/${id}`;
    if (window.location.hash === target) renderPanel({ focus: true });
    else {
      window.history.pushState(null, "", target);
      renderPanel({ focus: true });
    }
  }

  // Several revocations in one poll batch rebuild the list once.
  let findQueued = false;
  function queueFindRefresh() {
    if (findQueued) return;
    findQueued = true;
    queueMicrotask(() => {
      findQueued = false;
      refreshFind();
    });
  }

  function refreshFind() {
    if (!findForm || !findList) return;
    const options = [];
    for (const { node } of markers.values()) options.push(findLabel(node));
    options.sort((a, b) => a.localeCompare(b));
    findList.replaceChildren(
      ...options.map((label) => {
        const option = document.createElement("option");
        option.value = label;
        return option;
      }),
    );
    findForm.hidden = false;
  }

  function onFind(event) {
    event.preventDefault();
    const wanted = (findInput.value || "").trim();
    if (!wanted) return;
    const lower = wanted.toLowerCase();
    let hits = [];
    for (const { node } of markers.values()) {
      if (findLabel(node) === wanted) {
        hits = [node];
        break;
      }
      if (displayName(node).toLowerCase() === lower) hits.push(node);
    }
    if (hits.length === 1) {
      findStatus.textContent = "";
      openNode(hits[0].public_node_id);
    } else if (hits.length > 1) {
      findStatus.textContent = `${hits.length} radios are called ${wanted}. Pick one from the list.`;
    } else {
      findStatus.textContent = `No radio on the map is called ${wanted}.`;
    }
  }
  if (findForm) findForm.addEventListener("submit", onFind);

  // A tap that lands in one or more hit circles opens the radio whose dot is
  // nearest to it, not the circle drawn last. The point is read from the DOM
  // event where it has one.
  function openNearest(event) {
    const dom = event.originalEvent;
    const at =
      dom && Number.isFinite(dom.clientX)
        ? map.mouseEventToContainerPoint(dom)
        : map.latLngToContainerPoint(event.latlng);
    let best = null;
    let bestDistance = Infinity;
    for (const entry of markers.values()) {
      const distance = at.distanceTo(map.latLngToContainerPoint(entry.marker.getLatLng()));
      if (distance < bestDistance) {
        bestDistance = distance;
        best = entry;
      }
    }
    if (best) openNode(best.node.public_node_id);
  }

  function findEntry(id) {
    return id ? markers.get(id) || markers.get(id.toLowerCase()) || null : null;
  }

  function closePanel() {
    // Back to the plain page address, without adding a history step.
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    renderPanel();
    // The focused Close button has just gone: give focus back to the map's
    // keyboard entry, the name search when it is shown, else the map. On a
    // touch screen the map, so Close does not open the on-screen keyboard.
    // Without scrolling: the page stays where the reader left it.
    if (!coarsePointer && findForm && !findForm.hidden) findInput.focus({ preventScroll: true });
    else root.focus({ preventScroll: true });
  }

  function renderPanel({ focus = false } = {}) {
    if (!panel) return;
    const id = nodeIdFromHash(window.location.hash);
    if (id !== selected.id) selected = { id, count: 0, last: 0, centred: false, marked: selected.marked };
    const entry = findEntry(id);
    const dot = entry && entry.marker.getElement && entry.marker.getElement();
    if (selected.marked && selected.marked !== dot) selected.marked.classList.remove("map-node-selected");
    selected.marked = null;
    if (!id) {
      panel.hidden = true;
      panel.replaceChildren();
      return;
    }
    if (dot) {
      dot.classList.add("map-node-selected");
      selected.marked = dot;
    }
    const state = haveCatalogue ? "loaded" : "waiting";
    panel.replaceChildren(...panelContent(id, entry, state, selected, closePanel));
    panel.hidden = false;
    if (entry && !selected.centred) {
      selected.centred = true;
      map.setView(entry.marker.getLatLng(), Math.max(map.getZoom(), 8));
    }
    if (focus) {
      // On a phone the panel is under the map: bring it into view, as little
      // as needed. Over the map on wider screens it already is.
      panel.scrollIntoView({ block: "nearest" });
      document.getElementById("node-panel-title")?.focus({ preventScroll: true });
    }
  }

  function dropPulse(id) {
    const pulse = pulses.get(id);
    if (!pulse) return;
    window.clearTimeout(pulse.timer);
    pulse.layer.remove();
    pulse.core.remove();
    pulses.delete(id);
  }
  function dropLine(ref) {
    const line = lines.get(ref);
    if (!line) return;
    window.clearTimeout(line.timer);
    line.layer.remove();
    lines.delete(ref);
  }
  function clearActivity() {
    for (const id of [...pulses.keys()]) dropPulse(id);
    for (const ref of [...lines.keys()]) dropLine(ref);
    report();
  }

  // Removes a node with everything drawn for it: its pulse, the lines it
  // sent, and the lines that end at its position.
  function removeNode(id) {
    const entry = markers.get(id);
    if (!entry) return false;
    const at = entry.marker.getLatLng();
    entry.marker.remove();
    if (entry.hit) entry.hit.remove();
    markers.delete(id);
    dropPulse(id);
    for (const [ref, line] of lines) {
      if (line.from === id || sameSpot(line.end, at.lat, at.lng)) dropLine(ref);
    }
    return true;
  }

  function setStatus(state) {
    live = state === "live";
    const words = { live: "Live", reconnecting: "Reconnecting", offline: "Offline" };
    statusEl.textContent = label === "Live" ? words[state] : `${label} · ${words[state]}`;
    statusEl.dataset.state = state;
    if (!live) clearActivity();
  }

  function onCatalogue(nodes) {
    const fresh = new Set();
    for (const node of nodes) {
      fresh.add(node.public_node_id);
      const existing = markers.get(node.public_node_id);
      const latlng = [node.location.lat, node.location.lon];
      if (existing) {
        existing.node = node;
        const at = existing.marker.getLatLng();
        if (!sameSpot(at, latlng[0], latlng[1])) {
          // A moved node: its old lines and pulse point at the old spot.
          removeNode(node.public_node_id);
        } else continue;
      }
      const entry = { node, marker: null, hit: null };
      const open = () => openNode(entry.node.public_node_id);
      entry.marker = L.circleMarker(latlng, { radius: 4.5, className: "map-node" })
        .bindTooltip(() => tooltipContent(entry.node), { direction: "top", offset: [0, -4] })
        .on("click", open)
        .addTo(map);
      if (coarsePointer) {
        // A finger needs a bigger target than a 9 px dot: an invisible circle
        // around it, below the dots, takes a near miss.
        entry.hit = L.circleMarker(latlng, {
          radius: 12,
          stroke: false,
          fillOpacity: 0,
          className: "map-node-hit",
          pane: "nodeHits",
          renderer: hitRenderer,
        })
          .on("click", openNearest)
          .addTo(map);
      }
      markers.set(node.public_node_id, entry);
    }
    for (const id of [...markers.keys()]) if (!fresh.has(id)) removeNode(id);
    haveCatalogue = true;
    refreshFind();
    report();
    renderPanel();
  }

  function onRevoked(id) {
    if (removeNode(id)) {
      counts.revoked += 1;
      queueFindRefresh();
    }
    report();
    renderPanel();
  }

  function onObservation(event) {
    if (!live) return;
    if (seen.has(event.event_id)) {
      counts.dropped_duplicate += 1;
      return report();
    }
    seen.add(event.event_id);
    if (seen.size > SEEN_LIMIT) seen.delete(seen.values().next().value);
    const remaining = Math.min(PULSE_MS, Date.parse(event.expires_at) - Date.now());
    if (!(remaining > 0)) {
      counts.dropped_stale += 1;
      return report();
    }
    const entry = markers.get(event.public_node_id);
    if (!entry) return; // unknown, unlocated or revoked: nothing to draw
    if (selected.id && findEntry(selected.id) === entry) {
      selected.count += 1;
      selected.last = Date.now();
      const line = document.getElementById("node-panel-activity");
      if (line) line.textContent = activityText(selected);
      else renderPanel();
    }
    const from = entry.marker.getLatLng();
    const still = reducedMotion();

    dropPulse(event.public_node_id);
    const pulse = L.circleMarker(from, {
      radius: 22,
      interactive: false,
      className: still ? "map-pulse map-pulse-still" : "map-pulse",
    }).addTo(map);
    const core = L.circleMarker(from, {
      radius: 6,
      interactive: false,
      className: "map-pulse-core",
    }).addTo(map);
    setLife(pulse, remaining);
    setLife(core, remaining);
    const pulseTimer = window.setTimeout(() => {
      dropPulse(event.public_node_id);
      report();
    }, remaining);
    pulses.set(event.public_node_id, { layer: pulse, core, timer: pulseTimer });

    for (const link of event.links) {
      if (sameSpot(from, link.lat, link.lon)) continue;
      dropLine(link.ref);
      const layer = L.polyline([from, [link.lat, link.lon]], {
        interactive: false,
        className: still ? "map-line map-line-still" : "map-line",
      }).addTo(map);
      setLife(layer, remaining);
      const timer = window.setTimeout(() => {
        dropLine(link.ref);
        report();
      }, remaining);
      lines.set(link.ref, { layer, timer, from: event.public_node_id, end: L.latLng(link.lat, link.lon) });
      if (lines.size > LINE_LIMIT) dropLine(lines.keys().next().value);
    }
    core.bringToFront(); // the core sits over its own lines
    report();
  }

  // Back and forward move between node pages; a link to one opens it.
  window.addEventListener("popstate", () => renderPanel());
  window.addEventListener("hashchange", () => renderPanel({ focus: true }));
  if (nodeIdFromHash(window.location.hash)) {
    renderPanel();
    root.closest(".map-section")?.scrollIntoView({ block: "start" });
  }

  const handlers = { onStatus: setStatus, onCatalogue, onObservation, onRevoked };
  let feed;
  try {
    const base = root.dataset.feedBase || "/api/public/v1/";
    const kind = root.dataset.feed;
    feed =
      kind === "poll" ? pollFeed(base, handlers) : kind === "stream" ? streamFeed(base, handlers) : fixtureFeed(handlers);
    label = feed.label;
    await feed.open();
  } catch {
    label = label || "Map data";
    setStatus("offline");
  }
}

main();
