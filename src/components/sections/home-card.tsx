import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import { Icon, type IconName } from "@/components/ui/icon";

type HomeCardProps = {
  image: StaticImageData;
  alt: string;
  chip: string;
  title: string;
  meta: { icon: IconName; label: string }[];
  price: string;
  onRequest?: boolean;
  href: string;
  /** Category used by the catalogue filter. */
  category?: "home" | "plot";
};

/** Property card: rendering, key facts, price and an enquiry link. */
export function HomeCard({ image, alt, chip, title, meta, price, onRequest, href, category }: HomeCardProps) {
  return (
    <article className="home-card" data-cat={category}>
      <div className="home-card__media">
        <Image
          src={image}
          alt={alt}
          placeholder="blur"
          sizes="(min-width: 1025px) 300px, (min-width: 721px) 50vw, 100vw"
        />
        <span className="chip chip--glass">{chip}</span>
      </div>
      <div className="home-card__body">
        <h3 className="home-card__title">{title}</h3>
        <div className="home-card__meta">
          {meta.map((item) => (
            <span key={item.label}>
              <Icon name={item.icon} />
              {item.label}
            </span>
          ))}
        </div>
        <div className="home-card__foot">
          <div className={onRequest ? "price price--request" : "price"}>
            <small>Price</small>
            <strong>{price}</strong>
          </div>
          <Link className="card-link" href={href}>
            Enquire<span className="sr-only"> about the {title}</span> <Icon name="arrow-right" />
          </Link>
        </div>
      </div>
    </article>
  );
}
