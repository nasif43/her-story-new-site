import React, { useState, useEffect } from "react";
import {
  BookOpen,
  ExternalLink,
  Users,
  Camera,
  MessageCircle,
  X,
} from "lucide-react";
import { SisterSubPage } from "./SisterLibraryHub";

interface SisterLibraryReadingCommunityProps {
  onBack: () => void;
  onNavigate: (page: SisterSubPage) => void;
}

interface ReadingListEntry {
  author: string;
  title: string;
}

const READING_LIST_2027: ReadingListEntry[] = [
  {
    author: "Naomi Klein & Astra Taylor",
    title: "End Times Fascism: And the Fight for the Living World",
  },
  {
    author: "Naomi Watts",
    title: "Dare I Say It: Everything I Wish I'd Known About Menopause",
  },
  {
    author: "Aminder Dhaliwal",
    title: "A Witch's Guide to Burning",
  },
  {
    author: "Aminder Dhaliwal",
    title: "Cyclopedia Exotica",
  },
  {
    author: "Karrie Fransman & Jonathan Plackett",
    title: "Gender Swapped Greek Myths",
  },
  {
    author: "Meena Kandasamy",
    title: "Fieldwork as a Sex Object",
  },
  {
    author: "Elinor Cleghorn",
    title: "Unwell Women: Misdiagnosis and Myth in a Man-Made World",
  },
  {
    author: "Claire L. Evans",
    title: "Broad Band: The Untold Story of the Women Who Made the Internet",
  },
  {
    author: "Bell Hooks",
    title: "The Will to Change: Men, Masculinity, and Love",
  },
  {
    author: "Moniza Hossain",
    title: "Bad Things Happened Here",
  },
  {
    author: "Sonya Jensen",
    title: "Heal Your Hormones, Reclaim Yourself",
  },
  {
    author: "Anne Carson",
    title: "If Not, Winter: Fragments of Sappho",
  },
  {
    author: "Anne Carson",
    title: "The Beauty of the Husband: A Fictional Essay in 29 Tangos",
  },
  {
    author: "Rumana Yasmin",
    title: "Stories From Bengal",
  },
  {
    author: "Janelle Shane",
    title:
      "You Look Like a Thing and I Love You: How Artificial Intelligence Works and Why It's Making the World a Weirder Place",
  },
  {
    author: "Anne Carson",
    title: "Autobiography of Red",
  },
  {
    author: "Tahmima Anam",
    title: "Uprising",
  },
  {
    author: "P. Paramita (Padya Paramita)",
    title: "Appetite",
  },
  {
    author: "Yashodhara Dalmia",
    title: "Amrita Sher-Gil: A Life",
  },
  {
    author: "Nirmala Gowda Nayak",
    title: "Menstruation, Moon, Men and More",
  },
  {
    author: "Dr Emma Ross, Baz Moffat, Dr. Bella Smith",
    title: "The Female Body Bible",
  },
  {
    author: "Emily Baker White",
    title: "Every Screen on the Planet",
  },
  {
    author: "Seema Anand",
    title: "Speak Easy",
  },
  {
    author: "Niaz Zaman",
    title: "A Different Sita",
  },
  {
    author: "Niaz Zaman",
    title: "Stories my Grandma Told Me",
  },
];

