/** The three operating hubs and their growth corridors (company profile §11). */
export type Hub = {
  id: "abuja" | "lagos" | "sagamu";
  index: string;
  name: string;
  corridors: string[];
  /** Copy for the home page overview. */
  overview: { tag: string; state: string; summary: string };
  /** Copy for the investor page. */
  investor: { tag: string; state: string; summary: string };
};

export const hubs: Hub[] = [
  {
    id: "abuja",
    index: "01",
    name: "Abuja",
    corridors: ["Utako", "Katampe Ext.", "Wuye", "Jahi", "Guzape", "Apo", "Airport Rd / Lugbe"],
    overview: {
      tag: "Corporate headquarters",
      state: "Federal Capital Territory",
      summary:
        "Administrative stability, strong executive-housing demand, a diplomatic presence and capital preservation backed by FCDA/AGIS titles.",
    },
    investor: {
      tag: "Capital preservation",
      state: "Corporate headquarters · FCT",
      summary:
        "Administrative stability, high executive-housing demand, diplomatic presence, and capital preservation backed by FCDA/AGIS titles.",
    },
  },
  {
    id: "lagos",
    index: "02",
    name: "Lagos",
    corridors: ["Lekki–Epe Expressway", "Ibeju-Lekki FTZ", "Ikeja", "Festac Town", "Mainland"],
    overview: {
      tag: "Commercial hub",
      state: "Lagos State",
      summary:
        "Nigeria's largest commercial economy, with deep rental-yield liquidity, coastal infrastructure expansion and strong diaspora appetite.",
    },
    investor: {
      tag: "Rental yield",
      state: "Commercial hub · Lagos State",
      summary:
        "Nigeria's largest commercial economy: deep rental-yield liquidity, coastal infrastructure expansion and strong diaspora appetite.",
    },
  },
  {
    id: "sagamu",
    index: "03",
    name: "Sagamu",
    corridors: ["Sagamu Interchange", "Lagos–Ibadan Expressway", "Sagamu–Benin/Ore"],
    overview: {
      tag: "Industrial & logistics axis",
      state: "Ogun State",
      summary:
        "A fast-growing manufacturing and logistics hub driving demand for workforce housing, executive estates and high-ROI land banking.",
    },
    investor: {
      tag: "High-ROI land banking",
      state: "Industrial & logistics axis · Ogun State",
      summary:
        "A fast-expanding manufacturing and logistics hub with surging demand for workforce housing and executive estates.",
    },
  },
];
