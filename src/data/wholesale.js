import { store } from "@/data/catalog";

/** Wholesale / bulk supply details shown on /wholesale. */
export const wholesale = {
  minOrderKg: 25,
  form: "Raw / unflavoured bulk powder",
  supplier: { label: "Supplier", city: "Gujarat" },
  // Where enquiries from the form are sent (not shown on the page).
  // Swap in a dedicated wholesale number / email here when there is one.
  contact: { whatsapp: store.phoneHref.replace(/\D/g, ""), email: store.email },
};

/** "Where we operate" — how a bulk order moves from source to buyer. */
export const wholesaleOperations = [
  {
    label: "Sourced from",
    value: "USA · NZ · Germany",
    text: "Every lot is imported raw material — nothing is sourced from China.",
    flags: true,
    tags: [],
  },
  {
    label: "Supplier",
    value: "Gujarat",
    text: "Every bulk order is handled from our supplier’s production house in Gujarat — stock is received and packed here.",
    tags: ["Production house"],
  },
  {
    label: "Packed as",
    value: "25 kg sacks",
    text: "Raw, unflavoured powder in 25 kg bulk sacks — ready for repacking, blending or your own label.",
    tags: ["Raw", "Unflavoured", "Bulk"],
  },
  {
    label: "Dispatched",
    value: "Pan India",
    text: "We ship bulk orders to any city in India. Delivery time and freight are confirmed with your quote.",
    tags: ["All states"],
  },
];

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
  { k: "Supplied from Gujarat", v: "Bulk orders are packed and dispatched by our supplier in Gujarat." },
];
