/* Everything the client may want to change lives in this one file. */

export const CONTACT = {
  phone: "+254 115 374 520",
  tel: "+254115374520",
  whatsapp: "254115374520",
  email: "info@nativebounty.co.ke",
  address: "Off Nakuru–Nairobi Highway, Kariandusi Area, Gilgil, Nakuru County",
  hours: ["Monday to Friday, 8am to 5pm", "Saturday, 9am to 4pm"],
};

export const waLink = (text: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Baskets & services", to: "/products-services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const FREQUENCIES = ["Weekly", "Fortnightly", "Monthly"] as const;
export type Frequency = (typeof FREQUENCIES)[number];

export type BasketId = "household" | "premium" | "institutional";

export const BASKETS: {
  id: BasketId;
  name: string;
  audience: string;
  description: string;
}[] = [
  {
    id: "household",
    name: "Household",
    audience: "For families and homes",
    description:
      "Fresh indigenous vegetables, fruits, herbs and root crops, sized for everyday family cooking.",
  },
  {
    id: "premium",
    name: "Premium",
    audience: "For homes that want more variety",
    description:
      "Everything fresh, plus dried vegetables, indigenous flours, spice blends and seasonal specialties.",
  },
  {
    id: "institutional",
    name: "Institutional",
    audience: "For schools, hospitals, hotels and offices",
    description:
      "Bulk volumes for kitchens that cook for many, with consistent supply and consistent quality.",
  },
];

/* Local names are the ones shoppers use at the market. */
export const CROPS = [
  { name: "Managu", english: "African nightshade" },
  { name: "Terere", english: "Amaranth" },
  { name: "Saget", english: "Spider plant" },
  { name: "Kunde", english: "Cowpea leaves" },
  { name: "Nduma", english: "Arrowroot" },
  { name: "Viazi vitamu", english: "Sweet potatoes" },
  { name: "Muhogo", english: "Cassava" },
];

export const CATEGORIES = [
  { title: "Fresh indigenous vegetables", items: ["African nightshade (managu)", "Amaranth (terere)", "Spider plant (saget)", "Cowpea leaves (kunde)", "Other traditional leafy greens"] },
  { title: "Root crops and tubers", items: ["Arrowroot (nduma)", "Sweet potatoes", "Cassava", "Yams", "Other traditional roots"] },
  { title: "Fruits and herbs", items: ["Indigenous fruits", "Wild fruits", "Traditional herbs", "Medicinal plants"] },
  { title: "Dried vegetables and flours", items: ["Dried leafy greens", "Indigenous flours", "Traditional grain flours"] },
  { title: "Seeds and spice blends", items: ["Indigenous seed varieties", "Traditional spice blends", "Herbal mixes"] },
  { title: "Healthy snacks", items: ["Nutrient-dense traditional snacks", "Indigenous grain snacks"] },
];

export const SERVICES = [
  { title: "Farmer training", text: "We train farmers in sustainable practices, quality standards and post-harvest handling, so the harvest is consistent and good." },
  { title: "Produce aggregation", text: "We bring together the harvest of trained farmer groups, so households and institutions can count on the volume." },
  { title: "Quality assurance", text: "Every batch is inspected and tested for chemical residues before it reaches a customer." },
  { title: "Consultancy", text: "We advise organizations and development partners on indigenous food systems, sustainable agriculture and market linkages." },
];

export const STEPS = [
  { title: "Farmers grow it", text: "Contracted farmer groups grow indigenous crops on their own land, using sustainable, organic methods." },
  { title: "We collect and test it", text: "The harvest is inspected and tested for chemical residues before it is cleared for a basket." },
  { title: "We pack and deliver it", text: "Cleared produce is sorted, packed and delivered weekly, fortnightly or monthly." },
  { title: "You tell us how it was", text: "Your feedback after each delivery shapes what we source and how we pack it." },
];

export const VALUES = [
  { title: "Sustainability", text: "Farming practices that restore ecosystems and keep food systems working for generations to come." },
  { title: "Integrity", text: "Transparent and fair, from the prices we pay farmers to the quality we promise customers." },
  { title: "Innovation", text: "Better ways to source, package and deliver indigenous foods." },
  { title: "Inclusivity", text: "Room for women, youth and marginalized farming communities to take a full part." },
  { title: "Quality", text: "Every basket is inspected, tested and packed for freshness and safety." },
  { title: "Community empowerment", text: "Farmer training, reliable markets and local leadership for stronger rural communities." },
  { title: "Environmental stewardship", text: "Agroecology, indigenous seed conservation and less food waste at every stage." },
];

export const IMPACT = [
  { title: "Fair, stable farmer incomes", text: "Direct market access means predictable returns for the harvest." },
  { title: "Better nutrition", text: "Nutrient-dense indigenous foods within reach of homes and institutions." },
  { title: "Biodiversity conserved", text: "A market for indigenous crops gives farmers a reason to keep the seed." },
  { title: "Climate resilience", text: "Agroecology and diverse sourcing soften the effect of climate shocks." },
  { title: "Less food wasted", text: "A short route from farm to basket cuts post-harvest losses." },
];
