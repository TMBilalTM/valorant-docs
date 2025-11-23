
import { getPlayerCards } from "@/lib/api";
import { RetroGrid } from "@/components/ui/retro-grid";
import { Spotlight } from "@/components/ui/spotlight";
import { PlayerCardHero } from "@/components/player-cards/player-card-hero";
import { PlayerCardStats } from "@/components/player-cards/player-card-stats";
import { PlayerCardGallery } from "@/components/player-cards/player-card-gallery";

export default async function PlayerCardsPage({
  searchParams,
}: {
  searchParams: { lang?: string };
}) {
  const langParam = searchParams.lang === "en" ? "en" : "tr";
  const apiLang = langParam === "en" ? "en-US" : "tr-TR";
  const playerCards = await getPlayerCards(apiLang);

  const copy = {
    tr: {
      hero: {
        tag: "OYUNCU KİMLİĞİ",
        title: "Her maç için sinematik kart vizyonu",
        subtitle: "Valorant tarihindeki tüm kart koleksiyonunu yüksek çözünürlüklü kartvizitler, animasyonlu vitrinler ve temaya göre filtreler ile keşfet.",
        meta: "PROTOKOL ARŞİVİ",
        action: "360° VİTRİN",
      },
      stats: {
        totalLabel: "Toplam Kart",
        totalHint: "Tüm bölgeler ve etkinlikler",
        themeLabel: "Benzersiz Tema",
        themeHint: "Riot etkinlik serileri",
        cinematicLabel: "Sinematik Kart",
        cinematicHint: "Geniş format sanat",
      },
      gallery: {
        searchPlaceholder: "Kart veya etkinlik ara",
        filters: [
          { id: "all" as const, label: "Tümü", description: "Tüm kart koleksiyonunu eksiksiz listele." },
          { id: "cinematic" as const, label: "Sinematik", description: "Geniş (wide) sanat dosyası bulunan kartlar." },
          { id: "portrait" as const, label: "Portre", description: "Yalnızca dikey illüstrasyona sahip kartlar." },
          { id: "minimal" as const, label: "Minimal", description: "Kompakt küçük sanatla gelen kartlar." },
        ],
        empty: "Filtreye uyan kart bulunamadı.",
        previewTitle: "CANLI ÖNİZLEME",
        previewSubtitle: "Seçtiğin kartı büyük boyutta incele.",
        cinematicTag: "TEMA",
        baseTag: "KART",
      },
    },
    en: {
      hero: {
        tag: "PLAYER IDENTITY",
        title: "A cinematic vault for every card",
        subtitle: "Explore every player card ever released with ultra-crisp artwork, curated themes, and instant filtering.",
        meta: "PROTOCOL ARCHIVE",
        action: "360° SHOWCASE",
      },
      stats: {
        totalLabel: "Total Cards",
        totalHint: "All regions & events",
        themeLabel: "Unique Themes",
        themeHint: "Event & act collections",
        cinematicLabel: "Cinematic Wide",
        cinematicHint: "Cards with wide art",
      },
      gallery: {
        searchPlaceholder: "Search by card or event",
        filters: [
          { id: "all" as const, label: "All", description: "Render the entire card vault." },
          { id: "cinematic" as const, label: "Cinematic", description: "Cards that expose wide-format artwork." },
          { id: "portrait" as const, label: "Portrait", description: "High-detail vertical illustrations." },
          { id: "minimal" as const, label: "Minimal", description: "Compact cards with small art only." },
        ],
        empty: "No cards match the current filter.",
        previewTitle: "LIVE PREVIEW",
        previewSubtitle: "Inspect the selected card in full detail.",
        cinematicTag: "THEME",
        baseTag: "CARD",
      },
    },
  } as const;

  const stats = {
    total: playerCards.length,
    themes: new Set(playerCards.map((card) => card.themeUuid).filter(Boolean)).size,
    cinematic: playerCards.filter((card) => Boolean(card.wideArt)).length,
  };

  const localizedCopy = copy[langParam];

  return (
    <div className="relative min-h-screen overflow-hidden bg-black py-24 px-4 text-white">
      <RetroGrid opacity="0.05" />
      <Spotlight className="top-0 left-10" size={480} intensity={0.4} color="147, 51, 234" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16">
        <PlayerCardHero cards={playerCards} copy={localizedCopy.hero} />

        <PlayerCardStats
          stats={[
            { label: localizedCopy.stats.totalLabel, value: stats.total.toString(), hint: localizedCopy.stats.totalHint },
            { label: localizedCopy.stats.themeLabel, value: stats.themes.toString(), hint: localizedCopy.stats.themeHint },
            {
              label: localizedCopy.stats.cinematicLabel,
              value: `${stats.cinematic}`,
              hint: localizedCopy.stats.cinematicHint,
            },
          ]}
        />

        <PlayerCardGallery cards={playerCards} copy={localizedCopy.gallery} />
      </div>
    </div>
  );
}
