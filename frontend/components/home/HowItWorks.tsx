import Link from "next/link";

export function HowItWorks({ signedIn }: { signedIn: boolean }) {
  return (
    <section aria-labelledby="nasil-title">
      <div className="rule" aria-hidden />
      <h2 id="nasil-title" className="mt-4 font-semibold text-ink text-[clamp(1.25rem,5.7vw,1.875rem)]">
        Yomiba nasıl çalışıyor?
      </h2>
      <div className="mt-5 grid gap-6 text-[0.96rem] leading-relaxed text-ink-2 sm:grid-cols-3 sm:gap-10">
        <div>
          <h3 className="mb-1 font-semibold text-lg text-ink">“Şu cilt bende var mıydı?”</h3>
          <p>Elindeki ciltleri “Bende var” diye işaretle. Kitapçıda bir an tereddüt edersen telefonundan koleksiyonuna bakabilirsin.</p>
        </div>
        <div>
          <h3 className="mb-1 font-semibold text-lg text-ink">“7. cildi nerede bulurum?”</h3>
          <p>Seriyi ara, 7. cildi aç. Hangi kitapçıda kaldığını ve kaç liraya satıldığını hemen görürsün.</p>
        </div>
        <div>
          <h3 className="mb-1 font-semibold text-lg text-ink">“150 liraya düşse alırım.”</h3>
          <p>Fiyat alarmını 150 TL’ye kur. O fiyata ya da daha ucuza bulduğumuzda sana e-posta göndeririz.</p>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-6 text-sm font-semibold">
        <Link href={signedIn ? "/collection" : "/register"} className="inline-flex min-h-11 items-center rounded-lg bg-ink px-4 text-paper hover:bg-accent">
          {signedIn ? "Koleksiyonum" : "Ücretsiz üye ol"}
        </Link>
        {!signedIn && <Link href="/login" className="inline-flex min-h-11 items-center hover:text-accent">Giriş yap</Link>}
      </div>
    </section>
  );
}
