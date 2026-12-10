import type { StaticImageData } from "next/image";

import vcDetached4 from "@/assets/projects/verizon-court/4bed-fully-detached-duplex.jpg";
import vcSemi4 from "@/assets/projects/verizon-court/4bed-semi-detached-duplex.jpg";
import vcSemi3 from "@/assets/projects/verizon-court/3bed-semi-detached-duplex.jpg";
import vcTerrace5 from "@/assets/projects/verizon-court/5bed-terrace-duplex.jpg";
import vcPlotSemi4 from "@/assets/projects/verizon-court/plot-4bed-semi-detached-duplex.jpg";
import vcPlotDetached4 from "@/assets/projects/verizon-court/plot-4bed-fully-detached-duplex.jpg";
import vcPlotTerrace3 from "@/assets/projects/verizon-court/plot-3bed-terrace-duplex.jpg";
import dw1 from "@/assets/projects/dawaki-news-engineering/site-01.jpg";
import dw2 from "@/assets/projects/dawaki-news-engineering/site-02.jpg";
import dw3 from "@/assets/projects/dawaki-news-engineering/site-03.jpg";
import dw4 from "@/assets/projects/dawaki-news-engineering/site-04.jpg";
import dw5 from "@/assets/projects/dawaki-news-engineering/site-05.jpg";
import dw6 from "@/assets/projects/dawaki-news-engineering/site-06.jpg";
import dw7 from "@/assets/projects/dawaki-news-engineering/site-07.jpg";
import dw8 from "@/assets/projects/dawaki-news-engineering/site-08.jpg";
import dw9 from "@/assets/projects/dawaki-news-engineering/site-09.jpg";
import dw10 from "@/assets/projects/dawaki-news-engineering/site-10.jpg";
import sg1 from "@/assets/projects/sagamu-ayetoro/site-01.jpg";
import sg2 from "@/assets/projects/sagamu-ayetoro/site-02.jpg";
import sg3 from "@/assets/projects/sagamu-ayetoro/site-03.jpg";
import sg4 from "@/assets/projects/sagamu-ayetoro/site-04.jpg";
import sg5 from "@/assets/projects/sagamu-ayetoro/site-05.jpg";
import sg6 from "@/assets/projects/sagamu-ayetoro/site-06.jpg";
import sg7 from "@/assets/projects/sagamu-ayetoro/site-07.jpg";
import sg8 from "@/assets/projects/sagamu-ayetoro/site-08.jpg";
import sg9 from "@/assets/projects/sagamu-ayetoro/site-09.jpg";
import sg10 from "@/assets/projects/sagamu-ayetoro/site-10.jpg";
import sg11 from "@/assets/projects/sagamu-ayetoro/site-11.jpg";
import sg12 from "@/assets/projects/sagamu-ayetoro/site-12.jpg";
import sg13 from "@/assets/projects/sagamu-ayetoro/site-13.jpg";
import sg14 from "@/assets/projects/sagamu-ayetoro/site-14.jpg";
import sg15 from "@/assets/projects/sagamu-ayetoro/site-15.jpg";
import sg16 from "@/assets/projects/sagamu-ayetoro/site-16.jpg";

/** Every image is labelled as a render or a site photo, never passed off as a finished build. */
export type GalleryItem = {
  image: StaticImageData;
  alt: string;
  caption: string;
  kind: "Render" | "Site photo";
  size?: "big" | "wide" | "tall";
  objectPosition?: string;
};

export type Project = {
  id: "verizon-court" | "dawaki" | "sagamu";
  /** Name used on chips and links. */
  name: string;
  eyebrow: string;
  heading: { text: string; emphasis: string };
  lead: string;
  facts: { term: string; detail: string }[];
  gallery: GalleryItem[];
  /** Home page showcase tile. Project statuses are open question Q6. */
  tile: { title: string; image: StaticImageData; status: string; detail: string; location: string };
};

const render = (image: StaticImageData, label: string, alt: string, size?: GalleryItem["size"]): GalleryItem => ({
  image,
  alt,
  caption: `${label} · Render`,
  kind: "Render",
  size,
});

const dawaki = (image: StaticImageData, alt: string, size?: GalleryItem["size"], objectPosition?: string): GalleryItem => ({
  image,
  alt,
  caption: "Dawaki site, Abuja · Site photo",
  kind: "Site photo",
  size,
  objectPosition,
});

const sagamu = (image: StaticImageData, alt: string, size?: GalleryItem["size"]): GalleryItem => ({
  image,
  alt,
  caption: "Ayetoro, Sagamu · Site photo",
  kind: "Site photo",
  size,
});

