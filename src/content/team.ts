import type { StaticImageData } from "next/image";

import yunusa from "@/assets/team/yunusa-seidu-abbah_chairman-ceo.jpg";
import achimi from "@/assets/team/achimi-mohammed_ed-finance-investment.jpg";
import enenche from "@/assets/team/enenche-yusuf-ishiaka_ed-operations-engineering.jpg";
import bashir from "@/assets/team/mohammed-bashir-musa_sales-marketing-diaspora.jpg";
import fatima from "@/assets/team/hajia-fatima-y-enenche_general-secretary.jpg";
import muiz from "@/assets/team/muiz-eleojo-yunusa_director-social-media.jpg";

/**
 * Board of directors (company profile §5). The founder's preferred name form is open question Q7:
 * the profile uses both "Engr. Seidu Yunusa" and "Yunusa Seidu Abbah".
 */
export type Person = {
  name: string;
  role: string;
  /** Shorter role for the home page teaser. */
  roleShort?: string;
  image: StaticImageData;
  founder?: boolean;
};

export const board: Person[] = [
  {
    name: "Yunusa Seidu Abbah",
    role: "Chairman / Chief Executive Officer",
    roleShort: "Chairman / CEO",
    image: yunusa,
    founder: true,
  },
  { name: "Achimi Mohammed", role: "Executive Director, Finance & Investment", image: achimi },
  { name: "Enenche Yusuf Ishiaka", role: "Executive Director, Operations & Engineering", image: enenche },
  { name: "Mohammed Bashir Musa", role: "Sales, Marketing & Diaspora Desk", image: bashir },
  { name: "Hajia Fatima Y. Enenche", role: "General Secretary", image: fatima },
  { name: "Muiz Eleojo Yunusa", role: "Director, Social Media", image: muiz },
];