export const SisterLibraryReadingCommunity: React.FC<SisterLibraryReadingCommunityProps> = ({
  onBack,
  onNavigate,
}) => {
  const [posterExpanded, setPosterExpanded] = useState(false);

  useEffect(() => {
    if (!posterExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPosterExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [posterExpanded]);

  return (
    <div className="w-full text-on-surface font-body-md animate-in fade-in duration-300 bg-[#fdf9ef]">
      {/* Enlarged 2027 Reading List Poster Modal */}
      {posterExpanded && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-6"
          onClick={() => setPosterExpanded(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged 2027 Reading List poster"
        >
          <button
            type="button"
            onClick={() => setPosterExpanded(false)}
            aria-label="Close enlarged poster"
            className="absolute top-5 right-5 text-white p-2.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src="/images/pink-shelf/reading-list-2027.jpg"
            alt="Sister Library Pink Shelf @ Goethe-Institut 2027 Reading List"
            className="max-w-full max-h-[90vh] object-contain rounded-xs shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <main className="w-full max-w-max-content-width mx-auto px-4 md:px-gutter-desktop">
        {/* ─────────────────────────────────────────────────────────────
            1. HERO & MANIFESTO HEADER (EXACT STITCH SPEC)
            ───────────────────────────────────────────────────────────── */}
        <section className="pt-space-3xl pb-space-2xl w-full" id="overview">
          <div className="flex flex-col gap-space-md w-full max-w-4xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-space-xs">
              <span className="w-3 h-3 bg-[#ff1493] inline-block shadow-[1px_1px_0px_#1d2a44]" />
              <span className="font-label-stamp text-label-stamp uppercase tracking-widest text-[#1d2a44] font-bold">
                Decentralized Library Network
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display-hero text-3xl sm:text-5xl lg:text-6xl text-[#1d2a44] tracking-tight font-medium leading-[1.08] w-full">
              The Pink Shelves:{" "}
              <span className="italic font-normal text-[#ff1493]">Radical Reading</span>{" "}
              for academic institutions, cultural organisations or personal libraries
            </h1>

            {/* Subheading */}
            <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl pt-space-xs leading-relaxed">
              Sister Library’s Pink Shelves curate women’s and non-binary voices to amplify and boost visibility. If you have a space you want to paint pink, we are here to support you in the radicalisation.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-space-md pt-space-md">
              <a
                href="#host-shelf"
                className="inline-flex items-center gap-space-xs bg-[#ff1493] text-white font-label-stamp text-xs uppercase px-space-lg py-space-sm shadow-[3px_3px_0px_#1d2a44] hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all cursor-pointer font-bold"
              >
                <BookOpen className="w-4 h-4" />
                <span>Host a Pink Shelf</span>
              </a>

              <a
                href="#whatsapp-circle"
                className="inline-flex items-center gap-space-xs bg-[#1d2a44] text-[#fdf9ef] font-label-stamp text-xs uppercase px-space-lg py-space-sm shadow-[3px_3px_0px_#ff1493] hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all cursor-pointer font-bold"
              >
                <Users className="w-4 h-4" />
                <span>Join WHATSAPP Reading Community</span>
              </a>

              <a
                href="#reading-list-2027"
                className="inline-flex items-center gap-space-xs bg-white text-[#1d2a44] border border-[#1d2a44]/30 font-label-stamp text-xs uppercase px-space-md py-space-sm shadow-[2px_2px_0px_#1d2a44] hover:bg-[#f1eee4] transition-all cursor-pointer"
              >
                <span>2027 Reading List ↓</span>
              </a>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            2. CURATORIAL VISUAL SHOWCASE PLATE (EXACT STITCH SPEC)
            ───────────────────────────────────────────────────────────── */}
        <section className="py-space-md w-full">
          <div className="bg-[#f7f3e9] p-space-md sm:p-space-lg shadow-[6px_6px_0px_#1d2a44] border border-[#1d2a44]/20">
            {/* Archival Plate Header Stamp */}
            <div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-sm mb-space-sm bg-white p-space-sm shadow-[2px_2px_0px_#1d2a44] border border-[#1d2a44]/20">
              <div className="flex items-center gap-space-sm font-label-stamp text-xs">
                <span className="px-2 py-0.5 bg-[#ff1493] text-white font-bold">PLATE REF // PS-2026-DHAKA</span>
                <span className="text-[#1d2a44] font-bold">PHYSICAL INSTANCE: SISTER LIBRARY ARCHIVE</span>
              </div>
              <div className="flex items-center gap-space-md font-label-code text-xs text-on-surface-variant">
                <span>FINISH: HOT PINK ACRYLIC ON SOLID TEAK</span>
                <span className="hidden md:inline">•</span>
                <span className="text-[#ff1493] font-bold">HAND-NUMBERED SHELF ID: 014</span>
              </div>
            </div>

            {/* Main Showcase Photograph */}
            <div className="relative w-full overflow-hidden bg-[#1d2a44] shadow-[inset_0_0_20px_rgba(0,0,0,0.2)] border border-[#1d2a44]">
              <img
                src="/images/pink-shelf/pink-shelf-hero.jpg"
                alt="Sister Library Pink Shelf loaded with colorful feminist literature, handmade zines, posters, and reading room armchairs"
                className="w-full h-auto max-h-[640px] object-cover filter saturate-110"
              />
              {/* Live Stamped Tag Overlay */}
              <div className="absolute bottom-4 left-4 bg-white/95 p-space-sm shadow-[3px_3px_0px_#ff1493] backdrop-blur-sm max-w-sm hidden sm:flex flex-col gap-1 border border-[#1d2a44]/20">
                <span className="font-label-stamp text-xs text-[#ff1493] uppercase font-bold">
                  Reading list 2026
                </span>
                <p className="font-body-sm text-xs text-[#1d2a44] leading-snug">
                  Sister Library Reading List composed in partnership with our beloved Bookworm
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            3. HOW TO HOST A PINK SHELF & JOIN THE CIRCLES (3-STEP MANIFESTO)
            ───────────────────────────────────────────────────────────── */}
        <section className="py-space-2xl w-full" id="host-shelf">
          <div className="flex flex-col gap-space-xs mb-space-xl">
            <div className="flex items-center gap-space-xs">
              <span className="w-3 h-3 bg-[#ff1493] inline-block shadow-[1px_1px_0px_#1d2a44]" />
              <span className="font-label-stamp text-label-stamp uppercase tracking-widest text-[#1d2a44] font-bold">
                COMMUNITY BLUEPRINT // AUTONOMOUS HUBS
              </span>
            </div>
            <h2 className="font-headline-lg text-2xl sm:text-4xl text-[#1d2a44] tracking-tight font-medium">
              How to Host a Pink Shelf &amp; Join the Circles
            </h2>
            <p className="font-body-md text-sm sm:text-base text-on-surface-variant max-w-3xl pt-space-3xs leading-relaxed">
              Bringing feminist literature into your community is a straightforward, collaborative process. Through an easy application, Sister Library equips each host with an autonomous starter kit, including curated feminist texts and full documentation to support independent stewardship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md w-full">
            {/* Step 01 */}
            <div className="bg-[#ece8de] p-space-lg shadow-[4px_4px_0px_#1d2a44] border border-[#1d2a44]/20 flex flex-col justify-between gap-space-md">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between border-b border-[#1d2a44]/15 pb-space-xs">
                  <span className="font-label-stamp text-xs uppercase text-[#ff1493] font-bold">
                    STEP 01 // SHELVING
                  </span>
                  <BookOpen className="w-5 h-5 text-[#1d2a44]" />
                </div>
                <h3 className="font-headline-md text-xl text-[#1d2a44] font-bold">
                  Host a Pink Shelf
                </h3>
                <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                  Setting up a Pink Shelf is an easy, grassroots process. Collectives, cafes, studios, or individuals apply, and upon confirmation Sister Library sends an autonomous starter kit containing feminist literature, zines, an accession stamp, and circulation materials to kickstart your local space.
                </p>
              </div>
              <div className="pt-space-xs">
                <a
                  href="https://forms.gle/S9UpUo4aFwYFxmkJ6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-space-xs w-full bg-[#ff1493] text-white font-label-stamp text-xs uppercase px-space-md py-space-sm shadow-[3px_3px_0px_#1d2a44] hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all font-bold cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Pink Shelf Application Form</span>
                </a>
              </div>
            </div>

            {/* Step 02 */}
            <div className="bg-[#ece8de] p-space-lg shadow-[4px_4px_0px_#1d2a44] border border-[#1d2a44]/20 flex flex-col justify-between gap-space-md" id="whatsapp-circle">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between border-b border-[#1d2a44]/15 pb-space-xs">
                  <span className="font-label-stamp text-xs uppercase text-[#ff1493] font-bold">
                    STEP 02 // CIRCLES
                  </span>
                  <MessageCircle className="w-5 h-5 text-[#1d2a44]" />
                </div>
                <h3 className="font-headline-md text-xl text-[#1d2a44] font-bold">
                  WhatsApp Reading Community
                </h3>
                <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                  A dedicated community circle where members share readings, reflections, meeting reminders, reading circle coordinates, and spontaneous feminist book recommendations.
                </p>
              </div>
              <div className="flex flex-col items-center gap-space-xs pt-space-xs">
                <div className="p-space-xs bg-white border border-[#1d2a44]/15 shadow-[2px_2px_0px_#1d2a44] max-w-[180px] w-full flex flex-col items-center">
                  <img
                    src="/images/pink-shelf/whatsapp-qr.png"
                    alt="WhatsApp Reading Community QR Code"
                    className="w-full h-auto object-contain"
                  />
                  <span className="font-label-stamp text-[10px] uppercase text-[#1d2a44] pt-space-3xs text-center font-bold">
                    Scan to Join WhatsApp Circle
                  </span>
                </div>
              </div>
            </div>

            {/* Step 03 */}
            <div className="bg-[#ece8de] p-space-lg shadow-[4px_4px_0px_#1d2a44] border border-[#1d2a44]/20 flex flex-col justify-between gap-space-md">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between border-b border-[#1d2a44]/15 pb-space-xs">
                  <span className="font-label-stamp text-xs uppercase text-[#ff1493] font-bold">
                    STEP 03 // DISPATCHES
                  </span>
                  <Users className="w-5 h-5 text-[#1d2a44]" />
                </div>
                <h3 className="font-headline-md text-xl text-[#1d2a44] font-bold">
                  Facebook Community
                </h3>
                <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                  A central space for reading lists, creative opportunities, open calls, and live Sister Library updates and gatherings across regional nodes and participating library circles.
                </p>
              </div>
              <div className="pt-space-xs">
                <a
                  href="https://www.facebook.com/groups/944131136078290"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-space-xs w-full bg-[#1d2a44] text-[#fdf9ef] font-label-stamp text-xs uppercase px-space-md py-space-sm shadow-[3px_3px_0px_#ff1493] hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all font-bold cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Join Facebook Group</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            3.5. 2027 READING LIST (2-COLUMN POSTER + NUMBERED LIST)
            ───────────────────────────────────────────────────────────── */}
        <section className="py-space-2xl w-full border-t border-[#1d2a44]/15" id="reading-list-2027">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Poster Image */}
            <div className="lg:col-span-5 lg:sticky lg:top-36">
              <button
                type="button"
                onClick={() => setPosterExpanded(true)}
                className="block w-full bg-[#f7f3e9] p-3 border border-[#1d2a44]/20 shadow-[5px_5px_0px_#1d2a44] cursor-zoom-in transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff1493]"
                aria-label="Enlarge 2027 Reading List poster"
              >
                <img
                  src="/images/pink-shelf/reading-list-2027.jpg"
                  alt="Sister Library Pink Shelf @ Goethe-Institut 2027 Reading List"
                  className="w-full h-auto object-contain block"
                />
              </button>
            </div>

            {/* Right Column: Numbered Reading List */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <h2 className="font-headline-lg text-2xl sm:text-4xl text-[#1d2a44] tracking-tight font-medium">
                  2027 Reading List
                </h2>
              </div>

              <ol className="divide-y divide-[#1d2a44]/12 border-t border-b border-[#1d2a44]/15">
                {READING_LIST_2027.map((entry, idx) => (
                  <li
                    key={`${idx + 1}-${entry.title}`}
                    className="py-3 flex items-baseline gap-4"
                  >
                    <span className="font-label-code text-xs font-bold text-[#ff1493] tabular-nums w-6 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 leading-snug">
                      <span className="font-body-md text-sm sm:text-base font-medium text-[#1d2a44]">
                        {entry.author}
                      </span>
                      <span className="text-[#1d2a44]/40 mx-1.5">—</span>
                      <span className="font-serif-editorial text-sm sm:text-base italic text-[#1d2a44]/90">
                        {entry.title}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            4. COMMUNITY ARCHIVE // UNIVERSITY CHAPTER (IUB PINK SHELF)
            ───────────────────────────────────────────────────────────── */}
        <section className="py-space-2xl w-full">
          <div className="flex flex-col gap-space-xs mb-space-xl">
            <div className="flex items-center gap-space-xs">
              <span className="w-3 h-3 bg-[#ff1493] inline-block shadow-[1px_1px_0px_#1d2a44]" />
              <span className="font-label-stamp text-label-stamp uppercase tracking-widest text-[#1d2a44] font-bold">
                COMMUNITY ARCHIVE // UNIVERSITY CHAPTER
              </span>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
              <div className="max-w-3xl">
                <h2 className="font-headline-lg text-2xl sm:text-4xl text-[#1d2a44] tracking-tight font-medium">
                  Independent University Bangladesh (IUB) Pink Shelf
                </h2>
                <p className="font-body-md text-sm sm:text-base text-on-surface-variant pt-space-xs leading-relaxed">
                  Visible, radical and caring. The IUB Pink Shelf in the IUB Library is curated by Sister Library and cared for by the IUB librarians with the guidance of Associate Prof. Marufa Akter at the Dept. of Global Studies and Governance.
                </p>
              </div>
              <div className="shrink-0 flex items-center gap-space-2xs bg-[#ece8de] px-space-sm py-space-xs border border-[#1d2a44]/20 font-label-code text-xs text-[#1d2a44]">
                <Camera className="w-4 h-4 text-[#ff1493]" />
                <span className="font-bold">6 ARCHIVAL PLATES</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-space-xl w-full">
            {/* Plate 1: Hero Wide */}
            <div className="flex flex-col gap-space-xs">
              <div className="relative overflow-hidden bg-[#1d2a44] shadow-[4px_4px_0px_#1d2a44] border border-[#1d2a44]">
                <img
                  src="/images/pink-shelf/iub-inauguration.jpg"
                  alt="IUB Campus Group Inauguration with IUB, Goethe Institut and HerStory Foundation representatives"
                  className="w-full h-auto object-cover max-h-[520px] filter saturate-110"
                />
              </div>
              <p className="font-label-code text-xs text-on-surface-variant pt-space-3xs font-medium">
                IUB Campus Group Inauguration with IUB, Goethe Institut and HerStory Foundation representatives.
              </p>
            </div>

            {/* Plates 2 & 3: 2-column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-space-md">
              <div className="md:col-span-7 flex flex-col gap-space-xs">
                <div className="relative overflow-hidden bg-[#1d2a44] shadow-[4px_4px_0px_#1d2a44] border border-[#1d2a44]">
                  <img
                    src="/images/pink-shelf/dr-marufa.jpg"
                    alt="Dr. Marufa delivering remarks"
                    className="w-full h-64 sm:h-[360px] aspect-[4/3] sm:aspect-auto object-cover filter saturate-110"
                  />
                </div>
                <p className="font-label-code text-xs text-on-surface-variant pt-space-3xs font-medium">
                  Dr. Marufa delivers remarks at the Sister Library Pink Shelf launch
                </p>
              </div>

              <div className="md:col-span-5 flex flex-col gap-space-xs">
                <div className="relative overflow-hidden bg-[#1d2a44] shadow-[4px_4px_0px_#1d2a44] border border-[#1d2a44]">
                  <img
                    src="/images/pink-shelf/niaz-zareen.jpg"
                    alt="Prof. Niaz Zaman and Zareen Mahmud Hosein"
                    className="w-full h-64 sm:h-[360px] aspect-[4/3] sm:aspect-auto object-cover filter saturate-110"
                  />
                </div>
                <p className="font-label-code text-xs text-on-surface-variant pt-space-3xs font-medium">
                  Prof. Niaz Zaman &amp; Zareen Mahmud Hosein at the shelf installation
                </p>
              </div>
            </div>

            {/* Stewardship Section: Plates 4, 5, 6 */}
            <div className="flex flex-col gap-space-md pt-space-lg border-t border-[#1d2a44]/15">
              <div className="flex flex-col gap-space-3xs">
                <span className="font-label-stamp text-xs uppercase tracking-widest text-[#ff1493] font-bold">
                  COMMUNITY VOICES // STEWARDSHIP
                </span>
                <h3 className="font-headline-md text-xl text-[#1d2a44] font-bold">
                  Mentors &amp; Librarians
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <div className="relative h-60 sm:h-[320px] aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#1d2a44] shadow-[3px_3px_0px_#1d2a44] border border-[#1d2a44]">
                    <img
                      src="/images/pink-shelf/niaz-zaman.jpg"
                      alt="Prof. Niaz Zaman"
                      className="w-full h-full object-cover filter saturate-110"
                    />
                  </div>
                  <p className="font-label-code text-xs text-on-surface-variant pt-space-3xs font-medium">
                    Prof. Niaz Zaman — Writer, scholar &amp; patron
                  </p>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <div className="relative h-60 sm:h-[320px] aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#1d2a44] shadow-[3px_3px_0px_#1d2a44] border border-[#1d2a44]">
                    <img
                      src="/images/pink-shelf/khurshida-jahan.jpg"
                      alt="Ms. Khurshida Jahan"
                      className="w-full h-full object-cover filter saturate-110"
                    />
                  </div>
                  <p className="font-label-code text-xs text-on-surface-variant pt-space-3xs font-medium">
                    Ms. Khurshida Jahan — Library archives steward
                  </p>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <div className="relative h-60 sm:h-[320px] aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#1d2a44] shadow-[3px_3px_0px_#1d2a44] border border-[#1d2a44]">
                    <img
                      src="/images/pink-shelf/humayun-kabir.jpg"
                      alt="Mr. Humayun Kabir"
                      className="w-full h-full object-cover filter saturate-110"
                    />
                  </div>
                  <p className="font-label-code text-xs text-on-surface-variant pt-space-3xs font-medium">
                    Mr. Humayun Kabir — Faculty &amp; campus librarian
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            5. FOUNDATIONAL WORD QUOTE BANNER (EXACT STITCH SPEC)
            ───────────────────────────────────────────────────────────── */}
        <section className="w-full bg-[#ff1493] text-white py-space-2xl px-4 sm:px-gutter-desktop shadow-[inset_0_4px_12px_rgba(0,0,0,0.1)] rounded-xs my-space-xl">
          <div className="max-w-max-content-width mx-auto flex flex-col md:flex-row items-center justify-between gap-space-xl">
            <div className="flex flex-col gap-space-xs max-w-3xl">
              <span className="font-label-stamp text-xs uppercase tracking-widest text-[#fdf9ef]/80 font-bold">
                Foundational Word //{" "}
                <a
                  href="https://www.platform-mag.com/literature/aqui-thami.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:opacity-80 transition-opacity"
                >
                  Aqui Thami, Platform Magazine
                </a>
              </span>
              <p className="font-headline-lg text-lg sm:text-2xl font-normal italic leading-snug">
                “The Sister Library was one of the spaces that I created where I felt I was absolutely at peace, and then I see that reflected with many other people who come and visit. A lot of times when women come, they’re in tears because it is the first time they’re in a space like that.”
              </p>
              <div className="pt-space-2xs">
                <a
                  href="https://www.platform-mag.com/literature/aqui-thami.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label-code text-xs text-[#fdf9ef] underline hover:text-[#1d2a44] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Read Full Conversation in Platform Magazine</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export { SisterLibraryReadingCommunity as SisterLibraryPinkShelf };