export const projects: Project[] = [
  {
    id: "verizon-court",
    name: "Verizon Court",
    eyebrow: "Federal Capital Territory, Abuja",
    heading: { text: "Verizon Court, ", emphasis: "Phases 1–3" },
    lead: "The Golden Era smart duplex range in one estate: semi-detached, fully detached and terrace duplexes, plus duplex plots for buyers who prefer to build.",
    facts: [
      { term: "Status", detail: "Now selling" },
      { term: "Phases", detail: "1 · 2 · 3" },
      { term: "House types", detail: "3–5 bedroom duplexes" },
      { term: "From", detail: "₦20M" },
    ],
    gallery: [
      render(vcDetached4, "4-Bedroom Fully Detached Duplex", "Render of a 4-bedroom fully detached duplex at Verizon Court", "big"),
      render(vcPlotSemi4, "4-Bedroom Semi-Detached Duplex Plot", "Render of the 4-bedroom semi-detached duplex plot type"),
      render(vcPlotDetached4, "4-Bedroom Full Detached Duplex Plot", "Render of the 4-bedroom full detached duplex plot type"),
      render(vcPlotTerrace3, "3-Bedroom Terrace Duplex Plot", "Render of the 3-bedroom terrace duplex plot type"),
      render(vcSemi4, "4-Bedroom Semi-Detached Duplex", "Render of a 4-bedroom semi-detached duplex at Verizon Court"),
      render(vcSemi3, "3-Bedroom Semi-Detached Duplex", "Render of a 3-bedroom semi-detached duplex at Verizon Court", "wide"),
      render(vcTerrace5, "5-Bedroom Terrace Duplex", "Render of a 5-bedroom terrace duplex at Verizon Court", "wide"),
    ],
    tile: {
      title: "Verizon Court",
      image: vcDetached4,
      status: "Now selling",
      detail: "Phases 1 · 2 · 3",
      location: "Federal Capital Territory, Abuja",
    },
  },
  {
    id: "dawaki",
    name: "Dawaki · News Engineering",
    eyebrow: "Dawaki, Abuja",
    heading: { text: "Dawaki · ", emphasis: "News Engineering" },
    lead: "Our Dawaki site in the Federal Capital Territory. These photographs show the land and the early works on the ground.",
    facts: [
      { term: "Status", detail: "Site development" },
      { term: "Hub", detail: "Abuja, FCT" },
      { term: "Title", detail: "FCDA/AGIS due diligence" },
      { term: "Imagery", detail: "10 site photographs" },
    ],
    gallery: [
      dawaki(dw2, "Site photo: green hillside land with a multi-storey building beyond, Dawaki", "big", "50% 60%"),
      dawaki(dw1, "Site photo: block wall and cleared ground with buildings in the distance", "tall"),
      dawaki(dw4, "Site photo: a team member standing on site with neighbouring houses behind", "tall"),
      dawaki(dw10, "Site photo: concrete columns rising from a new foundation slab", "tall"),
      dawaki(dw6, "Site photo: cleared ground at the foot of a rock face", "tall"),
      dawaki(dw8, "Site photo: a team member beside a bulldozer on the earthworks", "tall"),
      dawaki(dw7, "Site photo: green open land below a rocky ridge", "tall"),
      // A full last row: one wide and two single cells.
      dawaki(dw3, "Site photo: gravel stockpiles beside a rock face", "wide", "50% 70%"),
      dawaki(dw5, "Site photo: open ground with stone heaps below a rocky hillside", undefined, "50% 65%"),
      dawaki(dw9, "Site photo: green land at the foot of a tall rock face", undefined, "50% 55%"),
    ],
    tile: {
      title: "Dawaki · News Engineering",
      image: dw2,
      status: "Site development",
      detail: "10 site photos",
      location: "Dawaki, Abuja",
    },
  },
  {
    id: "sagamu",
    name: "Sagamu · Ayetoro",
    eyebrow: "Sagamu, Ogun State",
    heading: { text: "Ayetoro Bus Stop, ", emphasis: "Lagos–Ibadan Expressway" },
    lead: "A Sagamu site in the industrial-residential corridor that is driving demand for workforce housing and executive estates. The photographs show site clearance and redevelopment in progress.",
    facts: [
      { term: "Status", detail: "Site development" },
      { term: "Hub", detail: "Sagamu, Ogun State" },
      { term: "Title", detail: "Ogun Bureau of Lands & Survey" },
      { term: "Imagery", detail: "16 site photographs" },
    ],
    gallery: [
      sagamu(sg5, "Site photo: tipper truck inside a warehouse under redevelopment, Sagamu", "big"),
      sagamu(sg3, "Site photo: crew working under an opened warehouse roof"),
      sagamu(sg4, "Site photo: team inspecting steel members on site"),
      sagamu(sg2, "Site photo: open paved compound with low buildings"),
      sagamu(sg6, "Site photo: paved yard with stacked blocks and perimeter wall"),
      sagamu(sg7, "Site photo: warehouse buildings across a cleared compound", "wide"),
      sagamu(sg1, "Site photo: drainage works beside a warehouse wall"),
      sagamu(sg8, "Site photo: dismantled roofing sheets beside a warehouse"),
      sagamu(sg10, "Site photo: crew stacking removed roofing sheets in the yard", "tall"),
      sagamu(sg9, "Site photo: debris waiting for clearance inside a warehouse bay"),
      sagamu(sg11, "Site photo: workers clearing a paved yard with a tipper truck behind", "wide"),
      sagamu(sg12, "Site photo: long paved access lane along the perimeter wall", "tall"),
      sagamu(sg13, "Site photo: open compound with a two-storey block beyond"),
      sagamu(sg14, "Site photo: wide paved yard facing the main warehouse"),
      sagamu(sg15, "Site photo: warehouse and office block across the paved yard", "wide"),
      sagamu(sg16, "Site photo: main warehouse seen from the edge of the compound"),
    ],
    tile: {
      title: "Sagamu · Ayetoro Bus Stop",
      image: sg5,
      status: "Site development",
      detail: "16 site photos",
      location: "Lagos–Ibadan Expressway, Ogun State",
    },
  },
];
