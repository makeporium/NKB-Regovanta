import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CTABand } from "@/components/site/Bits";
import imgMedical from "@/assets/industry-medical.optimized.webp";
import imgIVD from "@/assets/industry-ivd.optimized.webp";
import imgCosmetics from "@/assets/industry-cosmetics.optimized.webp";
import imgPharma from "@/assets/Taking Liquid Out of Test Tubes.optimized.webp";

export const Route = createFileRoute("/industries/")({
    head: () => ({
        meta: [
            { title: "Healthcare & Life Sciences Industries | NKB Regovanta" },
            {
                name: "description",
                content:
                    "Regulatory consulting across medical devices, IVDs, pharmaceuticals, and cosmetics. Strategic global market access and compliance by NKB Regovanta.",
            },
            { property: "og:title", content: "Healthcare & Life Sciences Industries | NKB Regovanta" },
            {
                property: "og:description",
                content:
                    "Regulatory consulting across medical devices, IVDs, pharmaceuticals, and cosmetics. Strategic global market access and compliance by NKB Regovanta.",
            },
            { property: "og:url", content: "https://www.nkbregovanta.com/industries" },
            { property: "og:type", content: "website" },
            { property: "og:image", content: "https://www.nkbregovanta.com/og-image.png" },
            { name: "twitter:card", content: "summary_large_image" },
            { name: "twitter:title", content: "Healthcare & Life Sciences Industries | NKB Regovanta" },
            {
                name: "twitter:description",
                content:
                    "Regulatory consulting across medical devices, IVDs, pharmaceuticals, and cosmetics. Strategic global market access and compliance by NKB Regovanta.",
            },
            { name: "twitter:image", content: "https://www.nkbregovanta.com/og-image.png" },
        ],
        links: [
            { rel: "canonical", href: "https://www.nkbregovanta.com/industries" },
        ],
        scripts: [
            {
                type: "application/ld+json",
                children: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "WebPage",
                    name: "Healthcare & Life Sciences Industries We Serve",
                    description:
                        "Regulatory consulting across medical devices, IVDs, pharmaceuticals, and cosmetics.",
                    publisher: {
                        "@type": "Organization",
                        name: "NKB Regovanta",
                        url: "https://www.nkbregovanta.com",
                    },
                }),
            },
        ],
    }),
    component: Industries,
});

const industries = [
    {
        title: "Medical Devices",
        description: "Regulatory strategy, technical documentation, quality systems and market access for a broad range of medical device technologies.",
        img: imgMedical,
        route: "/industries/medical-device-regulatory-quality-support",
    },
    {
        title: "In Vitro Diagnostic Devices",
        description: "IVD-focused regulatory pathways, technical documentation, quality-system and market-entry support.",
        img: imgIVD,
        route: "/industries/ivd-regulatory-market-access-support",
    },
    {
        title: "Pharmaceutical & Drug Regulatory Services",
        description: "CDSCO drug import licensing, Form 41 / Form 10, foreign manufacturer registration, AIR representation and post-approval compliance.",
        img: imgPharma,
        route: "/services/drug-licenses-importers-india-form-10-form-41",
    },
    {
        title: "Cosmetics",
        description: "Compliance, product documentation, market-entry and regulatory support for cosmetic products across selected markets.",
        img: imgCosmetics,
        route: "/industries/cosmetics-regulatory-compliance-support",
    },
];

function Industries() {
    return (
        <>
            <section className="bg-gradient-to-b from-white via-[#f5f8fd] to-[#fafbfd] py-14 lg:py-20">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
                    <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#b48c46]">
                        <span className="h-3.5 w-[3px] bg-[#c29b57]" aria-hidden="true" />
                        <span>Industries We Serve</span>
                    </p>
                    <h1 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl lg:text-[42px] leading-tight">
                        Healthcare &amp; Life Sciences Regulatory Consulting
                    </h1>
                    <p className="mt-4 mx-auto max-w-4xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                        Specialized regulatory, quality and market-access support for healthcare, diagnostic and pharmaceutical companies.
                    </p>
                </div>

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {industries.map((ind) => (
                            <div key={ind.title} className="group card-elevated overflow-hidden flex flex-col">
                                <div className="overflow-hidden h-48">
                                    <img src={ind.img} alt={ind.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <h2 className="text-xl font-extrabold text-navy group-hover:text-[#0b3a96] transition-colors">{ind.title}</h2>
                                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground flex-1">{ind.description}</p>
                                    <Link to={ind.route} className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-[#b48c46] transition-colors">
                                        Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative overflow-hidden bg-gradient-to-br from-[#07162e] via-[#0e264d] to-[#13366b] text-white border-y border-[#c29b57]/30 py-10 sm:py-12">
                <div className="pointer-events-none absolute -top-20 left-1/4 h-56 w-56 rounded-full bg-[#3b82f6]/15 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 right-1/4 h-56 w-56 rounded-full bg-[#c29b57]/15 blur-3xl" />
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5 items-stretch text-center">
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                            <div className="font-display text-3xl sm:text-4xl font-black text-white">350+</div>
                            <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#e7c985]">Regulatory &amp; Quality Projects</div>
                        </div>
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                            <div className="font-display text-3xl sm:text-4xl font-black text-white">21+</div>
                            <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#e7c985]">Global Clients Served</div>
                        </div>
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                            <div className="font-display text-3xl sm:text-4xl font-black text-white">15+</div>
                            <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#e7c985]">International Countries</div>
                        </div>
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4b06a]/50 hover:bg-white/[0.1]">
                            <div className="font-display text-3xl sm:text-4xl font-black text-white">2018</div>
                            <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#e7c985]">Experience Since</div>
                        </div>
                        <div className="col-span-2 md:col-span-4 lg:col-span-1 flex items-center justify-center mt-2 lg:mt-0">
                            <Link to="/services" className="inline-flex items-center justify-center rounded-xl bg-[#c29b57] text-[#07162e] font-extrabold px-6 py-4 text-sm transition-colors hover:bg-[#d4b06a] w-full shadow-lg">
                                Explore Industry Solutions
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <CTABand title="Tell us about your product." description="Start a Conversation" />
        </>
    );
}
