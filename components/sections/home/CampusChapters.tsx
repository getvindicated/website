import Image from "next/image";
import Link from "next/link";
import type { HomePageDict } from "@/lib/i18n/dictionary";
import { ArrowRightIcon } from "../shared/icons";

// Arched frames echo the arches of Royce Hall and the Campanile. Cards,
// images and dict.items are matched by index: keep the same order in every
// language file. `apply` cards (new chapters still building their first
// board) link to the board application on /apply with the chapter picked;
// the others go to the volunteer form. `position` is each photo's own crop
// in the "photo" frame (the Quarry keeps the frame's default).
type Campus = {
  chapter: string;
  frame: "royce" | "tower" | "photo";
  src: string;
  width: number;
  height: number;
  sizes: string;
  apply?: boolean;
  position?: string;
};

const CAMPUSES: Campus[] = [
  {
    chapter: "ucla",
    frame: "royce",
    src: "/images/campus/royce-hall.webp",
    width: 697,
    height: 321,
    // Sized by height (60% of the frame), so it renders wider than the card.
    sizes: "(max-width: 720px) 120vw, 560px",
  },
  {
    chapter: "berkeley",
    frame: "tower",
    src: "/images/campus/campanile.webp",
    width: 523,
    height: 477,
    // Sized by height (96% of the frame).
    sizes: "(max-width: 720px) 95vw, 460px",
  },
  {
    chapter: "ucsc",
    frame: "photo",
    src: "/images/campus/quarry-amphitheater.webp",
    width: 1200,
    height: 800,
    sizes: "(max-width: 720px) 78vw, 380px",
  },
  {
    chapter: "ucdavis",
    frame: "photo",
    src: "/images/campus/arboretum.webp",
    width: 1280,
    height: 720,
    sizes: "(max-width: 720px) 78vw, 380px",
    apply: true,
    // The creek winding through the middle, wildflowers on both banks.
    position: "55% 50%",
  },
  {
    chapter: "sjsu",
    frame: "photo",
    src: "/images/campus/tower-hall.webp",
    width: 1600,
    height: 1200,
    sizes: "(max-width: 720px) 78vw, 380px",
    apply: true,
    // The whole tower and its red roof, centered.
    position: "33% 50%",
  },
];

export function CampusChapters({
  dict,
  joinHref,
  applyHref,
}: {
  dict: HomePageDict["chapters"];
  // Base join and apply URLs; the chapter is passed as ?chapter= to
  // preselect the form.
  joinHref: string;
  applyHref: string;
}) {
  return (
    <section className="pt0" id="chapters-home">
      <div className="wrap">
        <div className="center">
          <h2 className="h2">{dict.title}</h2>
          <p className="lede">{dict.body}</p>
        </div>
        <div className="campus-grid">
          {CAMPUSES.map((c, i) => {
            const item = dict.items[i];
            return (
              <Link
                key={c.chapter}
                className="campus"
                href={c.apply ? `${applyHref}?chapter=${c.chapter}` : `${joinHref}?chapter=${c.chapter}#apply`}
              >
                <div className={`campus-img ${c.frame}`}>
                  <Image
                    src={c.src}
                    alt={item.alt}
                    width={c.width}
                    height={c.height}
                    sizes={c.sizes}
                    style={c.position ? { objectPosition: c.position } : undefined}
                  />
                </div>
                <div className="campus-body">
                  <span className="tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <span className="campus-go">
                    {item.cta} <ArrowRightIcon />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
