import { createFileRoute, Link } from "@tanstack/react-router";
import { Globe2, Users, FileCheck2, Handshake } from "lucide-react";
import mapImage from "@/assets/map2.optimized.webp";

export const Route = createFileRoute("/markets/")({
    head: () => ({
        meta: [
            { title: "Global Medical Device Regulatory Markets | NKB Regovanta" },
            {
                name: "description",
                content: "Global medical device regulatory consulting across 15+ markets: US FDA, EU MDR/IVDR, India CDSCO, UK MHRA, Australia TGA, Canada, and APAC.",
            },
            { property: "og:title", content: "Global Medical Device Regulatory Markets | NKB Regovanta" },
            {
                property: "og:description",
                content: "Global medical device regulatory consulting across 15+ markets: US FDA, EU MDR/IVDR, India CDSCO, UK MHRA, Australia TGA, Canada, and APAC.",
            },
            { property: "og:url", content: "https://www.nkbregovanta.com/markets" },
            { property: "og:type", content: "website" },
            { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
            { name: "twitter:card", content: "summary_large_image" },
            { name: "twitter:title", content: "Global Medical Device Regulatory Markets | NKB Regovanta" },
            { name: "twitter:description", content: "Global medical device regulatory consulting across 15+ markets: US FDA, EU MDR/IVDR, India CDSCO, UK MHRA, Australia TGA, Canada, and APAC." },
            { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
        ],
        links: [
            { rel: "canonical", href: "https://www.nkbregovanta.com/markets" },
        ],
    }),
    component: Markets,
});

const bullets = [
    { label: "India (CDSCO)", to: "/services/cdsco-medical-device-registration-india" },
    { label: "United States (FDA)", to: "/services/us-fda-medical-device-regulatory-consulting" },
    { label: "European Union (EU MDR/IVDR)", to: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking" },
    { label: "United Kingdom (UKCA)", to: "/services/uk-mhra-medical-device-registration-ukca" },
    { label: "Canada (Health Canada)", to: "/services/health-canada-medical-device-licensing-consulting" },
    { label: "Australia (TGA)", to: "/services/australia-tga-medical-device-registration-consulting" },
    { label: "Brazil (ANVISA)", to: "/services/brazil-anvisa-medical-device-registration-consulting" },
    { label: "Saudi Arabia (SFDA)", to: "/services/saudi-arabia-sfda-medical-device-registration-consulting" },
    { label: "United Arab Emirates (MOHAP)", to: "/services/uae-mohap-medical-device-registration-consulting" },
    { label: "New Zealand (Medsafe)", to: "/services/new-zealand-medsafe-medical-device-registration-consulting" },
    { label: "Rest Of The World (ROW)", to: "/contact" },
];

const flagMarkets = [
    { code: "in", label: "CDSCO", sub: "INDIA", to: "/services/cdsco-medical-device-registration-india" },
    { code: "us", label: "FDA", sub: "USA", to: "/services/us-fda-medical-device-regulatory-consulting" },
    { code: "eu", label: "EU MDR/IVDR", sub: "EUROPE", to: "/services/eu-mdr-ivdr-regulatory-consulting-ce-marking" },
    { code: "gb", label: "UKCA", sub: "UK", to: "/services/uk-mhra-medical-device-registration-ukca" },
    { code: "ca", label: "Health Canada", sub: "CANADA", to: "/services/health-canada-medical-device-licensing-consulting" },
    { code: "au", label: "TGA", sub: "AUSTRALIA", to: "/services/australia-tga-medical-device-registration-consulting" },
    { code: "br", label: "ANVISA", sub: "BRAZIL", to: "/services/brazil-anvisa-medical-device-registration-consulting" },
    { code: "sa", label: "SFDA", sub: "SAUDI ARABIA", to: "/services/saudi-arabia-sfda-medical-device-registration-consulting" },
    { code: "ae", label: "MOHAP", sub: "UAE", to: "/services/uae-mohap-medical-device-registration-consulting" },
    { code: "nz", label: "Medsafe", sub: "NEW ZEALAND", to: "/services/new-zealand-medsafe-medical-device-registration-consulting" },
    { code: null, label: "AND MORE", sub: "15+ COUNTRIES", to: "/contact" },
];

const stats = [
    { icon: Globe2, value: "15+", label: "Countries\nSupported" },
    { icon: Users, value: "21+", label: "Global Clients\nServed" },
    { icon: FileCheck2, value: "350+", label: "Regulatory & Quality Projects Completed" },
    { icon: Handshake, value: "2018", label: "Experience Since\nRegulatory & Quality" },
];

function Markets() {
    return (
        <>
            {/* ── Hero ── */}
            <section className="bg-white overflow-hidden">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start gap-6 lg:gap-12">
                    {/* Left */}
                    <div className="flex flex-col justify-start py-6 shrink-0 w-full lg:w-[42%]">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy mb-3">Global Markets</p>
                        <h1 className="font-display font-extrabold leading-tight text-navy" style={{ fontSize: "clamp(26px, 6vw, 40px)" }}>
                            Global Medical Device Regulatory Markets
                        </h1>
                        <p className="mt-2 text-sm font-bold text-accent">
                            Access Multiple Global Healthcare Markets
                        </p>
                        <p className="mt-3 text-[13.5px] text-navy/70 leading-relaxed max-w-sm">
                            We help you expand your global footprint with regulatory expertise and local knowledge.
                        </p>
                        <ul className="mt-5 space-y-2">
                            {bullets.map((b) => (
                                <li key={b.label} className="flex items-center gap-2.5 text-[13px] font-semibold text-navy group">
                                    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-navy text-white text-[10px] font-black group-hover:bg-accent transition-colors">✓</span>
                                    <Link to={b.to} className="hover:text-accent transition-colors">
                                        {b.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right — break out to right viewport edge, no crop */}
                    <div className="flex-1 w-full lg:-mr-8 -mr-4 mt-6 lg:mt-0">
                        <img width={1672} height={940}
                            src={mapImage}
                            alt="Global Markets Map"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* ── Flag strip ── */}
            <section className="py-6 lg:py-4 border-t border-b border-border bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center lg:justify-start gap-y-6 gap-x-4 sm:gap-x-8 items-center">
                        {flagMarkets.map((m) => (
                            <Link to={m.to} key={m.label} className="flex items-center gap-2 justify-start lg:justify-center py-2 px-2 hover:bg-slate-50 transition-colors group">
                                {m.code ? (
                                    <img loading="lazy" decoding="async"
                                        src={`/flags/w40/${m.code}.png`}
                                        srcSet={`/flags/w80/${m.code}.png 2x`}
                                        width="28"
                                        alt={m.label}
                                        className="rounded-[2px] shadow-sm border border-black/10 shrink-0 group-hover:scale-110 transition-transform duration-300"
                                    />
                                ) : (
                                    <Globe2 className="h-5 w-5 text-navy shrink-0 group-hover:scale-110 group-hover:text-accent transition-all duration-300" />
                                )}
                                <div>
                                    <div className="text-[11px] font-bold text-navy whitespace-nowrap leading-tight group-hover:text-accent transition-colors">{m.label}</div>
                                    <div className="text-[9px] font-semibold text-navy/50 tracking-wider uppercase whitespace-nowrap">{m.sub}</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Stats + CTA Band ── */}
            <section className="bg-navy text-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Responsive Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:gap-y-6 lg:divide-x divide-white/20">
                        {stats.map((s, i) => (
                            <div key={s.value} className="flex items-center gap-4 px-2 sm:px-6 py-6">
                                <s.icon className="h-10 w-10 text-white/70 shrink-0" strokeWidth={1.25} />
                                <div>
                                    <div className="text-[24px] font-extrabold text-white leading-none">{s.value}</div>
                                    <div className="text-[11.5px] text-white/70 leading-snug mt-1 whitespace-pre-line">{s.label}</div>
                                </div>
                            </div>
                        ))}
                        {/* Button */}
                        <div className="flex items-center justify-center px-2 sm:px-6 py-6 border-t sm:border-t-0 sm:col-span-2 lg:col-span-1 lg:border-l-0">
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center rounded-sm bg-white text-navy font-bold px-5 py-3 text-[13px] transition-colors hover:bg-white/90 whitespace-nowrap w-full text-center leading-tight"
                            >
                                Get Global Market Access
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
