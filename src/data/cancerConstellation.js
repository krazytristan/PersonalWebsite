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
 * M44 Praesepe (Beehive Cluster) open cluster nestled between γ and δ Cancri.
 */
export const PRAESEPE_CLUSTER = [
  { x: 196, y: 118, r: 1.6, delay: 0.1 },
  { x: 204, y: 124, r: 1.25, delay: 0.8 },
  { x: 190, y: 126, r: 1.35, delay: 1.4 },
  { x: 200, y: 112, r: 1.15, delay: 0.4 },
  { x: 210, y: 117, r: 1.45, delay: 1.9 },
  { x: 193, y: 113, r: 1.05, delay: 1.1 },
  { x: 203, y: 131, r: 1.15, delay: 2.2 },
  { x: 186, y: 116, r: 0.95, delay: 0.6 },
  { x: 208, y: 127, r: 1.0, delay: 1.6 },
];

/**
 * Ambient deep-space field stars distributed across the full viewport night sky.
 */
export const CELESTIAL_FIELD_STARS = [
  { x: "8%", y: "14%", size: 2.0, duration: 4.2, delay: 0.1 },
  { x: "18%", y: "28%", size: 1.5, duration: 5.5, delay: 1.2 },
  { x: "27%", y: "11%", size: 2.5, duration: 3.8, delay: 0.7 },
  { x: "36%", y: "22%", size: 1.5, duration: 6.1, delay: 2.0 },
  { x: "48%", y: "9%", size: 2.0, duration: 4.8, delay: 0.4 },
  { x: "61%", y: "16%", size: 2.5, duration: 3.9, delay: 1.5 },
  { x: "74%", y: "12%", size: 1.5, duration: 5.2, delay: 0.9 },
  { x: "86%", y: "19%", size: 2.2, duration: 4.4, delay: 2.3 },
  { x: "92%", y: "31%", size: 1.8, duration: 5.8, delay: 0.3 },
  { x: "12%", y: "47%", size: 2.0, duration: 4.9, delay: 1.8 },
  { x: "24%", y: "62%", size: 1.5, duration: 5.4, delay: 0.6 },
  { x: "41%", y: "53%", size: 1.8, duration: 4.1, delay: 2.5 },
  { x: "67%", y: "44%", size: 2.2, duration: 5.0, delay: 1.1 },
  { x: "81%", y: "56%", size: 1.5, duration: 4.6, delay: 0.2 },
  { x: "90%", y: "68%", size: 2.5, duration: 3.7, delay: 1.9 },
  { x: "14%", y: "79%", size: 2.2, duration: 4.5, delay: 0.8 },
  { x: "32%", y: "86%", size: 1.5, duration: 5.9, delay: 2.1 },
  { x: "54%", y: "74%", size: 2.0, duration: 4.3, delay: 1.4 },
  { x: "72%", y: "83%", size: 1.8, duration: 5.1, delay: 0.5 },
  { x: "84%", y: "91%", size: 2.2, duration: 4.0, delay: 1.7 },
];
