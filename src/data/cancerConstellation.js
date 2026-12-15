/**
 * Astronomical star chart data for the Cancer (♋) constellation.
 * Coordinates map to a 320x260 celestial chart (North up, West right).
 */
export const CANCER_STARS = [
  {
    id: "iota",
    bayer: "ι Cnc",
    name: "Iota Cancri",
    x: 168,
    y: 34,
    mag: 4.02,
    distance: "298 ly",
    note: "Northern apex binary star (yellow & blue pair).",
    radius: 3.4,
    primary: true,
  },
  {
    id: "gamma",
    bayer: "γ Cnc",
    name: "Asellus Borealis",
    x: 176,
    y: 98,
    mag: 4.66,
    distance: "181 ly",
    note: "Northern donkey star framing the Beehive Cluster.",
    radius: 3.0,
    primary: true,
  },
  {
    id: "delta",
    bayer: "δ Cnc",
    name: "Asellus Australis",
    x: 172,
    y: 142,
    mag: 3.94,
    distance: "131 ly",
    note: "Central golden giant anchoring Cancer near M44.",
    radius: 3.7,
    primary: true,
  },
  {
    id: "alpha",
    bayer: "α Cnc",
    name: "Acubens",
    x: 102,
    y: 198,
    mag: 4.25,
    distance: "173 ly",
    note: "Arabic for 'The Claw' — eastern limb of Cancer.",
    radius: 3.3,
    primary: true,
  },
  {
    id: "beta",
    bayer: "β Cnc",
    name: "Altarf",
    x: 264,
    y: 222,
    mag: 3.52,
    distance: "290 ly",
    note: "Brightest star in Cancer — luminous orange giant.",
    radius: 4.4,
    primary: true,
  },
  {
    id: "zeta",
    bayer: "ζ Cnc",
    name: "Tegmine",
    x: 244,
    y: 132,
    mag: 4.67,
    distance: "83 ly",
    note: "Multiple star system meaning 'The Shell'.",
    radius: 2.9,
    primary: false,
  },
];

export const CANCER_LINES = [
  { id: "iota-gamma", from: "iota", to: "gamma", secondary: false },
  { id: "gamma-delta", from: "gamma", to: "delta", secondary: false },
  { id: "delta-alpha", from: "delta", to: "alpha", secondary: false },
  { id: "delta-beta", from: "delta", to: "beta", secondary: false },
  { id: "delta-zeta", from: "delta", to: "zeta", secondary: true },
];

/**
 * M44 Praesepe (Beehive Cluster) subtle open cluster nestled between γ and δ Cancri.
 */
export const PRAESEPE_CLUSTER = [
  { x: 196, y: 118, r: 1.5, delay: 0.1 },
  { x: 204, y: 124, r: 1.2, delay: 0.8 },
  { x: 190, y: 126, r: 1.3, delay: 1.4 },
  { x: 200, y: 112, r: 1.1, delay: 0.4 },
  { x: 210, y: 117, r: 1.4, delay: 1.9 },
  { x: 193, y: 113, r: 1.0, delay: 1.1 },
  { x: 203, y: 131, r: 1.1, delay: 2.2 },
];
