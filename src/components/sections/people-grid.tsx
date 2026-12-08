import Image from "next/image";

import type { Person } from "@/content/team";

/** Board portraits. `large` is the About page layout (three columns, full roles, founder tag). */
export function PeopleGrid({ people, large }: { people: Person[]; large?: boolean }) {
  return (
    <div className={large ? "people people--lg" : "people"} data-reveal-group>
      {people.map((person) => (
        <article className="person" key={person.name}>
          <div className="person__photo">
            <Image
              src={person.image}
              alt={`Portrait of ${person.name}`}
              placeholder="blur"
              sizes={large ? "(min-width: 1025px) 400px, (min-width: 721px) 33vw, 100vw" : "(min-width: 1025px) 200px, 50vw"}
            />
            {large && person.founder ? <span className="chip chip--gold person__tag">Founder</span> : null}
          </div>
          <h3>{person.name}</h3>
          <p>{large ? person.role : (person.roleShort ?? person.role)}</p>
        </article>
      ))}
    </div>
  );
}
