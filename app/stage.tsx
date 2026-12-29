import Image from "next/image";
import { Bean } from "./art";
import { Seal } from "./prints";
import { drinks, cupPhoto } from "./data";
export default function Stage() {
  return (
    <div className="stage" aria-hidden="true">
      <div className="fan-depth">
        <div className="fan">
          {drinks.map((d, i) => (
            <div className="cup-slot" data-flavor={d.id} key={d.id}>
              <Image
                src={cupPhoto(d.id)}
                width={260}
                height={348}
                alt=""
                loading="eager"
                fetchPriority={i === 1 ? "high" : i > 2 ? "low" : "auto"}
                unoptimized
              />
            </div>
          ))}
          <div className="sticker">
            <Seal />
          </div>
          <Bean className="bean bean-a" />
          <Bean className="bean bean-b" />
          <div className="cup-caption">
            {drinks.map((d) => (
              <span key={d.id} data-note={d.id}>
                {d.name}
              </span>
            ))}
            <svg
              viewBox="0 0 58 30"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 4Q12 30 53 21L43 15M53 21L43 28" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
