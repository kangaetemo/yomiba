import { volumePath } from "@/lib/paths";
import { formatDate, volumeTitle } from "@/components/ui";
import { Shelf } from "./Shelf";
import { ShelfBook } from "./ShelfBook";
import type { NewVolume } from "@/types";

export function NewVolumes({ volumes }: { volumes: NewVolume[] }) {
  if (!volumes.length) return null;
  return (
    <Shelf id="yeni" title="Yeni çıkan ciltler"
      action={{ href: `/takvim?ay=${volumes[0].release_date.slice(0, 7)}`, label: "Yayın takvimi" }}>
      {volumes.map((v) => (
        <ShelfBook key={v.id} href={volumePath(v.series_slug, v.number)}
          title={v.series_title} cover={v.cover_url} price={v.lowest_price}
          detail={volumeTitle(v.number, v.covers_from, v.covers_to) + " · " + v.publisher}
          extra={formatDate(v.release_date, true)} />
      ))}
    </Shelf>
  );
}
