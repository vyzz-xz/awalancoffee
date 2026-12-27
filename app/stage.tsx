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
          <svg
            className="ink-dash"
            viewBox="0 0 86 70"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          >
            <path d="M58 53 18 32m53 6L52 5m-5 61L4 65" />
          </svg>
        </div>
      </div>
    </div>
  );
}
