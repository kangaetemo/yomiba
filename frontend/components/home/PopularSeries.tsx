import { Shelf } from "./Shelf";
import { ShelfBook } from "./ShelfBook";
import Link from "next/link";
import { pickRandom } from "@/lib/random";
import { seriesHref } from "@/lib/seriesIndex";
import { Cover, formatTL } from "@/components/ui";
import type { PopularSeries as Series } from "@/types";

function seriesCard(s: Series, eager = false) {
  return (
    <ShelfBook key={s.id} href={seriesHref(s)} title={s.title} cover={s.cover_url}
      price={s.lowest_price} detail={s.volume_count + " cilt · " + s.publisher}
      extra={s.author} eager={eager} />
  );
}

export function PopularSeries({ series }: { series: Series[] }) {
  if (!series.length) return null;
  return (
    <Shelf id="populer" title="Popüler seriler" action={{ href: "/seriler", label: "Tüm seriler" }}>
      {series.map((s, i) => seriesCard(s, i < 2))}
    </Shelf>
  );
}

export function OneShots({ series }: { series: Series[] }) {
  const buyable = series.filter((s) => s.in_stock_offers > 0 && s.lowest_price !== null);
  if (!buyable.length) return null;
  return (
    <Shelf id="one-shot" title="Tek ciltlik hikâyeler" note="Devam cildini beklemek istemeyenlere."
      action={{ href: "/one-shot", label: "Tümünü gör" }}>
      {pickRandom(buyable, 8).map((s) => seriesCard(s))}
    </Shelf>
  );
}

/** `eagerFirst`: covers in the first row load at once (top of a page).
 * `itemHeading`: h2 when the grid sits right under the page's h1. */
export function SeriesGrid({
  series,
  eagerFirst = 0,
  itemHeading: ItemHeading = "h3",
}: {
  series: Series[];
  eagerFirst?: number;
  itemHeading?: "h2" | "h3";
}) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
      {series.map((s, i) => (
        <li key={s.id}>
          <Link href={seriesHref(s)} className="group block space-y-3">
            <div className="overflow-hidden rounded-[5px]">
              <Cover
                url={s.cover_url}
                alt={`${s.title} kapağı`}
                eager={i < eagerFirst}
                className="w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="space-y-1">
              <ItemHeading className="line-clamp-2 text-[1.05rem] leading-snug font-semibold text-ink group-hover:text-accent">
                {s.title}
              </ItemHeading>
              <p className="truncate text-sm text-muted">
                {s.publisher}
                {s.author && <span className="text-faint"> · {s.author}</span>}
              </p>
              <div className="flex items-baseline justify-between gap-2 border-t border-line pt-2 text-sm">
                <span className="text-faint">{s.volume_count} cilt</span>
                {s.lowest_price !== null ? (
                  <span className="tabular font-semibold text-ink">
                    {formatTL(s.lowest_price)}
                    <span className="font-normal text-muted">&apos;den</span>
                  </span>
                ) : (
                  <span className="text-faint">Stokta yok</span>
                )}
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
