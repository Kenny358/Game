// Configs are bundled by Vite/esbuild: no runtime JSON paths or external hosts.
import layout from "./layout.json";
import routes from "./routes.json";
import items from "./items.json";
import passengers from "./passengers.json";
import hazards from "./hazards.json";

let cachedConfig = null;

export async function loadGameConfig() {
  if (cachedConfig) return cachedConfig;

  const colLetters = ["A", "B", "C", "D"];
  const seats = layout.seatRows.flatMap((z, rowIdx) =>
    layout.seatCols.map((x, colIdx) => ({
      id: `seat_${rowIdx + 1}${colLetters[colIdx]}`,
      label: `${rowIdx + 1}${colLetters[colIdx]}`,
      x,
      z,
      side: x < 0 ? -1 : 1,
      aisleX: x < 0 ? -0.45 : 0.45,
    }))
  );

  const colliders = [
    ...seats.map((s) => ({
      x: s.x,
      z: s.z,
      width: layout.seatCollider.width,
      depth: layout.seatCollider.depth,
    })),
    ...layout.counters,
    ...layout.bulkheadWalls,
    layout.cockpitConsole,
  ];

  const itemsById = Object.fromEntries(items.items.map((it) => [it.id, it]));
  const archetypesById = Object.fromEntries(passengers.archetypes.map((a) => [a.id, a]));
  const airportsById = Object.fromEntries(routes.airports.map((a) => [a.id, a]));

  cachedConfig = {
    layout: { ...layout, seats, colliders },
    routes: { ...routes, airportsById },
    items: { ...items, itemsById },
    passengers: { ...passengers, archetypesById },
    hazards,
  };
  return cachedConfig;
}

// Cloud rendering and prediction use the same geometry as the authoritative server.
export function applyServerLayout(config, server) {
  if (!server) throw new Error("缺少服务器机舱布局，请刷新重试");
  const L = config.layout;
  const occupied = [...server.seats, ...server.counters];
  config.layout = { ...L, ...server,
    stations: { ...L.stations, ...server.stations },
    seats: server.seats.map((seat, i) => ({ ...L.seats[i], ...seat })),
    bulkheadWalls: server.bulkheadWalls || server.colliders.filter((b) => !occupied.some((o) => o.x === b.x && o.z === b.z)),
  };
  return config;
}
