import { Icon, type IconName } from "@/components/ui/icon";

export type Feature = { icon: IconName; title: string; text: string };

/** Estate infrastructure list: icon, title and one line each, two columns. */
export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <div className="features" data-reveal-group>
      {features.map((feature) => (
        <div className="feature" key={feature.title}>
          <span className="feature__icon">
            <Icon name={feature.icon} />
          </span>
          <div>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Cards for the four buyer groups. */
export function AudienceGrid({ audiences }: { audiences: Feature[] }) {
  return (
    <div className="grid grid-4" data-reveal-group>
      {audiences.map((audience) => (
        <article className="audience" key={audience.title}>
          <span className="feature__icon">
            <Icon name={audience.icon} />
          </span>
          <h3>{audience.title}</h3>
          <p>{audience.text}</p>
        </article>
      ))}
    </div>
  );
}
