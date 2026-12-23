import Link from "next/link";
import { Cover, formatTL } from "@/components/ui";

type Props = {
  href: string;
  title: string;
  cover: string | null;
  detail: string;
  extra?: string | null;
  price: number | null;
  reference?: number | null;
  usual?: boolean;
  eager?: boolean;
};

export function ShelfBook({ href, title, cover, detail, extra, price, reference, usual, eager }: Props) {
  const discounted = price != null && reference != null && reference > price;
  return (
    <li className="min-w-0 snap-start">
      <Link href={href} className="group flex h-full flex-col">
        {cover ? (
          <Cover url={cover} alt="" className="w-full" eager={eager} />
        ) : (
          <div aria-hidden className="cover-art screentone relative flex aspect-[2/3] flex-col justify-between rounded-[5px] border border-line-strong bg-surface-2 p-4">
            <span className="self-start font-display text-lg text-accent">読</span>
            <span className="line-clamp-4 font-display text-xl leading-tight font-semibold text-ink sm:text-2xl">{title}</span>
            <span className="truncate text-xs text-muted">{extra || detail}</span>
          </div>
        )}
        <h3 className="mt-3 line-clamp-2 text-base font-semibold leading-tight text-ink group-hover:text-accent sm:text-lg">{title}</h3>
        <p className="mt-1 truncate text-sm text-muted">{detail}</p>
        <p className="mb-2 truncate text-xs text-muted">{extra}</p>
        <div className="tabular mt-auto flex flex-wrap items-baseline gap-x-2 border-t border-line pt-2">
          {price == null ? (
            <span className="text-sm text-muted">Şu an stokta yok</span>
          ) : discounted ? (
            <>
              <strong className="text-base text-accent">{formatTL(price)}</strong>
              <s className="text-sm text-muted" title={usual ? "Son 30 günün tipik en düşük fiyatı" : "Önceki en düşük fiyat"}>
                <span className="sr-only">{usual ? "Son 30 günün tipik en düşük fiyatı" : "Önceki en düşük fiyat"} </span>
                {formatTL(reference)}
              </s>
              {usual && <span aria-hidden className="-ml-1 text-sm text-muted">*</span>}
            </>
          ) : (
            <>
              <span className="text-xs text-muted">En düşük</span>
              <strong className="text-base text-ink">{formatTL(price)}</strong>
            </>
          )}
        </div>
      </Link>
    </li>
  );
}
