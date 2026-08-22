/* ==================================================================
   VINYL COLOUR LIBRARY — Avery Dennison SC950 Cast Cut Vinyl Film

   Source: the shop's own SC950 product overview PDF
   (Avery Dennison doc A358158, 08/2024). Every name and code below is
   transcribed from that chart, and every hex is sampled from the
   printed swatch on the chart itself — nothing here is invented.

   The hexes are still approximations of a physical film: metallic
   flake and pearl do not survive a flat colour value, and the chart
   is CMYK print of a vinyl sample. Use the grid for orientation and
   always hand a customer the real swatch book.

   SC950 is a high-gloss film. "Matte" entries are the matte variants
   in the same range; "Metallic" are the metallic films on the last
   page of the chart. Satin and reflective are different product
   lines — add them when we have those charts.
   ================================================================== */

export type Finish = "gloss" | "matte" | "metallic";

export interface Swatch {
  name: string;
  code: string;
  hex: string;
  finish: Finish;
}

export const FILM = {
  brand: "Avery Dennison",
  product: "SC950 Cast Cut Vinyl Film",
  note: "Over 100 standard colours, plus custom colour matching.",
};

export const FINISHES: { id: Finish; label: string; blurb: string }[] = [
  { id: "gloss", label: "Gloss", blurb: "The standard SC950 finish — wet and reflective, closest to factory paint." },
  { id: "matte", label: "Matte", blurb: "No shine at all. Hides panel waves; shows fingerprints." },
  { id: "metallic", label: "Metallic", blurb: "Flake suspended in the film. Shifts as you walk past it — a flat swatch cannot show this." },
];

