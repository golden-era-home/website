import type { Hub } from "@/content/hubs";

/** The three operating hubs, on a navy section. `variant` picks the home or investor copy. */
export function HubGrid({ hubs, variant }: { hubs: Hub[]; variant: "overview" | "investor" }) {
  return (
    <div className="grid grid-3" data-reveal-group>
      {hubs.map((hub) => {
        const copy = hub[variant];
        return (
          <article className="hub" key={hub.id}>
            <div className="hub__top">
              <span className="hub__index">{hub.index}</span>
              <span className="chip chip--dark">{copy.tag}</span>
            </div>
            <h3 className="hub__name">{hub.name}</h3>
            <p className="hub__state">{copy.state}</p>
            <p className="hub__label">Growth corridors</p>
            <div className="hub__chips">
              {hub.corridors.map((corridor) => (
                <span className="chip chip--dark" key={corridor}>
                  {corridor}
                </span>
              ))}
            </div>
            <p className="hub__adv">{copy.summary}</p>
          </article>
        );
      })}
    </div>
  );
}
