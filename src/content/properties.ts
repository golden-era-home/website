import type { StaticImageData } from "next/image";

import semi4 from "@/assets/projects/verizon-court/4bed-semi-detached-duplex.jpg";
import detached4 from "@/assets/projects/verizon-court/4bed-fully-detached-duplex.jpg";
import semi3 from "@/assets/projects/verizon-court/3bed-semi-detached-duplex.jpg";
import terrace5 from "@/assets/projects/verizon-court/5bed-terrace-duplex.jpg";
import plotSemi4 from "@/assets/projects/verizon-court/plot-4bed-semi-detached-duplex.jpg";
import plotDetached4 from "@/assets/projects/verizon-court/plot-4bed-fully-detached-duplex.jpg";
import plotTerrace3 from "@/assets/projects/verizon-court/plot-3bed-terrace-duplex.jpg";

/**
 * Verizon Court units with published prices (company flyers).
 * Open questions: Q1 (the 4-bed detached flyer says "50 sqm", so size shows as TBC)
 * and Q2 (whether prices cover the plot or the finished home).
 */
export type HomeUnit = {
  slug: "4bed-semi" | "4bed-detached" | "3bed-semi" | "5bed-terrace";
  title: string;
  bedrooms: number;
  size: string;
  price: string;
  image: StaticImageData;
  alt: string;
};

export const homes: HomeUnit[] = [
  {
    slug: "4bed-semi",
    title: "4-Bedroom Semi-Detached Duplex",
    bedrooms: 4,
    size: "300 sqm",
    price: "₦20M",
    image: semi4,
    alt: "Rendering of a modern white 4-bedroom semi-detached duplex with glass balconies",
  },
  {
    slug: "4bed-detached",
    title: "4-Bedroom Fully Detached Duplex",
    bedrooms: 4,
    size: "Size TBC",
    price: "₦30M",
    image: detached4,
    alt: "Rendering of a contemporary 4-bedroom fully detached duplex with timber screens",
  },
  {
    slug: "3bed-semi",
    title: "3-Bedroom Semi-Detached Duplex",
    bedrooms: 3,
    size: "300 sqm",
    price: "₦20M",
    image: semi3,
    alt: "Rendering of a white 3-bedroom semi-detached duplex with a black sedan in the driveway",
  },
  {
    slug: "5bed-terrace",
    title: "5-Bedroom Terrace Duplex",
    bedrooms: 5,
    size: "200 sqm",
    price: "₦50M",
    image: terrace5,
    alt: "Rendering of a 5-bedroom terrace duplex with a hipped roof and timber cladding",
  },
];

export type PlotUnit = { title: string; image: StaticImageData; alt: string };

export const plots: PlotUnit[] = [
  {
    title: "4-Bedroom Semi-Detached Duplex Plot",
    image: plotSemi4,
    alt: "Rendering of the 4-bedroom semi-detached duplex type for this plot",
  },
  {
    title: "4-Bedroom Full Detached Duplex Plot",
    image: plotDetached4,
    alt: "Rendering of the 4-bedroom fully detached duplex type for this plot",
  },
  {
    title: "3-Bedroom Terrace Duplex Plot",
    image: plotTerrace3,
    alt: "Rendering of the 3-bedroom terrace duplex type for this plot",
  },
];

/** Options for the booking form's "I'm interested in" field. Values match the `?unit=` links on property cards. */
export const enquiryGroups = [
  {
    label: "Homes at Verizon Court",
    options: homes.map((home) => ({ value: home.slug as string, label: `${home.title} · ${home.price}` })),
  },
  {
    label: "Other",
    options: [
      { value: "plot", label: "Serviced or duplex plots" },
      { value: "virtual", label: "Virtual inspection (diaspora)" },
      { value: "invest", label: "Investment / bulk purchase" },
      { value: "consult", label: "Consultancy or joint venture" },
    ],
  },
];

export const enquiryValues = enquiryGroups.flatMap((group) => group.options.map((option) => option.value));

export function enquiryLabel(value: string) {
  return enquiryGroups.flatMap((group) => group.options).find((option) => option.value === value)?.label ?? value;
}