export const SWATCHES: Swatch[] = [
  { name: "White", code: "#101", hex: "#eeeeec", finish: "gloss" },
  { name: "True White", code: "#105", hex: "#e0e0de", finish: "gloss" },
  { name: "Cover White", code: "#108", hex: "#e0e0de", finish: "gloss" },
  { name: "Clear", code: "#119", hex: "#dddcdb", finish: "gloss" },
  { name: "Gloss Black", code: "#190", hex: "#050403", finish: "gloss" },
  { name: "Bright Yellow", code: "#206", hex: "#e8dc01", finish: "gloss" },
  { name: "Primrose Yellow", code: "#210", hex: "#edd400", finish: "gloss" },
  { name: "Gold", code: "#215", hex: "#9f782f", finish: "gloss" },
  { name: "Canary Yellow", code: "#220", hex: "#f5c600", finish: "gloss" },
  { name: "Rubber Duckie", code: "#225", hex: "#efca00", finish: "gloss" },
  { name: "Medium Yellow", code: "#230", hex: "#f4c200", finish: "gloss" },
  { name: "Yellow", code: "#235", hex: "#ecc400", finish: "gloss" },
  { name: "Sunflower Yellow", code: "#240", hex: "#fbbe00", finish: "gloss" },
  { name: "Dark Yellow", code: "#250", hex: "#fcb600", finish: "gloss" },
  { name: "Imitation Gold", code: "#253", hex: "#d49504", finish: "gloss" },
  { name: "Tangerine", code: "#315", hex: "#e32f24", finish: "gloss" },
  { name: "Apricot", code: "#355", hex: "#f49d11", finish: "gloss" },
  { name: "Orange", code: "#360", hex: "#ec5e0b", finish: "gloss" },
  { name: "Construction Orange", code: "#362", hex: "#f04c13", finish: "gloss" },
  { name: "Bright Orange", code: "#380", hex: "#e64a18", finish: "gloss" },
  { name: "Hibiscus Red", code: "#405", hex: "#ce282a", finish: "gloss" },
  { name: "Real Red", code: "#417", hex: "#ca101e", finish: "gloss" },
  { name: "Luminous Red", code: "#418", hex: "#dc1123", finish: "gloss" },
  { name: "Tomato Red", code: "#425", hex: "#ae1314", finish: "gloss" },
  { name: "Cardinal Red", code: "#430", hex: "#a41b1b", finish: "gloss" },
  { name: "Red", code: "#440", hex: "#cb1917", finish: "gloss" },
  { name: "Fire Red", code: "#445", hex: "#a01819", finish: "gloss" },
  { name: "Dark Red", code: "#450", hex: "#872d2c", finish: "gloss" },
  { name: "Spectra Red", code: "#460", hex: "#940118", finish: "gloss" },
  { name: "Burgundy", code: "#470", hex: "#621019", finish: "gloss" },
  { name: "Burgundy Maroon", code: "#480", hex: "#3d0414", finish: "gloss" },
  { name: "Soft Pink", code: "#508", hex: "#eb8ec2", finish: "gloss" },
  { name: "Violet", code: "#513", hex: "#44049f", finish: "gloss" },
  { name: "Blossom", code: "#515", hex: "#d43965", finish: "gloss" },
  { name: "Blush", code: "#519", hex: "#c7065f", finish: "gloss" },
  { name: "Magenta", code: "#530", hex: "#a12865", finish: "gloss" },
  { name: "Purple", code: "#565", hex: "#301772", finish: "gloss" },
  { name: "Berry", code: "#570", hex: "#5b276e", finish: "gloss" },
  { name: "Lavender", code: "#575", hex: "#6b4ea8", finish: "gloss" },
  { name: "Shade Blue", code: "#620", hex: "#374f6d", finish: "gloss" },
  { name: "Majestic Blue", code: "#625", hex: "#001634", finish: "gloss" },
  { name: "French Blue", code: "#626", hex: "#0052c0", finish: "gloss" },
  { name: "Egyptian Blue", code: "#628", hex: "#000b9c", finish: "gloss" },
  { name: "Olympic Blue", code: "#630", hex: "#005fb7", finish: "gloss" },
  { name: "Nautical Blue", code: "#635", hex: "#002749", finish: "gloss" },
  { name: "Light Blue", code: "#640", hex: "#0092ce", finish: "gloss" },
  { name: "Cascade Blue", code: "#642", hex: "#008ecf", finish: "gloss" },
  { name: "Peacock Blue", code: "#645", hex: "#0193c0", finish: "gloss" },
  { name: "Powder Blue", code: "#650", hex: "#9ec1d5", finish: "gloss" },
  { name: "Butterfly Blue", code: "#652", hex: "#6895b6", finish: "gloss" },
  { name: "Medium Blue", code: "#655", hex: "#014caa", finish: "gloss" },
  { name: "Byzantine Blue", code: "#659", hex: "#0126b3", finish: "gloss" },
  { name: "Intense Blue", code: "#665", hex: "#012d9b", finish: "gloss" },
  { name: "Vivid Blue", code: "#670", hex: "#001c80", finish: "gloss" },
  { name: "Interstate Blue", code: "#675", hex: "#003471", finish: "gloss" },
  { name: "Ocean Blue", code: "#678", hex: "#0148bf", finish: "gloss" },
  { name: "Reflex Blue", code: "#679", hex: "#000996", finish: "gloss" },
  { name: "Sapphire Blue", code: "#680", hex: "#000c61", finish: "gloss" },
  { name: "Impact Blue", code: "#682", hex: "#0163c6", finish: "gloss" },
  { name: "Royal Blue", code: "#683", hex: "#001574", finish: "gloss" },
  { name: "Impulse Blue", code: "#687", hex: "#001667", finish: "gloss" },
  { name: "Light Navy", code: "#690", hex: "#00081d", finish: "gloss" },
  { name: "Dark Blue", code: "#695", hex: "#00051b", finish: "gloss" },
  { name: "Dark Aqua", code: "#705", hex: "#018983", finish: "gloss" },
  { name: "Real Teal", code: "#715", hex: "#016e82", finish: "gloss" },
  { name: "Teal", code: "#720", hex: "#015672", finish: "gloss" },
  { name: "Parakeet Green", code: "#726", hex: "#01a101", finish: "gloss" },
  { name: "Dark Teal", code: "#730", hex: "#003c56", finish: "gloss" },
  { name: "Citrus Green", code: "#734", hex: "#5cd202", finish: "gloss" },
  { name: "Apple Green", code: "#760", hex: "#019901", finish: "gloss" },
  { name: "Olive Green", code: "#765", hex: "#4e7000", finish: "gloss" },
  { name: "Kelly Green", code: "#770", hex: "#017034", finish: "gloss" },
  { name: "Grow Green", code: "#772", hex: "#016f32", finish: "gloss" },
  { name: "Bright Green", code: "#775", hex: "#005c11", finish: "gloss" },
  { name: "Green", code: "#778", hex: "#016f51", finish: "gloss" },
  { name: "Yellow Green", code: "#780", hex: "#019a4d", finish: "gloss" },
  { name: "Forest Green", code: "#785", hex: "#013214", finish: "gloss" },
  { name: "Deep Green", code: "#790", hex: "#002110", finish: "gloss" },
  { name: "Dark Green", code: "#793", hex: "#010d01", finish: "gloss" },
  { name: "Pewter", code: "#804", hex: "#5e676c", finish: "gloss" },
  { name: "Light Gray", code: "#810", hex: "#c8c5c0", finish: "gloss" },
  { name: "Silver", code: "#817", hex: "#7b7e7f", finish: "gloss" },
  { name: "Palm Oyster", code: "#820", hex: "#b7b3b0", finish: "gloss" },
  { name: "Light Ash Gray", code: "#825", hex: "#9a9a9a", finish: "gloss" },
  { name: "Slate Gray", code: "#830", hex: "#949999", finish: "gloss" },
  { name: "Medium Gray", code: "#835", hex: "#979692", finish: "gloss" },
  { name: "Dark Gray", code: "#855", hex: "#575c68", finish: "gloss" },
  { name: "Light Silver", code: "#869", hex: "#85898c", finish: "gloss" },
  { name: "Battleship Gray", code: "#870", hex: "#303f3e", finish: "gloss" },
  { name: "Almond", code: "#910", hex: "#d5cbc1", finish: "gloss" },
  { name: "Beige", code: "#920", hex: "#d0c4b5", finish: "gloss" },
  { name: "Dark Beige", code: "#921", hex: "#cab69d", finish: "gloss" },
  { name: "Terracotta", code: "#960", hex: "#9a3101", finish: "gloss" },
  { name: "Sandstone", code: "#965", hex: "#a0826a", finish: "gloss" },
  { name: "Buckskin", code: "#970", hex: "#977133", finish: "gloss" },
  { name: "Cocoa", code: "#978", hex: "#3f1a00", finish: "gloss" },
  { name: "Dark Brown", code: "#983", hex: "#352314", finish: "gloss" },
  { name: "Chocolate Brown", code: "#990", hex: "#452c1f", finish: "gloss" },
  { name: "Matte White", code: "#102", hex: "#efefed", finish: "matte" },
  { name: "Matte Clear", code: "#104", hex: "#dfdedd", finish: "matte" },
  { name: "Matte Black", code: "#180", hex: "#252522", finish: "matte" },
  { name: "White Sparkle Metallic", code: "#160", hex: "#dededb", finish: "metallic" },
  { name: "Metallic Black Metallic", code: "#192", hex: "#110f10", finish: "metallic" },
  { name: "Ultra Black Metallic", code: "#195", hex: "#1a1f1f", finish: "metallic" },
  { name: "Champagne Mist Metallic", code: "#207", hex: "#af9e95", finish: "metallic" },
  { name: "Rose Gold Metallic", code: "#211", hex: "#c37b6d", finish: "metallic" },
  { name: "Bright Gold Metallic", code: "#213", hex: "#b69c4f", finish: "metallic" },
  { name: "Light Gold Metallic", code: "#217", hex: "#ad9a77", finish: "metallic" },
  { name: "Ultra Gold Metallic", code: "#219", hex: "#9f7b49", finish: "metallic" },
  { name: "Red Metallic", code: "#441", hex: "#900214", finish: "metallic" },
  { name: "Autumn Maple Metallic", code: "#455", hex: "#550e0e", finish: "metallic" },
  { name: "Ultra Red Metallic", code: "#481", hex: "#862117", finish: "metallic" },
  { name: "Ultra Rose Quartz Metallic", code: "#585", hex: "#a93e67", finish: "metallic" },
  { name: "Mist Blue Metallic", code: "#641", hex: "#5085aa", finish: "metallic" },
  { name: "Bright Blue Metallic", code: "#646", hex: "#024190", finish: "metallic" },
  { name: "Electric Blue Metallic", code: "#647", hex: "#011d77", finish: "metallic" },
  { name: "Grand Blue Metallic", code: "#651", hex: "#030f3d", finish: "metallic" },
  { name: "Dark Royal Blue Metallic", code: "#653", hex: "#172241", finish: "metallic" },
  { name: "Ultra Blue Metallic", code: "#688", hex: "#032d8a", finish: "metallic" },
  { name: "Hunter Green Metallic", code: "#779", hex: "#032d2f", finish: "metallic" },
  { name: "Silver Metallic", code: "#801", hex: "#a7a6aa", finish: "metallic" },
  { name: "Charcoal Metallic", code: "#805", hex: "#454840", finish: "metallic" },
  { name: "Gunmetal Metallic", code: "#806", hex: "#464748", finish: "metallic" },
  { name: "Dark Charcoal Metallic", code: "#809", hex: "#191a22", finish: "metallic" },
  { name: "Pewter Metallic", code: "#815", hex: "#706e6c", finish: "metallic" },
  { name: "Ultra Silver Metallic", code: "#877", hex: "#999c9c", finish: "metallic" },
  { name: "Light Briar Brown Metallic", code: "#923", hex: "#756053", finish: "metallic" },
  { name: "Bronze Metallic", code: "#930", hex: "#7b4b1d", finish: "metallic" },
];

/* The films we buy, and why. Supplied by the shop. */
export const MATERIALS = [
  { brand: "3M", lines: ["2080 Series", "IJ180Cv3", "8518 laminate"] },
  { brand: "Avery Dennison", lines: ["SW900", "MPI 1105", "DOL 1360"] },
];

export const SUPPLIER = "Supplied through Grimco";
