import { seriesHref } from "@/lib/seriesIndex";
import { formatDate } from "@/components/ui";
import { Shelf } from "./Shelf";
import { ShelfBook } from "./ShelfBook";
import type { PopularSeries as Series } from "@/types";

export function NewSeries({ series }: { series: Series[] }) {
  const dated = series.filter((s) => s.release_date);
  if (!dated.length) return null;
  return (
    <Shelf id="yeni-seriler" title="Yeni seriler"
      action={{ href: "/seriler", label: "Tüm seriler" }}>
      {dated.map((s) => (
        <ShelfBook key={s.id} href={seriesHref(s)}
          title={s.title} cover={s.cover_url} price={s.lowest_price}
          detail={s.volume_count + " cilt · " + s.publisher}
          extra={"İlk cilt · " + formatDate(s.release_date, true)} />
      ))}
    </Shelf>
  );
}
