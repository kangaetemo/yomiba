import { Shelf } from "./Shelf";
import { ShelfBook } from "./ShelfBook";
import Link from "next/link";
import { DealSummary } from "@/components/DealSummary";
import { Cover, formatTL } from "@/components/ui";
import { volumePath } from "@/lib/paths";
import { serverDate } from "@/lib/time";
import { volumeLabel } from "@/lib/volumeLabel";
import type { PriceDrop } from "@/types";

function timeAgo(iso: string): string {
  const hours = Math.max(0, Math.floor((Date.now() - serverDate(iso).getTime()) / 3_600_000));
  if (hours < 1) return "az önce";
  if (hours < 24) return `${hours} saat önce`;
  return `${Math.floor(hours / 24)} gün önce`;
}

export function HotDeals({ drops, windowDays }: { drops: PriceDrop[] | null; windowDays: number }) {
  if (drops === null) return null;
  const selected = drops.filter((d) => d.in_stock && d.significant);
  return (
    <Shelf id="indirimler" title="Fiyatı düşenler"
      note={`Son ${windowDays} günde en az %20 ucuzlayan ciltler.` + (selected.some((d) => d.reference_kind === "usual")
        ? " Yıldızlı fiyatlar son 30 günde sık gördüğümüz en düşük tutarı gösteriyor."
        : "")}
      action={{ href: "/indirimler", label: "Tüm indirimler" }}
      empty={!selected.length ? `Son ${windowDays} günde %20 indirim yakalayamadık. Daha küçük indirimlere de göz atabilirsin.` : undefined}>
      {selected.map((d) => (
        <ShelfBook key={d.volume_id} href={volumePath(d.series_slug, d.volume_number)}
          title={d.series_title} cover={d.image_url}
          detail={volumeLabel(d.volume_number) + " · " + d.store_name}
          extra={timeAgo(d.changed_at)} price={d.new_price}
          reference={d.old_price} usual={d.reference_kind === "usual"} />
      ))}
    </Shelf>
  );
}

export function DealGrid({ drops }: { drops: PriceDrop[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {drops.map((drop) => <li key={drop.volume_id} className="min-w-0"><DealCard drop={drop} /></li>)}
    </ul>
  );
}

function DealCard({ drop }: { drop: PriceDrop }) {
  return (
    <Link href={volumePath(drop.series_slug, drop.volume_number)}
      className="group flex h-full min-w-0 items-start gap-4 rounded-xl border border-line bg-surface p-4 shadow-card transition-colors hover:border-line-strong focus-visible:outline-2 focus-visible:outline-accent">
      <Cover url={drop.image_url} alt="" className="w-20 shrink-0" />
      <div className="min-w-0 flex-1 space-y-2">
        <h3 className="line-clamp-2 text-base font-semibold text-ink group-hover:text-accent">{drop.series_title}</h3>
        <p className="text-sm text-muted">{volumeLabel(drop.volume_number)}</p>
        <p className="tabular text-2xl font-semibold text-ink">{formatTL(drop.new_price)}</p>
        <DealSummary deal={drop} />
        <p className="text-xs text-muted">{drop.store_name} · {timeAgo(drop.changed_at)}</p>
      </div>
    </Link>
  );
}
