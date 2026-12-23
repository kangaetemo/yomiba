import { Shelf } from "./Shelf";
import { ShelfBook } from "./ShelfBook";
import Link from "next/link";
import { Badge, Cover, formatTL, volumeTitle } from "@/components/ui";
import { volumePath } from "@/lib/paths";
import { serverDate } from "@/lib/time";
import type { Restock } from "@/types";

function timeAgo(iso: string): string {
  const hours = Math.max(0, Math.floor((Date.now() - serverDate(iso).getTime()) / 3_600_000));
  if (hours < 1) return "az önce";
  if (hours < 24) return `${hours} saat önce`;
  return `${Math.floor(hours / 24)} gün önce`;
}

/** "3 hafta aradan sonra": how long no store had it. */
export function restockGap(outDays: number | null | undefined): string {
  if (outDays === null || outDays === undefined) return "Uzun aradan sonra";
  if (outDays < 14) return `${outDays} gün aradan sonra`;
  if (outDays < 60) return `${Math.floor(outDays / 7)} hafta aradan sonra`;
  return `${Math.floor(outDays / 30)} ay aradan sonra`;
}

export function RestockShelf({ items, windowDays, minGapDays }: {
  items: Restock[] | null; windowDays: number; minGapDays: number;
}) {
  if (items === null) return null;
  return (
    <Shelf id="tekrar-stokta" title="Yeniden stokta"
      note={minGapDays === 7 && windowDays === 7
        ? "Bir süredir bulamadığın cilt burada olabilir."
        : `En az ${minGapDays} gün aradan sonra son ${windowDays} günde raflara dönenler.`}
      action={{ href: "/tekrar-stokta", label: "Tümünü gör" }}
      empty={!items.length ? "Henüz geri dönen bir cilt yok. Aradığın cilde stok alarmı kurarsan gelince sana haber veririz." : undefined}>
      {items.map((v) => (
        <ShelfBook key={v.volume_id} href={volumePath(v.series_slug, v.volume_number)}
          title={v.series_title} cover={v.cover_url} price={v.price}
          detail={volumeTitle(v.volume_number, v.covers_from, v.covers_to) + " · " + (v.in_stock_count > 1 ? v.in_stock_count + " kitapçıda" : v.store_name || v.publisher)}
          extra={v.out_days == null ? timeAgo(v.restocked_at) : v.out_days + " gün sonra döndü"} />
      ))}
    </Shelf>
  );
}

export function RestockGrid({ items }: { items: Restock[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => <li key={item.volume_id} className="min-w-0"><RestockCard item={item} /></li>)}
    </ul>
  );
}

function RestockCard({ item }: { item: Restock }) {
  const stores = item.in_stock_count > 1 ? `${item.in_stock_count} mağazada` : item.store_name;
  return (
    <Link href={volumePath(item.series_slug, item.volume_number)}
      className="group flex h-full min-w-0 items-start gap-4 rounded-xl border border-line bg-surface p-4 shadow-card transition-colors hover:border-line-strong focus-visible:outline-2 focus-visible:outline-accent">
      <Cover url={item.cover_url} alt="" className="w-20 shrink-0" />
      <div className="min-w-0 flex-1 space-y-2">
        <h3 className="line-clamp-2 text-base font-semibold text-ink group-hover:text-accent">{item.series_title}</h3>
        <p className="text-sm text-muted">{volumeTitle(item.volume_number, item.covers_from, item.covers_to)}</p>
        <Badge tone="stock" dot>{restockGap(item.out_days)}</Badge>
        <p className="tabular text-2xl font-semibold text-ink">{formatTL(item.price)}</p>
        <p className="text-xs text-muted">{stores ? `${stores} · ` : ""}{timeAgo(item.restocked_at)}</p>
      </div>
    </Link>
  );
}
