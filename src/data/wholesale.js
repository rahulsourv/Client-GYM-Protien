/**
 * Wholesale / bulk supply details shown on /wholesale.
 * Source: client brief (Dec 2026). Items marked PLACEHOLDER still need the owner to confirm.
 */
export const wholesale = {
  minOrderKg: 25,
  form: "Raw / unflavoured bulk powder",
  // PLACEHOLDER — the brief says "Gurgaon address"; full street address not yet provided.
  office: { label: "Corporate office", city: "Gurgaon, Haryana", address: null },
  production: { label: "Production house", city: "Gujarat", address: null },
};

export const wholesaleImages = {
  hero: { src: "/assets/wholesale/warehouse.png", alt: "Pallets of 25 kg HV Nutrition whey protein sacks stacked in a warehouse" },
  production: { src: "/assets/wholesale/production-house.png", alt: "Powder blending and processing equipment at the production house" },
};

export const wholesaleProducts = [
  {
    id: "whey",
    name: "Whey Protein",
    image: { src: "/assets/wholesale/whey-25kg-sack.png", width: 1122, height: 1402, alt: "HV Nutrition 25 kg whey protein bulk sack with a scoop of whey powder" },
    origin: "Imported · USA & New Zealand",
    blurb: "Dairy-sourced whey from US and New Zealand suppliers, supplied raw in bulk for repacking, private label or manufacturing.",
    grades: [
      { name: "Whey Concentrate", tag: "WPC" },
      { name: "Whey Isolate", tag: "WPI" },
      { name: "Hydrolyzed Whey", tag: "WPH" },
    ],
    // From the brief: "97, 98, 100, 85" — confirm what each figure refers to (purity / protein %).
    specs: ["85", "97", "98", "100"],
  },
  {
    id: "creatine",
    name: "Creatine Monohydrate",
    image: { src: "/assets/wholesale/creatine-25kg-bag.png", width: 1122, height: 1402, alt: "HV Nutrition 25 kg creatine monohydrate bulk bag with a scoop of creatine powder" },
    origin: "Imported · Germany",
    blurb: "Only imported German creatine — Creapure®. Raw, unflavoured monohydrate in bulk.",
    grades: [{ name: "Creapure® Creatine Monohydrate", tag: "DE" }],
    specs: null,
  },
];

export const wholesalePromises = [
  { k: "No Chinese product", v: "Every lot is imported from the USA, New Zealand or Germany — never sourced from China." },
  { k: `Minimum ${wholesale.minOrderKg} kg`, v: "Wholesale orders start at 25 kg per product. Larger volumes priced on request." },
  { k: "Raw bulk powder", v: "Supplied raw and unflavoured — ready for repacking, blending or your own label." },
  { k: "Gurgaon · Gujarat", v: "Corporate office in Gurgaon with our production house in Gujarat." },
];
