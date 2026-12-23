/**
 * HomeHero: headline, the search (the page's main job), CTAs and a real
 * "shelf" of catalog covers with their actual lowest prices on the right.
 * Nothing on this shelf is illustrative: covers and prices come from /home.
 */

import Link from "next/link";
import { cookies } from "next/headers";
import { SearchSection } from "@/components/SearchSection";
import { HeroShelf } from "@/components/home/HeroShelf";
import { HERO_HISTORY_COOKIE, parseHeroHistory, pickHeroSeries } from "@/lib/heroSelection";
import type { HomeFeed } from "@/types";


export async function HomeHero({ feed, signedIn }: { feed: HomeFeed | null; signedIn: boolean }) {
  const recent = parseHeroHistory((await cookies()).get(HERO_HISTORY_COOKIE)?.value);
  const shelf = pickHeroSeries(
    feed?.hero_series ?? feed?.popular_series ?? [],
    recent,
  );
  const lead = shelf[0];

  return (
    <section id="ara" aria-labelledby="hero-title" className="-mt-3 mb-5 scroll-mt-28 sm:mb-7">
      <div className={lead ? "grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_14rem] lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14" : ""}>
        <div className="min-w-0">
          <h1
            id="hero-title"
            className="mb-3 text-[clamp(1.25rem,6.2vw,2rem)] leading-tight font-semibold text-ink lg:text-[2.15rem]"
          >
            Hangi mangayı{" "}
            <em className="font-sans font-bold tracking-tight text-accent not-italic">
              arıyorsun?
            </em>
          </h1>

          <SearchSection syncUrl />

          <div className="mt-2 flex flex-wrap items-center gap-x-4 text-sm sm:mt-3 sm:gap-x-6">
            <Link
              href="#indirimler"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink transition-colors hover:text-accent"
            >
              <span aria-hidden className="size-2 rounded-full bg-accent" />
              Neler ucuzladı?
            </Link>
            <Link
              href={signedIn ? "/collection" : "/register"}
              className="inline-flex min-h-11 items-center font-semibold text-ink-2 underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {signedIn ? "Koleksiyonum" : "Koleksiyon oluştur"}
            </Link>
          </div>
        </div>

        {lead && <HeroShelf key={shelf.map((s) => s.id).join("-")} series={shelf} />}
      </div>
    </section>
  );
}

