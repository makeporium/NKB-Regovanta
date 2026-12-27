import type { CosmeticServicePageData } from "@/components/site/CosmeticServiceLayout";

export const COSMETICS_RP_AND_CERT_SERVICES = {
  "responsible-person": {
    slug: "responsible-person",
    heroVariant: "navy-split",
    visualKey: "global",
    eyebrow: "Global Legal Representation for Cosmetics",
    h1: "Responsible Person (RP) & Official US Agent Representation",
    subtitle: "Independent Local Representation Across the European Union, Great Britain, Canada & United States (MoCRA)",
    heroSummary:
      "Major cosmetic jurisdictions require a locally accountable representative before products enter commerce. NKB Regovanta coordinates independent Responsible Person representation across the EU, UK, and Canada alongside MoCRA US Agent representation - protecting your proprietary formulas from distributor lock-in.",
    breadcrumbLabel: "Responsible Person Services",
    highlightsBar: [
      { value: "EU & UK RP", label: "Mandated Street Address & PIF Care" },
      { value: "Canada RP", label: "SOR/2024-63 Foreign Brand Mandate" },
      { value: "US Agent", label: "24/7 FDA & MoCRA Sec. 605 Contact" },
      { value: "Zero Lock-In", label: "Multi-Distributor Freedom Retained" },
    ],
    introSection: {
      eyebrow: "Independent Legal Continuity",
      heading: "Why Appoint an Independent Responsible Person Instead of Your Distributor?",
      paragraphs: [
        "Under Regulation (EC) No 1223/2009 in Europe, Schedule 34 in Great Britain, Health Canada's amended Cosmetic Regulations (SOR/2024-63), and the Modernization of Cosmetics Regulation Act (MoCRA) in the United States, placing cosmetics on sale without a compliant local contact or Responsible Person exposes brands to border stops, fines, and mandatory withdrawals.",
        "Assigning Responsible Person duties to a commercial distributor or importer forces you to hand confidential formulation percentages to a trading partner and binds your official notifications to one seller. Appointing an independent regulatory specialist keeps formulas strictly confidential while letting you appoint multiple retail distributors seamlessly.",
      ],
      checklistHeading: "Core Duties Covered Under Every RP Mandate",
      checklistItems: [
        "Product safety verification & signed CPSR / Sec. 608 substantiation",
        "Product Information File (PIF) compilation, storage & 72-hour audit custody",
        "Pre-market portal notifications (CPNP, SCPN, Health Canada CNF, FDA SPL)",
        "Label address placement, artwork compliance & claim governance",
        "Direct authority inspection defense & regulatory correspondence",
        "Customer complaint & Serious Undesirable Effect (SUE / SAE) triage",
      ],
    },
    interactiveShowcase: {
      eyebrow: "Regional Legal Accountability Matrix",
      heading: "Explore Representation Rules by Jurisdiction",
      subheading: "Understand who can legally serve as your representative across North America and Europe.",
      steps: [
        {
          tag: "European Union · Articles 4 & 5",
          title: "EU Responsible Person (EU RP)",
          summary: "Physically established EU legal entity named on packaging, CPNP filings, and 10-year PIF custody.",
          details:
            "Every imported cosmetic placed on the 27 EU member states requires a physically established EU Responsible Person (never a virtual P.O. Box). The RP takes legal liability for Article 14-19 formula/label conformity and represents your brand before national authorities.",
          bullets: [
            "Non-EU brands can mandate an established third-party EU RP",
            "CPNP electronic filing & Article 16 nanomaterial module oversight",
            "Continuous regulatory watch for annual Omnibus & SCCS amendments",
          ],
          outputLabel: "Link below -> Full EU Responsible Person Guide",
        },
        {
          tag: "United Kingdom · Schedule 34",
          title: "UK Responsible Person (GB RP)",
          summary: "Mandatory UK-established entity managing OPSS inspections, UK PIFs, and SCPN portal notifications.",
          details:
            "Following Brexit, Great Britain operates its own UK Cosmetics Regulation enforced by OPSS. Products sold in both Great Britain and the EU require independent SCPN notification and a UK Responsible Person (labeling transition runs through December 31, 2027).",
          bullets: [
            "Mandatory separate SCPN registration (no auto-transfer from EU CPNP)",
            "Dual EU & UK alignment preventing divergent label rework",
            "December 31, 2027 UK physical address artwork transition planning",
          ],
          outputLabel: "Link below -> Full UK Responsible Person Guide",
        },
        {
          tag: "North America · SOR/2024-63 & MoCRA",
          title: "Canada Responsible Person & MoCRA US Agent",
          summary: "Canadian RP support under 2024 amendments alongside US FDA MoCRA Agent & 15-day SAE coordination.",
          details:
            "Effective October 2024 under Canada's SOR/2024-63, overseas brands can designate a Canadian-based RP for Health Canada CNF filings. Meanwhile, non-US facilities exporting under MoCRA require a US Agent able to liaise with FDA and manage Sec. 609 adverse-event inquiries.",
          bullets: [
            "Canada CNF filing within 10 days & Section 29 safety response",
            "US FDA Cosmetics Direct FEI & SPL coordination via US Agent",
            "15-business-day MoCRA Serious Adverse Event (SAE) reporting readiness",
          ],
          outputLabel: "Link below -> Canada RP & MoCRA US Agent Guides",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Dedicated Regional Representation Pages",
      heading: "Choose Your Target Legal Representation Service",
      description: "Inspect statutory obligations, portal duties, and transition pathways for each jurisdiction.",
      items: [
        {
          tag: "Europe",
          title: "EU Responsible Person",
          desc: "Continuous Article 4/5 lifecycle compliance, PIF stewardship, CPNP filings, and EU authority defense.",
          to: "/industries/cosmetics/eu-responsible-person",
          linkLabel: "Learn more about EU RP",
        },
        {
          tag: "United Kingdom",
          title: "UK Responsible Person",
          desc: "Post-Brexit GB representation, OPSS liaison, SCPN notifications, and 2027 label alignment.",
          to: "/industries/cosmetics/uk-responsible-person",
          linkLabel: "Learn more about UK RP",
        },
        {
          tag: "Canada",
          title: "Canada Responsible Person",
          desc: "Authorized Canadian contact person under SOR/2024-63 for Health Canada CNF & inquiries.",
          to: "/industries/cosmetics/canada-responsible-person",
          linkLabel: "Learn more about Canada RP",
        },
        {
          tag: "United States",
          title: "MoCRA US Agent Services",
          desc: "Official FDA liaison for foreign manufacturing facilities & MoCRA adverse event management.",
          to: "/industries/cosmetics/mocra-us-agent",
          linkLabel: "Learn more about MoCRA US Agent",
        },
        {
          tag: "Port Transfer",
          title: "Change of Responsible Person",
          desc: "Pragmatic sample-based audit transitioning active products smoothly away from a distributor or legacy RP.",
          to: "/industries/cosmetics/change-of-responsible-person",
          linkLabel: "Learn more about Changing RP",
        },
        {
          tag: "India (CDSCO)",
          title: "Indian Authorized Agent",
          desc: "SUGAM COS-1/COS-2 registration holding for foreign cosmetics entering India.",
          to: "/industries/cosmetics/india-cosmetics-regulatory-compliance",
          linkLabel: "Learn more about India Agent",
        },
      ],
    },
    faqs: [
      {
        q: "Can a non-EU company appoint an independent EU third party as its Responsible Person?",
        a: "Yes. Overseas brands outside the European Union may formally designate by written mandate an EU-established third-party Responsible Person to carry full Regulation (EC) 1223/2009 duties.",
      },
      {
        q: "What happens if a cosmetic is placed in the EU without a Responsible Person?",
        a: "Market entry without an appointed EU RP constitutes direct non-compliance resulting in prohibition from sale, border seizure, financial penalties, and marketplace takedown.",
      },
      {
        q: "Can a non-Canadian brand appoint a Canadian Responsible Person under new rules?",
        a: "Yes. Amendments under SOR/2024-63 (fully effective from October 2024) allow foreign brands to authorize a Canadian-established Responsible Person for Health Canada CNF and consumer contact purposes.",
      },
      {
        q: "Can we change our Responsible Person after products are already on the market?",
        a: "Yes. Transitioning to a new Responsible Person is routine and streamlined through a risk-based sample audit of your PIFs, updating CPNP/SCPN entries and scheduling label reprints cleanly.",
      },
    ],
    relatedServices: [
      { title: "EU Responsible Person", desc: "Detailed EU Article 4/5 & CPNP representation guide.", to: "/industries/cosmetics/eu-responsible-person" },
      { title: "UK Responsible Person", desc: "Post-Brexit GB SCPN & OPSS representation guide.", to: "/industries/cosmetics/uk-responsible-person" },
      { title: "Change of Responsible Person", desc: "Seamless RP transfer audit without portfolio delays.", to: "/industries/cosmetics/change-of-responsible-person" },
      { title: "Product Information File (PIF)", desc: "Compiled regulatory file held by your RP for 10 years.", to: "/industries/cosmetics/pif-and-product-notifications" },
    ],
    ctaTitle: "Keep Proprietary Formulas Safe & Multi-Distributor Flexibility Open",
    ctaSubtitle: "Appoint dedicated legal representation across the EU, UK, Canada, and US FDA.",
  },

  "eu-responsible-person": {
    slug: "eu-responsible-person",
    heroVariant: "clean-split",
    visualKey: "cosmetics",
    eyebrow: "Article 4 & Article 5 Legal Mandate",
    h1: "EU Responsible Person (RP) Services",
    subtitle: "Continuous EU Lifecycle Accountability, PIF Custody, CPNP Filings & Competent Authority Defense",
    heroSummary:
      "Acting as your European Union Responsible Person is a continuous legal obligation covering your cosmetic's entire commercial lifecycle. NKB Regovanta's in-house regulatory scientists manage formula monitoring, CPSR & PIF maintenance, CPNP updates, and competent authority inspections across all 27 member states.",
    breadcrumbLabel: "EU Responsible Person",
    parentBreadcrumb: { label: "Responsible Person", to: "/industries/cosmetics/responsible-person" },
    highlightsBar: [
      { value: "27 States", label: "Single EU Market + EEA Reach" },
      { value: "Article 4", label: "Mandatory Physical EU Address" },
      { value: "PIF + CPNP", label: "Synchronized Living Dossiers" },
      { value: "Art. 23 SUE", label: "Vigilance & Authority Liaison" },
    ],
    introSection: {
      eyebrow: "Continuous Lifecycle Governance",
      heading: "Far More Than an Address on a Box",
      paragraphs: [
        "Under EU Regulation (EC) No 1223/2009, every cosmetic product made available in the EU must have a Responsible Person established within European Union territory. For non-EU brands based in India, the UK, the US, Canada, or Asia, appointing an experienced third-party EU RP decouples regulatory custody from commercial distributors.",
        "Liability does not end after CPNP notification: your EU RP must keep every Product Information File current for 10 years post-last-batch, assess the impact of new SCCS opinions and CMR Omnibus bans, manage Serious Undesirable Effects (SUEs), and answer competent authority inspections immediately.",
      ],
      checklistHeading: "Statutory Responsibilities Managed Daily",
      checklistItems: [
        "Ensuring full compliance with Articles 3-19 prior to EU placement",
        "Holding and updating the electronic Product Information File (PIF)",
        "Verifying valid signed Cosmetic Product Safety Reports (CPSR)",
        "Filing & updating CPNP notifications and Article 16 nanomaterial modules",
        "Auditing national languages, INCI, and Reg 655/2013 claims",
        "Acting as official contact for EU Member State authorities & recalls",
      ],
    },
    interactiveShowcase: {
      eyebrow: "6 Core RP Lifecycle Capabilities",
      heading: "Full Regulatory Lifecycle Management Under One Team",
      subheading: "Scientific, toxicological, and legal oversight coordinated seamlessly without fragmented vendors.",
      steps: [
        {
          tag: "Pillar 01 & 02",
          title: "Product Classification & Ingredient Safety Oversight",
          summary: "Defend cosmetic vs drug/biocide boundaries while keeping safety assessments and PIFs audit-ready.",
          details:
            "Our toxicologists confirm borderline claims never cross into medical device or medicinal law, prepare signed CPSRs, and keep your PIF structured across formulas, GMP statements, claims proofs, and non-animal declarations.",
          bullets: [
            "Cosmetic borderline classification verification",
            "Signed Annex I Part A & Part B CPSR review",
            "Continuous PIF custody ready for 72-hour authority inspection",
          ],
          outputLabel: "Foundation: Audit-Ready Scientific Dossier",
        },
        {
          tag: "Pillar 03 & 04",
          title: "Claims Substantiation & Regulatory Impact Watch",
          summary: "Proactively screen existing portfolios against Omnibus CMR bans, allergen deadlines & REACH updates.",
          details:
            "EU rules change continuously via annual Omnibus bans, fragrance allergen expansions (Reg 2023/1545), Vitamin A restrictions, and SILOXANES/microplastics phase-outs. We monitor every regulatory shift and flag impacted SKUs with actionable reformulation timelines.",
          bullets: [
            "Real-time portfolio screening against SCCS & Omnibus amendments",
            "Centralized PIF impact tracking across active SKUs",
            "Reg 655/2013 claim verification before commercial campaigns",
          ],
          outputLabel: "Protection: Proactive Portfolio Reformulation Alerts",
        },
        {
          tag: "Pillar 05 & 06",
          title: "CPNP Stewardship, Authority Inspections & SUE Vigilance",
          summary: "Keep CPNP filings accurate across variations while handling national inspections and SUE reports cleanly.",
          details:
            "Any supplier, concentration, or packaging update is reflected cleanly across your PIF and CPNP portal. If an inspector from France DGCCRF, Germany BVL, or another national body requests records or an SUE report under Article 23 arises, we coordinate response directly.",
          bullets: [
            "CPNP notification consistency across variations",
            "Direct communication & technical defense with EU authorities",
            "Article 23 Serious Undesirable Effect (SUE) triage & filing",
          ],
          outputLabel: "Continuity: Official Authority Representation",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Global Brand Synergy",
      heading: "Synchronized EU + UK + US Compliance",
      description: "Combine your EU Responsible Person with parallel international representation.",
      items: [
        {
          tag: "Brexit Companion",
          title: "Unified EU + UK Responsible Person",
          desc: "Manage both CPNP (EU) and SCPN (Great Britain) portals side-by-side without duplicating toxicological effort.",
          to: "/industries/cosmetics/uk-responsible-person",
          linkLabel: "Learn more about UK RP",
        },
        {
          tag: "RP Switching",
          title: "Already On Sale? Switch Your EU RP Cleanly",
          desc: "Transfer existing products from a distributor or legacy provider with a pragmatic sample-based PIF audit.",
          to: "/industries/cosmetics/change-of-responsible-person",
          linkLabel: "How to Change EU RP",
        },
        {
          tag: "Portal Integration",
          title: "PIF Compilation & CPNP Filing",
          desc: "Full Article 11 dossier assembly synchronized directly with CPNP portal submission.",
          to: "/industries/cosmetics/pif-and-product-notifications",
          linkLabel: "Explore PIF & CPNP",
        },
      ],
    },
    faqs: [
      {
        q: "Is appointing an EU Responsible Person legally mandatory?",
        a: "Yes. Every cosmetic product marketed in any EU member state must designate a physically established EU Responsible Person before placement on the market.",
      },
      {
        q: "Can a non-EU company serve as its own EU Responsible Person?",
        a: "No. Unless the brand operates a legal establishment physically located inside the European Union (not a P.O. Box), it must designate an EU-established entity.",
      },
      {
        q: "Does Responsible Person liability continue after initial product launch?",
        a: "Yes. Accountability lasts for the entire period the product remains on the market plus 10 years of PIF retention after the final batch is placed into commerce.",
      },
      {
        q: "Can we change our EU Responsible Person later without relisting from scratch?",
        a: "Yes. An existing RP transfer is documented inside the PIF and CPNP portal, paired with agreed timeline planning for label address updates on upcoming packaging runs.",
      },
    ],
    relatedServices: [
      { title: "Change of Responsible Person", desc: "Smooth transition audit without unnecessary delays.", to: "/industries/cosmetics/change-of-responsible-person" },
      { title: "EU Cosmetics Regulation", desc: "Full 5-step guide to EC 1223/2009 market entry.", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
      { title: "UK Responsible Person", desc: "Dual representation for post-Brexit Great Britain.", to: "/industries/cosmetics/uk-responsible-person" },
      { title: "CPSR & Safety Assessment", desc: "Signed Annex I consumer safety reports.", to: "/industries/cosmetics/cpsr-safety-assessment" },
    ],
    ctaTitle: "Appoint Independent EU Responsible Person Coverage",
    ctaSubtitle: "Protect proprietary formulas while maintaining smooth authority compliance across all 27 EU states.",
  },

  "uk-responsible-person": {
    slug: "uk-responsible-person",
    heroVariant: "navy-split",
    visualKey: "label",
    eyebrow: "Great Britain OPSS & Schedule 34",
    h1: "UK Responsible Person (GB RP) Services",
    subtitle: "Mandatory UK Legal Representation, OPSS Authority Liaison, SCPN Filings & 2027 Packaging Alignment",
    heroSummary:
      "Selling cosmetics in Great Britain requires compliance with the UK Cosmetics Regulation (Schedule 34) enforced by the Office for Product Safety and Standards (OPSS), backed by a UK-established Responsible Person and SCPN portal notifications.",
    breadcrumbLabel: "UK Responsible Person",
    parentBreadcrumb: { label: "Responsible Person", to: "/industries/cosmetics/responsible-person" },
    highlightsBar: [
      { value: "OPSS Oversight", label: "Office for Product Safety & Standards" },
      { value: "SCPN Portal", label: "Mandatory UK Product Notification" },
      { value: "Dec 31, 2027", label: "UK Address Labelling Transition" },
      { value: "Dual EU + UK", label: "Coordinated Cross-Channel Care" },
    ],
    introSection: {
      eyebrow: "Post-Brexit Great Britain Compliance",
      heading: "What Is a UK Cosmetics Responsible Person?",
      paragraphs: [
        "Following the United Kingdom's departure from the EU on January 31, 2020 and completion of the transition window, cosmetics placed on the Great Britain market fall under Schedule 34 of the Product Safety and Metrology etc. (Amendment etc.) (EU Exit) Regulations 2019 ('UK Cosmetics Regulation'). Note that Northern Ireland continues following EU Regulation (EC) 1223/2009.",
        "Every cosmetic placed on the GB market must designate a legal or natural Responsible Person established within the United Kingdom. Under extended UK transitional rules, products displaying an EU Responsible Person address may continue using that address only until 31 December 2027 - after which a physical UK RP name and address must appear directly on packaging.",
      ],
      checklistHeading: "What Your UK Responsible Person Handles",
      checklistItems: [
        "Representing and defending your cosmetic brand to UK authorities (OPSS)",
        "Verifying formula alignment with UK SAG-CS & Annex II/III divergences",
        "Managing SCPN electronic notifications before GB market launch",
        "Auditing UK PIF custody & signed UK CPSR readiness",
        "Handling UK consumer inquiries & serious undesirable effect reports",
        "Providing a physical UK RP name and address for GB-compliant packaging",
      ],
    },
    interactiveShowcase: {
      eyebrow: "Great Britain Compliance Lifecycle",
      heading: "Coordinating UK and EU Market Access Without Duplication",
      subheading: "Streamline UK SCPN notifications and emerging GB regulatory divergences under one unified team.",
      steps: [
        {
          tag: "Step 01 · Dual Rule Alignment",
          title: "Track Diverging UK SAG-CS & EU Omnibus Rules",
          summary: "Catch subtle GB vs EU ingredient ceilings (such as Hexyl Salicylate and SI amendments) automatically.",
          details:
            "Post-Brexit amendments issued by the UK OPSS and SAG-CS now diverge from EU updates on timelines and specific limits. We review every formula against both UK and EU Annex lists simultaneously so one product portfolio avoids conflict.",
          bullets: [
            "UK Statutory Instrument (SI) Annex II & III divergence tracking",
            "UK-adapted CPSR Part A & Part B sign-off",
            "Northern Ireland Windsor Framework dual checks",
          ],
          outputLabel: "Protection: Zero Cross-Channel Formula Surprises",
        },
        {
          tag: "Step 02 · SCPN Notification",
          title: "Submit Cosmetic Product Notification (SCPN) Filings",
          summary: "Register every SKU inside the British OPSS SCPN portal - no automatic EU CPNP transfer exists.",
          details:
            "Each product sold in Great Britain must hold an active SCPN reference number linked to a UK Responsible Person. We execute initial filings, frame-formulation entries, and label artwork uploads cleanly.",
          bullets: [
            "Dedicated SCPN reference issuance prior to GB import",
            "Alignment between CPNP (EU) and SCPN (GB) formulation records",
            "UK customs & retailer (Boots, Superdrug, Sephora UK) clearance docs",
          ],
          outputLabel: "Output: Official UK SCPN Notification Confirmation",
        },
        {
          tag: "Step 03 · 2027 Labelling Plan",
          title: "UK RP Address & Artwork Transition Planning",
          summary: "Use your UK RP address cleanly ahead of the December 31, 2027 Great Britain labelling deadline.",
          details:
            "Brands entering the UK or planning carton reprints coordinate UK RP address placement alongside EU RP text so dual-market English packaging remains legal long-term across both regions.",
          bullets: [
            "Single UK + EU English carton layout harmonization",
            "OPSS consumer & adverse-effect contact handling",
            "Smooth transfer for existing UK products switching RPs",
          ],
          outputLabel: "Readiness: 2027-Proof Packaging & Ongoing Vigilance",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Connected UK Compliance",
      heading: "Complete Great Britain Support Options",
      description: "Combine UK representation with testing, labelling, and easy RP transfers.",
      items: [
        {
          tag: "UK Guide",
          title: "UK Cosmetics Regulation (Schedule 34)",
          desc: "Full 5-step guide to Formula Review, CPSR, SCPN, Labels, and GB vs NI rules.",
          to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance",
          linkLabel: "View UK Guide",
        },
        {
          tag: "EU Companion",
          title: "EU Responsible Person",
          desc: "Seamless joint representation for brands shipping to both Great Britain and the EU-27.",
          to: "/industries/cosmetics/eu-responsible-person",
          linkLabel: "View EU RP Guide",
        },
        {
          tag: "RP Switching",
          title: "Switch Your UK RP Cleanly",
          desc: "Move existing SCPN notifications under independent regulatory stewardship without disruptions.",
          to: "/industries/cosmetics/change-of-responsible-person",
          linkLabel: "Learn more about Changing RP",
        },
      ],
    },
    faqs: [
      {
        q: "Until when can an EU Responsible Person address still appear on UK cosmetic labels?",
        a: "Under UK transitional rules, products already displaying a valid EU Responsible Person address may continue being placed on the Great Britain market until 31 December 2027; after that date, a UK-established RP name and address must appear on packaging.",
      },
      {
        q: "Can one partner handle both EU CPNP and UK SCPN notifications together?",
        a: "Yes. Working with one consultancy supporting both EU and UK requirements prevents double auditing costs, conflicting PIF revisions, and fragmented adverse-event handling.",
      },
    ],
    relatedServices: [
      { title: "UK Cosmetics Regulation", desc: "Complete Great Britain market-access walkthrough.", to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance" },
      { title: "EU Responsible Person", desc: "Coordinate UK & EU-27 representation together.", to: "/industries/cosmetics/eu-responsible-person" },
      { title: "Change of Responsible Person", desc: "Transfer existing UK SCPN files effortlessly.", to: "/industries/cosmetics/change-of-responsible-person" },
      { title: "Label & Claims Review", desc: "Align GB packaging text, PAO & claims cleanly.", to: "/industries/cosmetics/cosmetic-label-review" },
    ],
    ctaTitle: "Secure Dedicated UK Responsible Person Representation",
    ctaSubtitle: "Protect Great Britain market continuity with aligned OPSS, SCPN, and EU compliance.",
  },

  "canada-responsible-person": {
    slug: "canada-responsible-person",
    heroVariant: "clean-split",
    visualKey: "toxicology",
    eyebrow: "Health Canada SOR/2024-63 Representation",
    h1: "Canada Responsible Person & CNF Liaison Services",
    subtitle: "Authorized Canadian Contact Under Modernized Cosmetics Regulations, Bilingual Labels & Section 29 Safety Defense",
    heroSummary:
      "Selling cosmetics in Canada requires a local Canadian contact for Health Canada notifications and consumer inquiries. Under amended Regulations SOR/2024-63 (effective April/October 2024), foreign brands can appoint a Canadian-established Responsible Person - preserving distributor independence.",
    breadcrumbLabel: "Canada Responsible Person",
    parentBreadcrumb: { label: "Responsible Person", to: "/industries/cosmetics/responsible-person" },
    highlightsBar: [
      { value: "SOR/2024-63", label: "Updated Canadian Manufacturer Rule" },
      { value: "10 Days", label: "Cosmetic Notification Form Deadline" },
      { value: "EN + FR", label: "Canadian Bilingual Label Address" },
      { value: "Sec. 29 Safety", label: "Evidence of Safety Defense" },
    ],
    introSection: {
      eyebrow: "2024 Canadian Regulatory Modernization",
      heading: "What Is a Canada Cosmetics Responsible Person?",
      paragraphs: [
        "As of April 12, 2024 (with key import/distributor provisions fully active October 9, 2024) under Canada's Regulations Amending Certain Regulations Concerning the Disclosure of Cosmetic Ingredients (SOR/2024-63), Health Canada expanded the legal definition of 'Manufacturer' to recognize an authorized Canadian person acting on behalf of a foreign brand.",
        "This landmark update empowers international brands based in the US, Europe, UK, India, or APAC to appoint a dedicated Canadian Responsible Person instead of handing control to a single Canadian commercial distributor.",
      ],
      checklistHeading: "What Your Canadian Responsible Person Delivers",
      checklistItems: [
        "Representing and defending your cosmetic brand to Health Canada",
        "Filing & updating Cosmetic Notification Forms (CNF) cleanly",
        "Maintaining Evidence of Safety documentation under Section 29",
        "Advising on Food & Drugs Act, Cosmetic Regulations & Hotlist updates",
        "Handling Canadian consumer inquiries & adverse reaction escalations",
        "Providing a Canadian contact address on inner labels & CNF filings",
      ],
    },
    interactiveShowcase: {
      eyebrow: "Canadian RP Operations",
      heading: "How We Manage Health Canada Compliance on Your Behalf",
      subheading: "Coordinate Hotlist screening, bilingual artwork, CNF filings, and ongoing Canadian liaison seamlessly.",
      steps: [
        {
          tag: "Step 01 · Pre-Launch Checks",
          title: "Hotlist, Allergen & Bilingual Label Readiness",
          summary: "Clear Health Canada Ingredient Hotlist caps and new SOR/2024 fragrance allergen label rules.",
          details:
            "Before shipping into Canada, we verify that formulations comply with the Cosmetic Ingredient Hotlist, screen expanded fragrance allergen disclosures, ensure products do not cross into NHP/DIN drug categories, and audit English/French + Quebec Bill 96 artwork.",
          bullets: [
            "Cosmetic Ingredient Hotlist & CEPA screening",
            "Expanded fragrance allergen threshold verification",
            "EN/FR bilingual Consumer Packaging & Quebec Bill 96 check",
          ],
          outputLabel: "Gate 01: Canadian Formula & Bilingual Artwork Cleared",
        },
        {
          tag: "Step 02 · CNF & Contact Anchor",
          title: "Cosmetic Notification Form (CNF) & Local Label Contact",
          summary: "Lodge accurate CNF declarations using exact or concentration-range data and supply Canadian contact info.",
          details:
            "Your Canadian Responsible Person submits the electronic CNF within 10 calendar days of first Canadian sale, coordinates temporary/final Health Canada cosmetic numbers (typically finalized within 2-6 months), and anchors your official Canadian label address.",
          bullets: [
            "Timely CNF preparation & Health Canada follow-up",
            "Canadian physical/contact address listed cleanly on labels",
            "Protection against CBSA border stops or NHP misclassification",
          ],
          outputLabel: "Output: Active Health Canada Cosmetic Number",
        },
        {
          tag: "Step 03 · Section 29 Watch",
          title: "Ongoing Regulatory Monitoring & Safety Defense",
          summary: "Respond to Health Canada Section 29 requests for safety evidence and track evolving Hotlist updates.",
          details:
            "Under strengthened powers, Health Canada can formally demand Evidence of Safety data. Having your toxicological profiles and continuous Hotlist monitoring centralized ensures fast, compliant authority replies.",
          bullets: [
            "Proactive alerts on Cosmetic Ingredient Hotlist amendments",
            "Immediate Evidence of Safety submission readiness",
            "Adverse reaction tracking & consumer complaint handling",
          ],
          outputLabel: "Continuity: Long-Term Canadian Market Protection",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "North America Synergy",
      heading: "Pair Canada Compliance With US & Global Launches",
      description: "Streamline bilingual Canadian launches alongside US federal and MoCRA mandates.",
      items: [
        {
          tag: "Canada Market",
          title: "Canada Cosmetics Regulations Guide",
          desc: "Complete walkthrough of CNF filing, Hotlist rules, bilingual labels, and Cosmetic vs NHP/DIN boundaries.",
          to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance",
          linkLabel: "View Canada Guide",
        },
        {
          tag: "US Companion",
          title: "MoCRA US Agent Services",
          desc: "Seamless North American legal representation covering US FDA Cosmetics Direct and Adverse Event duties.",
          to: "/industries/cosmetics/mocra-us-agent",
          linkLabel: "View US Agent Guide",
        },
        {
          tag: "Packaging",
          title: "EN/FR Bilingual & Artwork Audit",
          desc: "Line-by-line review verifying French equality rules, Quebec Bill 96, and CPLA metric declarations.",
          to: "/industries/cosmetics/cosmetic-label-review",
          linkLabel: "Explore Label Review",
        },
      ],
    },
    faqs: [
      {
        q: "Can a non-Canadian company sell cosmetics in Canada using an appointed Canadian RP?",
        a: "Yes. Under amended Canadian Cosmetic Regulations (SOR/2024-63), international brands outside Canada can authorize a Canadian-based Responsible Person to fulfill CNF contact and regulatory representation obligations.",
      },
      {
        q: "When must a Cosmetic Notification Form (CNF) be filed with Health Canada?",
        a: "A CNF must be submitted within 10 calendar days after a cosmetic is first sold in Canada - and updated within 10 days of changes to ingredients, manufacturer, or Canadian RP details.",
      },
    ],
    relatedServices: [
      { title: "Canada Cosmetics Guide", desc: "Full 4-step guide to Hotlist, labels, CNF & NHP boundaries.", to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance" },
      { title: "MoCRA US Agent", desc: "Pair Canadian compliance with US FDA Agent support.", to: "/industries/cosmetics/mocra-us-agent" },
      { title: "Cosmetic Formula Review", desc: "Verify Health Canada Hotlist restrictions before launch.", to: "/industries/cosmetics/cosmetic-formula-review" },
      { title: "Responsible Person Hub", desc: "Compare EU, UK, Canada & US RP obligations.", to: "/industries/cosmetics/responsible-person" },
    ],
    ctaTitle: "Simplify Health Canada Compliance With Local RP Coverage",
    ctaSubtitle: "Protect formulas, complete CNF submissions accurately, and keep bilingual labels compliant.",
  },

  "mocra-us-agent": {
    slug: "mocra-us-agent",
    heroVariant: "navy-split",
    visualKey: "global",
    eyebrow: "US FDA Modernization of Cosmetics Regulation Act",
    h1: "MoCRA US Agent & Adverse Event Contact Services",
    subtitle: "Official US FDA Liaison for Non-US Facilities, Section 609 Consumer Contact & Turnkey MoCRA Compliance",
    heroSummary:
      "Under the Modernization of Cosmetics Regulation Act (MoCRA), every cosmetic marketed in the US must name a Responsible Person and non-US manufacturing facilities require a US Agent. NKB Regovanta provides turnkey US Agent coordination alongside Sec. 607 registrations, Sec. 608 safety substantiation, and 15-day SAE systems.",
    breadcrumbLabel: "MoCRA US Agent",
    parentBreadcrumb: { label: "Responsible Person", to: "/industries/cosmetics/responsible-person" },
    highlightsBar: [
      { value: "Sec. 607 FEI", label: "Foreign Facility US Agent" },
      { value: "Sec. 609(a)", label: "Domestic AE Label Contact" },
      { value: "15 Days", label: "Serious Adverse Event Filing" },
      { value: "Sec. 608", label: "Adequate Safety Substantiation" },
    ],
    introSection: {
      eyebrow: "US FDA Representation Explained",
      heading: "Responsible Person vs. US Agent Under MoCRA",
      paragraphs: [
        "Under MoCRA Sections 604(4) and 609(a), every cosmetic product sold in the United States must identify a Responsible Person (typically the manufacturer, packer, or distributor whose name appears on packaging) and display a domestic US street address, US phone number, or electronic contact where consumers can report adverse events (mandatory from December 29, 2024).",
        "While the FDA clarified that the Responsible Person entity itself does not have to sit inside the United States, any foreign facility registering with the FDA (Section 607) must designate an official US Agent - and brands outside the US benefit enormously from independent local adverse-event reception and FDA liaison rather than relying on commercial distributors or late-night calls.",
      ],
      checklistHeading: "Core Responsible Person & US Agent Obligations Under MoCRA",
      checklistItems: [
        "Acting as official US liaison with FDA for facility inspections & queries",
        "Supporting Sec. 607 Facility Registration (FEI) & biennial renewals",
        "Maintaining Sec. 607 Cosmetic Product Listings (SPL) via Cosmetics Direct",
        "Receiving consumer Adverse Event communications cleanly (Sec. 609(a))",
        "Triaging & filing Serious Adverse Events within 15 business days (Sec. 605)",
        "Holding inspection-ready Sec. 608 Safety Substantiation & 3-6 yr AE records",
      ],
    },
    interactiveShowcase: {
      eyebrow: "Turnkey MoCRA Execution",
      heading: "How Our US Agent & MoCRA Desk Protects Your US Launch",
      subheading: "Coordinate FDA Cosmetics Direct, Section 608 dossiers, state bans, and 15-day SAE monitoring seamlessly.",
      steps: [
        {
          tag: "Step 01 · FDA Gateway",
          title: "US Agent Designation & FEI / SPL Portal Submissions",
          summary: "Register foreign manufacturing sites (FEI) and submit accurate SPL product listings cleanly.",
          details:
            "Facilities manufacturing or processing cosmetics for US distribution register via FDA Cosmetics Direct (renewed every 2 years; new facilities within 60 days), while Responsible Persons maintain current annual SKU listings (new launches within 120 days). We manage both workflows alongside US Agent representation.",
          bullets: [
            "DUNS verification, FEI issuance & facility registration filing",
            "Official US Agent liaison listing for foreign facilities",
            "Structured Product Labeling (SPL) submission & annual updates",
          ],
          outputLabel: "Output: Active FDA FEI & Cosmetics Direct SPL Confirmations",
        },
        {
          tag: "Step 02 · Safety & State Laws",
          title: "Sec. 608 Safety Substantiation & Label Alignment",
          summary: "Compile FDA-ready toxicological records alongside California Prop 65, VOC & Sec. 609 pack checks.",
          details:
            "Existing European CPSRs provide an excellent toxicological base but must be verified against US batch-certified color additives (21 CFR 73/74), OTC Drug boundaries, FPLA net weight formatting, Sec. 609 domestic AE contact blocks, and California chemical statutes.",
          bullets: [
            "Section 608 adequate safety substantiation binder",
            "Cosmetic vs OTC Drug claim scrubbing",
            "California Prop 65, CSCP & CARB VOC check (Sec. 614 state preservation)",
          ],
          outputLabel: "Output: Federal + State Ready US Dossier",
        },
        {
          tag: "Step 03 · Post-Market Vigilance",
          title: "Adverse Event Reception & 15-Business-Day SAE Escalation",
          summary: "Provide reliable US consumer intake and structured 15-day FDA Serious Adverse Event MedWatch reporting.",
          details:
            "MoCRA empowers the FDA to inspect adverse event records (retained 3-6 years) and issue mandatory recalls if safety hazards emerge. We operate structured SAE triage SOPs so any adverse report is evaluated medically and transmitted to FDA within the statutory 15-business-day clock.",
          bullets: [
            "Dedicated consumer Adverse Event contact option for Sec. 609 labels",
            "MedWatch / FDA 15-business-day SAE filing readiness",
            "6-year record retention & mandatory recall defense prep",
          ],
          outputLabel: "Continuity: Inspection-Ready Post-Market Vigilance",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Complete US Cosmetics Ecosystem",
      heading: "Connected Federal & State US Services",
      description: "Combine MoCRA US Agent representation with full US FDA & California compliance guides.",
      items: [
        {
          tag: "MoCRA Deep-Dive",
          title: "Complete MoCRA Compliance Guide",
          desc: "Inspect full statutory timelines covering FEI, SPL, Sec. 608 Safety, Talc, PFAS & GMP rulemaking.",
          to: "/industries/cosmetics/mocra-compliance-usa-cosmetics",
          linkLabel: "Read Full MoCRA Guide",
        },
        {
          tag: "Federal Overview",
          title: "US Cosmetics Regulations (FD&C & FPLA)",
          desc: "Federal color additive certification, OTC boundaries, and US consumer litigation prevention.",
          to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance",
          linkLabel: "View US Federal Guide",
        },
        {
          tag: "California Law",
          title: "California Prop 65, CSCP & CARB VOCs",
          desc: "State-level compliance preserved under MoCRA Sec. 614(b), from AB 2762 bans to Prop 65 Safe Harbor.",
          to: "/industries/cosmetics/california-cosmetics-regulatory-compliance",
          linkLabel: "View California Guide",
        },
      ],
    },
    faqs: [
      {
        q: "Does every non-US cosmetics manufacturer need a US Agent under MoCRA?",
        a: "Yes. Any foreign establishment manufacturing or processing cosmetic products for US distribution that registers with the FDA under Section 607 (unless qualifying for the small-business exemption) must designate a US Agent located in the United States.",
      },
      {
        q: "What is the deadline for Section 609 Adverse Event contact details on US labels?",
        a: "Mandatory Responsible Person domestic address, US phone number, or electronic contact details for Adverse Event reporting took effect December 29, 2024 (with professional-use labels effective earlier on December 29, 2023).",
      },
    ],
    relatedServices: [
      { title: "MoCRA Compliance Guide", desc: "Full Section-by-Section MoCRA roadmap & timelines.", to: "/industries/cosmetics/mocra-compliance-usa-cosmetics" },
      { title: "California Cosmetics Rules", desc: "CSCP, Prop 65, Toxic-Free Act & CARB VOC rules.", to: "/industries/cosmetics/california-cosmetics-regulatory-compliance" },
      { title: "CPSR & Safety Substantiation", desc: "Toxicological proof meeting Sec. 608 standards.", to: "/industries/cosmetics/cpsr-safety-assessment" },
      { title: "Label & Claims Review", desc: "Audit FPLA dual units, US INCI & drug claims.", to: "/industries/cosmetics/cosmetic-label-review" },
    ],
    ctaTitle: "Simplify US FDA MoCRA & Foreign Facility Representation",
    ctaSubtitle: "Coordinate US Agent duties, FEI/SPL filings, safety dossiers, and adverse event monitoring.",
  },

  "change-of-responsible-person": {
    slug: "change-of-responsible-person",
    heroVariant: "editorial-centered",
    visualKey: "qms",
    eyebrow: "Seamless Regulatory Transition",
    h1: "Change of Responsible Person (RP) for Cosmetics",
    subtitle: "Transition Existing EU & UK Product Portfolios Smoothly With Pragmatic Sample-Based Audits",
    heroSummary:
      "Switching your EU or UK Responsible Person from a distributor or legacy provider does not require halting sales or re-auditing every SKU from zero. NKB Regovanta uses a pragmatic sample-based audit strategy to review your existing PIFs, transfer CPNP/SCPN custody cleanly, and schedule future label updates.",
    breadcrumbLabel: "Change of Responsible Person",
    parentBreadcrumb: { label: "Responsible Person", to: "/industries/cosmetics/responsible-person" },
    highlightsBar: [
      { value: "Sample Audit", label: "Avoid Full-Portfolio Cost Bloat" },
      { value: "Zero Downtime", label: "No Sales Interruption During Transfer" },
      { value: "CPNP + SCPN", label: "Clean Electronic Portal Handover" },
      { value: "Ongoing Watch", label: "Continuous Annex Alert Protection" },
    ],
    introSection: {
      eyebrow: "Why Brands Switch Their Responsible Person",
      heading: "Regain Commercial Freedom Without Costly Re-Testing",
      paragraphs: [
        "Cosmetic brands frequently decide to change their EU or UK Responsible Person when expanding beyond an exclusive launch distributor, consolidating multi-country filings under one roof, or seeking responsive toxicological support as Annex II-VI bans accelerate.",
        "Rather than charging unnecessary systematic re-evaluations across dozens of already-compliant SKUs, NKB Regovanta audits a carefully selected representative sample of your English Product Information Files (PIFs) to verify quality, flag critical gaps, transfer CPNP/SCPN notifications, and agree on practical timelines for updating packaging addresses on future print runs.",
      ],
      checklistHeading: "Why Our Pragmatic RP Transition Works",
      checklistItems: [
        "Pragmatic sample-based audit minimizing transition fees and turnaround",
        "Checks covering PIF structure, CPSR validity, labels, claims & formula compliance",
        "Clean CPNP / UK SCPN transfer without interrupting customs or retail supply",
        "Flexible scheduled timeline for rotating old distributor address stock out",
        "Immediate onboarding onto continuous regulatory & Annex monitoring",
      ],
    },
    interactiveShowcase: {
      eyebrow: "3-Stage RP Transfer Process",
      heading: "How Transitioning Your Responsible Person Works",
      subheading: "Fast, cost-conscious handover keeping your products continuously compliant on European and British shelves.",
      steps: [
        {
          tag: "Step 01 · Representative Audit",
          title: "Sampled English PIF & Appendix Audit",
          summary: "Evaluate selected hero Product Information Files rather than charging full reviews per SKU.",
          details:
            "Our regulatory experts inspect complete English PIFs (including CPSR Part A/B, lab appendices, artwork, and CPNP records) for a focused portfolio subset - validating formula compliance, claim substantiation, and assessor quality quickly.",
          bullets: [
            "Product Information File & Annex I CPSR quality inspection",
            "Formula compliance verification against latest Omnibus bans",
            "Primary & secondary label / claims review",
          ],
          outputLabel: "Step 01 Output: Concise Audit Results & Gap Summary",
        },
        {
          tag: "Step 02 · Actionable Findings",
          title: "Audit Review & Practical Remediation Plan",
          summary: "Receive clear pass/remediation findings distinguishing urgent safety fixes from routine updates.",
          details:
            "If the sample audit highlights outdated allergen declarations, missing GMP attestations, or an upcoming CMR ban (such as D4/D5 or Retinol), we prioritize clear corrective steps so your transferred portfolio stays watertight during authority inspections.",
          bullets: [
            "Clear separation of critical vs cosmetic-update actions",
            "Transparent quotation for any legacy CPSR/PIF upgrades needed",
            "Written RP Mandate transition agreement executed",
          ],
          outputLabel: "Step 02 Output: Transition Approval & Mandate Sign-Off",
        },
        {
          tag: "Step 03 · Handover & Address Rollover",
          title: "CPNP / SCPN Portal Transfer & Label Timeline",
          summary: "Take over electronic notifications officially while phasing in your new RP address on future print runs.",
          details:
            "Once audited, we coordinate formal CPNP / SCPN Responsible Person transfer, index all historical PIFs inside your central regulatory repository, and align an orderly timeline for updating the RP address on upcoming packaging reprints.",
          bullets: [
            "Official CPNP & UK SCPN portal Responsible Person update",
            "Continuous monitoring active immediately from Day 1",
            "Practical sell-through window planned for existing printed boxes",
          ],
          outputLabel: "Result: Seamless Multi-Distributor Continuity Active",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "What Changes When You Switch",
      heading: "Benefits Unlocked Immediately Upon Transfer",
      description: "Move away from reactive compliance toward centralized, distributor-independent stewardship.",
      items: [
        {
          tag: "Independence",
          title: "Multi-Distributor Commercial Freedom",
          desc: "Onboard new European or British retailers and wholesalers immediately without asking a former distributor for PIF access.",
        },
        {
          tag: "Proactive Alerts",
          title: "Continuous Formula Screening",
          desc: "Every active formulation receives ongoing monitoring for SCCS opinions, Omnibus bans, and UK SAG-CS divergences.",
        },
        {
          tag: "Unified Portal",
          title: "EU & UK Custody Together",
          desc: "Keep both your EU Responsible Person and UK Responsible Person obligations coordinated under one team.",
          to: "/industries/cosmetics/eu-responsible-person",
          linkLabel: "Explore EU RP Duties",
        },
      ],
    },
    faqs: [
      {
        q: "Do we have to stop selling or pull stock from stores while changing our Responsible Person?",
        a: "No. When managed cleanly, portal transfers and RP mandate updates occur seamlessly behind the scenes, and packaging address updates are phased onto your next scheduled print run.",
      },
      {
        q: "How long does the Responsible Person transfer take?",
        a: "Timelines depend on SKU count and existing English PIF completeness, but sample-based auditing keeps reviews lean and typically completes within 1 to 3 weeks.",
      },
    ],
    relatedServices: [
      { title: "EU Responsible Person", desc: "Continuous Article 4/5 governance in the EU-27.", to: "/industries/cosmetics/eu-responsible-person" },
      { title: "UK Responsible Person", desc: "Post-Brexit OPSS & SCPN coverage in Great Britain.", to: "/industries/cosmetics/uk-responsible-person" },
      { title: "Regulatory Due Diligence", desc: "Audit target cosmetic brands prior to M&A.", to: "/industries/cosmetics/regulatory-due-diligence" },
      { title: "Product Information File (PIF)", desc: "Ensure every transferred file meets Article 11.", to: "/industries/cosmetics/pif-and-product-notifications" },
    ],
    ctaTitle: "Transition Your Responsible Person Without Sales Disruption",
    ctaSubtitle: "Book a pragmatic sample PIF audit and unlock independent EU & UK continuity.",
  },

  "cosmetics-certifications": {
    slug: "cosmetics-certifications",
    heroVariant: "clean-split",
    visualKey: "label",
    eyebrow: "Independent Clean-Beauty & Ethical Verification",
    h1: "Cosmetics Certifications: Vegan, Natural & Organic, GMO-Free, Gluten & Soy-Free",
    subtitle: "Science-Backed, Document-Based Third-Party Verification Strengthening Consumer Trust & Retail Credibility",
    heroSummary:
      "Modern beauty consumers demand verifiable proof behind ethical and clean claims. NKB Regovanta provides rigorous, document-based certifications - evaluating formulas, raw-material origin, and processing controls against ISO 16128, Vegan criteria, EU GMO rules, and allergen thresholds without redundant lab testing.",
    breadcrumbLabel: "Cosmetics Certifications",
    highlightsBar: [
      { value: "4 Seals", label: "Vegan, Natural/Organic, GMO, Gluten/Soy" },
      { value: "Doc-Based", label: "No Sample Shipping or Physical Tests" },
      { value: "ISO 16128", label: "Natural & Organic Origin Scoring" },
      { value: "2 - 4 Weeks", label: "Faster When Paired With CPSR" },
    ],
    introSection: {
      eyebrow: "Credibility Over Self-Declarations",
      heading: "Why Third-Party Verified Certifications Win Shelf Space",
      paragraphs: [
        "While cosmetic certifications are voluntary by statute, regulators increasingly challenge unverified 'clean', 'natural', 'vegan', or 'free-from' marketing under misleading-claims laws - and specialty pharmacies, eco-retailers, and conscious buyers look for independent scientific validation rather than self-awarded icons.",
        "Unlike laboratory testing houses that charge per-batch assay fees, our certifications rely on an in-depth regulatory evaluation of full formula percentages, supplier technical questionnaires, processing methods, and manufacturing hygiene controls. If we already handle your Safety Assessment, most required documents are already in hand.",
      ],
      checklistHeading: "Four Strategic Advantages of Certified Claims",
      checklistItems: [
        "Clarity for consumers seeking genuine Vegan, Natural, or allergen-safe care",
        "Long-term customer trust & loyalty backed by independent review",
        "Legal claims defensibility under EU Reg 655/2013 & UK/US truth-in-advertising",
        "Expanded access to pharmacies, clean-beauty retailers & specialty channels",
      ],
    },
    interactiveShowcase: {
      eyebrow: "3-Step Documentary Audit Process",
      heading: "How NKB Regovanta Certification Works",
      subheading: "Transparent, sample-free qualification built directly on raw-material and formulation evidence.",
      steps: [
        {
          tag: "Step 01 · Documentation Intake",
          title: "Submit Formulation & Supplier Declarations",
          summary: "Share quantitative recipe data, raw-material specifications, and manufacturing method outlines.",
          details:
            "Our team guides you on selecting the exact certification seals aligned with your formulation architecture and target consumer segments, collecting only essential raw-material traceability sheets (already pre-indexed if we manage your CPSR).",
          bullets: [
            "Qualitative & quantitative recipe review",
            "Raw-material origin, solvent & processing-aid questionnaires",
            "Manufacturing hygiene & cross-contamination statements",
          ],
          outputLabel: "Step 01: Complete Traceability File Assembled",
        },
        {
          tag: "Step 02 · Criteria Verification",
          title: "Quantitative Calculation & Supply-Chain Scrutiny",
          summary: "Verify strict thresholds - from ISO 16128 origin indices to <20 ppm gluten and zero animal inputs.",
          details:
            "Our regulatory chemists calculate exact Natural/Organic percentages under ISO 16128, audit every pigment/additive for hidden animal origins (e.g., carmine, lanolin, beeswax), check EU 1829/2003 GMO exclusions, or quantify trace gluten/soy exposure.",
          bullets: [
            "ISO 16128 formula percentage modeling",
            "Hidden animal & GMO DNA screening",
            "Actionable reformulation tips if an ingredient falls short",
          ],
          outputLabel: "Step 02: Signed Evaluation & Compliance Verdict",
        },
        {
          tag: "Step 03 · Certification Award",
          title: "Signed Certificate & Packaging Seal Permission",
          summary: "Receive formal certificates and packaging seal rights valid as long as your formula stays unchanged.",
          details:
            "Once approved, you receive an official signed compliance certificate alongside high-resolution seal artwork licensed for packaging cartons, product pages, and promotional campaigns worldwide.",
          bullets: [
            "Formal signed product certification certificate",
            "Global recognition valid across international markets",
            "Continuous validity while formulation remains unchanged",
          ],
          outputLabel: "Output: Signed Certificate & Packaging Seal Authorization",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Explore Each Certification Standard",
      heading: "Dedicated Certification Programs",
      description: "Inspect detailed qualification thresholds and disqualifying ingredients for each seal.",
      items: [
        {
          tag: "Animal Ethics",
          title: "Vegan Certification",
          desc: "Verifies zero animal-derived ingredients (carmine, beeswax, lanolin, animal squalane), zero animal testing, and cross-contamination controls.",
          to: "/industries/cosmetics/vegan-certification",
          linkLabel: "Learn more about Vegan",
        },
        {
          tag: "ISO 16128",
          title: "Natural & Organic Certification",
          desc: "Scientific scoring certifying >=90% natural-origin ingredients (Natural) or >=95% certified organic natural share (Organic).",
          to: "/industries/cosmetics/natural-and-organic-certifications",
          linkLabel: "Learn more about Natural & Organic",
        },
        {
          tag: "Supply Integrity",
          title: "GMO-Free Certification",
          desc: "Documented verification aligned with Regulation EC No 1829/2003 & Directive 2001/18 confirming zero genetic engineering.",
          to: "/industries/cosmetics/gmo-free-certification",
          linkLabel: "Learn more about GMO-Free",
        },
        {
          tag: "Allergen Sensitivity",
          title: "Gluten-Free & Soy-Free Certification",
          desc: "Quantifies total gluten (<20 ppm) and verifies complete absence of soy proteins - essential for lip, oral, and facial care.",
          to: "/industries/cosmetics/gluten-free-and-soy-free-certifications",
          linkLabel: "Learn more about Gluten & Soy-Free",
        },
      ],
    },
    faqs: [
      {
        q: "Does certification require sending physical product samples for lab testing?",
        a: "No. All NKB Regovanta cosmetic certifications are strictly documentary evaluations based on quantitative compositions, raw-material supplier declarations, and manufacturing hygiene data - making turnaround faster and avoiding shipping or test fees.",
      },
      {
        q: "How long does the certification process take?",
        a: "For new standalone products with complete supplier data, certification typically finishes in 2 to 4 weeks. For products already safety-assessed by NKB Regovanta, certification can complete in just a few business days.",
      },
    ],
    relatedServices: [
      { title: "Vegan Certification", desc: "Criteria & common hidden animal-derived ingredients.", to: "/industries/cosmetics/vegan-certification" },
      { title: "Natural & Organic (ISO 16128)", desc: "Quantitative Natural & Organic threshold rules.", to: "/industries/cosmetics/natural-and-organic-certifications" },
      { title: "GMO-Free Certification", desc: "EU 1829/2003 & Directive 2001/18 standards.", to: "/industries/cosmetics/gmo-free-certification" },
      { title: "Label & Claims Review", desc: "Ensure pack seals & claims comply with law.", to: "/industries/cosmetics/cosmetic-label-review" },
    ],
    ctaTitle: "Verify Clean-Beauty & Ethical Claims With Scientific Rigor",
    ctaSubtitle: "Earn transparent third-party certification without sample shipping or lab bottlenecks.",
  },

  "vegan-certification": {
    slug: "vegan-certification",
    heroVariant: "navy-split",
    visualKey: "cosmetics",
    eyebrow: "Cosmetics Certifications · Animal Ethics",
    h1: "Vegan Certification for Cosmetics & Personal Care",
    subtitle: "Supply-Chain Audits Confirming Zero Animal-Derived Ingredients, Zero Animal Testing & Clean Processing",
    heroSummary:
      "Conscious beauty shoppers scrutinize 'vegan' icons closely - and hidden animal byproducts like carmine, beeswax, lanolin, or animal-sourced squalane frequently trip up brands. NKB Regovanta certifies vegan formulations through rigorous raw-material and hygiene documentation.",
    breadcrumbLabel: "Vegan Certification",
    parentBreadcrumb: { label: "Certifications", to: "/industries/cosmetics/cosmetics-certifications" },
    highlightsBar: [
      { value: "4 Criteria", label: "Ingredients, Testing, GMO & Hygiene" },
      { value: "Zero Samples", label: "100% Document-Based Audit" },
      { value: "Supply Trace", label: "Hidden Byproduct Screening" },
      { value: "Global Seal", label: "Valid Worldwide on Pack & Web" },
    ],
    introSection: {
      eyebrow: "4 Essential Vegan Standards",
      heading: "What Makes a Cosmetic Product Truly Vegan?",
      paragraphs: [
        "Claiming 'Vegan' accurately requires tracing far deeper than the top-level INCI name. Ingredients like glycerin, squalane, stearic acid, collagen, or keratin can originate either from plants/biotechnology or from animal slaughterhouses and dairy/bee harvesting.",
        "Modeled on respected international vegan criteria, our documentary certification checks raw material origin, processing aids, GMO animal-gene bans, non-animal testing proof across all supply tiers, and manufacturing line cleaning controls.",
      ],
      checklistHeading: "Four Mandatory Vegan Qualification Pillars",
      checklistItems: [
        "Zero animal-derived ingredients (e.g., honey, milk, beeswax, lanolin, carmine)",
        "Zero animal testing on raw materials or finished products across supply chain",
        "Zero GMOs containing animal DNA or animal-derived expression systems",
        "Clean manufacturing practices preventing line cross-contamination with animal stock",
      ],
    },
    interactiveShowcase: {
      eyebrow: "Hidden Trap Detection",
      heading: "How Our Chemists Audit Vegan Formulation Integrity",
      subheading: "Uncover hidden animal-origin ingredients and validate plant/synthetic alternatives before artwork printing.",
      steps: [
        {
          tag: "Check 01",
          title: "Disqualifying Animal Ingredients & Dual-Origin Actives",
          summary: "Flag carmine CI 75740, beeswax, lanolin, honey, propolis, dairy proteins, collagen, keratin & tallow.",
          details:
            "Every substance in your formula - including solvents, colorants, and fragrance isolates - is audited for origin. Where ingredients can have both botanical and animal sources (such as glycerin or squalane), we secure signed supplier origin letters.",
          bullets: [
            "Carmine (CI 75740) cochineal pigment replacement checks",
            "Honey, beeswax, lanolin & donkey-milk exclusion",
            "Plant-origin verification for collagen, keratin, squalane & glycerin",
          ],
          outputLabel: "Audit 01: Origin Traceability Verified",
        },
        {
          tag: "Check 02",
          title: "Non-Animal Testing & Clean GMP Hygiene Confirmation",
          summary: "Ensure no ingredient or finished SKU relied on animal testing and shared lines follow sanitation protocols.",
          details:
            "Our audit verifies supplier declarations confirming Article 18 style cruelty-free sourcing alongside manufacturing SOPs showing dedicated clean-downs if the plant also runs non-vegan batches.",
          bullets: [
            "Finished-product & raw-material non-animal testing declarations",
            "Prohibition of GMOs incorporating animal genetic material",
            "Cross-contamination prevention verification inside ISO 22716 GMP",
          ],
          outputLabel: "Audit 02: Cruelty-Free & Clean-Line Cleared",
        },
        {
          tag: "Check 03",
          title: "Vegan Certificate Issuance or Modification Roadmap",
          summary: "Receive your signed certificate and seal rights - or targeted substitution advice if a material fails.",
          details:
            "Qualified SKUs receive an official signed Vegan Certificate plus seal rights for labels and e-commerce. If any material falls short, our report outlines exact vegan-compliant ingredient swaps.",
          bullets: [
            "Signed NKB Regovanta Vegan Certification Certificate",
            "Permission to display certification seal on packs & websites",
            "Valid indefinitely unless formulation or raw supplier changes",
          ],
          outputLabel: "Output: Official Vegan Certificate & Seal License",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Common Animal-Origin Ingredients to Replace",
      heading: "Frequent Vegan Disqualifiers We Catch Early",
      description: "Verify supplier declarations for these high-scrutiny beauty ingredients.",
      items: [
        { tag: "Colorants", title: "Carmine (CI 75740) & Guanine", desc: "Insect-derived crimson dyes and fish-scale shimmer - replaceable with mineral iron oxides, FD&C/D&C lakes, or synthetic mica." },
        { tag: "Emollients & Waxes", title: "Beeswax, Lanolin & Animal Squalane", desc: "Beehive waxes and sheep-wool grease - replaceable with candelilla, carnauba, shea, or olive/sugarcane squalane." },
        { tag: "Actives & Humectants", title: "Marine Collagen, Keratin & Glycerin", desc: "Often animal-harvested unless documented specifically as fermented, yeast-derived, or purely botanical." },
      ],
    },
    faqs: [
      {
        q: "What happens if one ingredient turns out not to be vegan during the review?",
        a: "Instead of simply failing the product, our chemists issue a clear report flagging the specific raw material and identifying compliant botanical or synthetic substitutes.",
      },
      {
        q: "Can we get fast-track Vegan certification if you already manage our EU CPSR?",
        a: "Yes. Most raw-material specifications and non-animal declarations are already on file, significantly accelerating certificate issuance.",
      },
    ],
    relatedServices: [
      { title: "All Cosmetics Certifications", desc: "Explore all 4 documentary clean-beauty seals.", to: "/industries/cosmetics/cosmetics-certifications" },
      { title: "Natural & Organic (ISO 16128)", desc: "Pair Vegan status with verified Natural % scores.", to: "/industries/cosmetics/natural-and-organic-certifications" },
      { title: "GMO-Free Certification", desc: "Confirm zero genetically modified raw materials.", to: "/industries/cosmetics/gmo-free-certification" },
      { title: "Label & Claims Review", desc: "Ensure Vegan claims match global advertising laws.", to: "/industries/cosmetics/cosmetic-label-review" },
    ],
    ctaTitle: "Prove Your Vegan Commitment With Verified Documentation",
    ctaSubtitle: "Stand out credibly in conscious beauty channels without sample shipping.",
  },

  "natural-and-organic-certifications": {
    slug: "natural-and-organic-certifications",
    heroVariant: "clean-split",
    visualKey: "formula",
    eyebrow: "ISO 16128 Clean Beauty Standards",
    h1: "Natural & Organic Cosmetic Certifications",
    subtitle: "Quantitative ISO 16128 Natural Origin Calculations & Strict Organic Percentage Verification",
    heroSummary:
      "Consumers and regulators closely scrutinize vague 'natural' or 'organic' promises. NKB Regovanta calculates exact formula composition indices under ISO 16128 and EU organic guidance based solely on verified raw-material documentation.",
    breadcrumbLabel: "Natural & Organic Certification",
    parentBreadcrumb: { label: "Certifications", to: "/industries/cosmetics/cosmetics-certifications" },
    highlightsBar: [
      { value: ">= 90%", label: "Natural Origin Threshold" },
      { value: ">= 95%", label: "Organic of Natural Ingredients" },
      { value: "ISO 16128", label: "Global Calculation Methodology" },
      { value: "No Samples", label: "100% Document-Based Audit" },
    ],
    introSection: {
      eyebrow: "Scientific Rigor Over Greenwashing",
      heading: "Defensible Natural & Organic Criteria at a Glance",
      paragraphs: [
        "Calling a skincare product 'natural' or 'organic' without documented quantitative math violates anti-greenwashing enforcement across Europe, the UK, and North America. Global frameworks - led by ISO 16128 guidelines - define precise mathematical distinctions between Natural ingredients, Naturally Derived substances, Non-Natural synthetics, and Certified Organic fractions.",
        "Our chemists evaluate raw-material documentation (solvent origins, processing chemistry, organic farm certificates) across 100% of your formula - delivering precise Natural and Organic scores without physical sample testing.",
      ],
      checklistHeading: "Key Thresholds Applied in Certification",
      checklistItems: [
        "Natural Certification: Minimum 90% ingredients of natural origin (ISO 16128)",
        "Organic Certification: Minimum 95% of natural ingredients must be certified organic",
        "Leave-On Organic Minimum: At least 20% of the total product formula must be organic",
        "Rinse-Off / Non-Emulsified Aqueous (>80% minerals): >10% total organic content",
        "Alignment with EU guidance for clear, non-misleading organic cosmetic labelling",
      ],
    },
    interactiveShowcase: {
      eyebrow: "ISO 16128 Scoring Breakdown",
      heading: "Natural vs. Organic Certification Thresholds",
      subheading: "Compare qualification requirements and exact deliverables issued for packaging claims.",
      steps: [
        {
          tag: "Track A · ISO 16128",
          title: "Natural Origin Certification (>= 90%)",
          summary: "Verify each ingredient's Natural Index (NI) and Natural Origin Index (NOI) including water and botanicals.",
          details:
            "Every ingredient's botanical, mineral, water, or petrochemical origin is scored strictly under ISO 16128 Part 1 & Part 2 rules. A product achieves Natural Certification when at least 90% of the total formulation originates naturally with complete supplier traceability.",
          bullets: [
            "Ingredient-by-ingredient Natural & Natural Origin Index scoring",
            "Processing-method & solvent-origin transparency",
            "Clear modification suggestions if currently below 90%",
          ],
          outputLabel: "Threshold: Minimum 90% Natural Origin Verified",
        },
        {
          tag: "Track B · Strict Organic",
          title: "Organic Cosmetic Certification (95% / 20% / 10%)",
          summary: "Audit certified organic certificates across botanicals alongside total-formula organic minimums.",
          details:
            "Organic status carries even tighter thresholds: at least 95% of all natural-origin ingredients must hold valid organic certification, and the total finished formula must contain at least 20% certified organic weight (>10% for rinse-off or high-mineral aqueous formulas).",
          bullets: [
            "At least 95% of natural ingredients certified organic",
            "Minimum 20% total organic weight (leave-on emulsions & oils)",
            ">10% total organic threshold for rinse-off / >80% mineral formulas",
          ],
          outputLabel: "Threshold: Strict ISO & EU Organic Alignment",
        },
        {
          tag: "Deliverables",
          title: "Signed Certificate & Packaging Seal Rights",
          summary: "Receive a signed document and official certification seal valid as long as your recipe remains fixed.",
          details:
            "Once approved, display verified percentages and NKB Regovanta Natural or Organic seal marks cleanly on cartons and digital storefronts - reinforcing buyer confidence across specialty eco-retailers.",
          bullets: [
            "Signed Natural or Organic Certification document",
            "Official seal license for cartons & e-commerce",
            "Fast-tracked if we already maintain your CPSR dossier",
          ],
          outputLabel: "Output: ISO 16128 Certificate & Seal",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Why Documented Certification Wins",
      heading: "Defend Your Clean-Beauty Positioning Globally",
      description: "Combine verified ISO 16128 metrics with compliant marketing claims.",
      items: [
        { tag: "Standard", title: "Recognized ISO 16128 Basis", desc: "Globally accepted mathematical definitions trusted by European, UK, US, and APAC buyers." },
        { tag: "Anti-Greenwashing", title: "Verified Beyond Self-Claims", desc: "Independent third-party verification backs sustainability claims during authority audits." },
        { tag: "Integrated", title: "Fast Reuse With Your PIF", desc: "Zero duplicated data collection if raw-material sheets are already indexed inside your safety file." },
      ],
    },
    faqs: [
      {
        q: "Does water count toward the Natural percentage under ISO 16128?",
        a: "Yes - in-situ and formulation water is accounted for cleanly according to ISO 16128 definitions, alongside botanical extracts, minerals, and naturally derived surfactants.",
      },
      {
        q: "What if our product falls slightly below 90% natural origin?",
        a: "Our experts issue a detailed breakdown showing which synthetic emulsifiers, preservatives, or silicones pull the index down so your lab can swap them efficiently.",
      },
    ],
    relatedServices: [
      { title: "All Cosmetics Certifications", desc: "Compare Vegan, Natural/Organic, GMO-Free & Allergen seals.", to: "/industries/cosmetics/cosmetics-certifications" },
      { title: "Vegan Certification", desc: "Pair ISO 16128 scores with animal-origin-free verification.", to: "/industries/cosmetics/vegan-certification" },
      { title: "GMO-Free Certification", desc: "Verify clean non-GMO botanical & bio-ferment inputs.", to: "/industries/cosmetics/gmo-free-certification" },
      { title: "Label & Claims Review", desc: "Ensure green claims satisfy EU 655/2013 & FTC Green Guides.", to: "/industries/cosmetics/cosmetic-label-review" },
    ],
    ctaTitle: "Verify Natural & Organic Claims Under ISO 16128",
    ctaSubtitle: "Protect brand trust with science-backed clean-beauty certification.",
  },

  "gmo-free-certification": {
    slug: "gmo-free-certification",
    heroVariant: "navy-split",
    visualKey: "toxicology",
    eyebrow: "Cosmetics Certifications · Clean Sourcing",
    h1: "GMO-Free Cosmetic Certification",
    subtitle: "Supplier Traceability Audits Aligned With Regulation (EC) No 1829/2003 & Directive 2001/18",
    heroSummary:
      "Plant-derived oils, starches, peptides, and biotech ferments are widespread in modern skincare - creating hidden GMO exposure. NKB Regovanta certifies cosmetic formulations as GMO-Free against European legislative definitions using documentary raw-material verification.",
    breadcrumbLabel: "GMO-Free Certification",
    parentBreadcrumb: { label: "Certifications", to: "/industries/cosmetics/cosmetics-certifications" },
    highlightsBar: [
      { value: "EC 1829/2003", label: "European GMO Legal Benchmark" },
      { value: "Dir. 2001/18", label: "Non-Modified Sourcing Standard" },
      { value: "3 Steps", label: "Doc Review to Signed Certificate" },
      { value: "100% Audit", label: "Ferments, Botanicals & Excipients" },
    ],
    introSection: {
      eyebrow: "Non-GMO Traceability Verification",
      heading: "Defending 'GMO-Free' Positioning With European Legal Definitions",
      paragraphs: [
        "Many everyday cosmetic ingredients - including corn starches, soy-derived tocopherols, xanthan gum, squalane, botanical oils, and bio-fermented peptides - carry material risk of originating from genetically modified crops or recombinant organisms.",
        "NKB Regovanta audits every raw material specification and manufacturing pathway strictly against Regulation (EC) No 1829/2003 and Directive EC No 2001/18, verifying that no genetic modification involving recombinant nucleic acid techniques or unnatural cell fusion occurred.",
      ],
      checklistHeading: "Criteria Required for GMO-Free Status",
      checklistItems: [
        "Zero use of recombinant nucleic acid techniques across ingredient origin",
        "Zero direct introduction of heritable material prepared outside the organism",
        "Zero cell fusion creating non-natural genetic combinations",
        "Full supplier traceability declarations on botanical, biotech & excipient sources",
      ],
    },
    interactiveShowcase: {
      eyebrow: "3-Stage GMO-Free Qualification",
      heading: "From Raw-Material Traceability to Official GMO-Free Seal",
      subheading: "Fast documentary review requiring zero laboratory animal or sample testing.",
      steps: [
        {
          tag: "Step 01",
          title: "Documentation Review Across All Raw Inputs",
          summary: "Collect and scrutinize supplier non-GMO statements, fermentation origins & botanical sources.",
          details:
            "We inspect raw material technical sheets and vendor declarations across every excipient, active, oil, starch, and biotech ferment inside your quantitative composition.",
          bullets: ["Plant-derived crop (soy/corn/rapeseed) checks", "Biotech & yeast/bacterial fermentation media checks", "Cross-alignment with existing PIF vendor declarations"],
          outputLabel: "Stage 01: Complete Sourcing Data Reviewed",
        },
        {
          tag: "Step 02",
          title: "Compliance Verification Against EU Directives",
          summary: "Confirm strict conformity with EC No 1829/2003 and Directive EC No 2001/18 criteria.",
          details:
            "Our regulatory specialists confirm that none of your ingredients or production methods rely on recombinant genetic techniques prohibited by European GMO statutes.",
          bullets: ["Verification of zero recombinant nucleic acids", "Verification of zero engineered cell fusion", "Flagging of any missing vendor GMO statements"],
          outputLabel: "Stage 02: Non-GMO Compliance Confirmed",
        },
        {
          tag: "Step 03",
          title: "Signed GMO-Free Certificate & Packaging Seal",
          summary: "Receive formal documentary certification and marketing seal authorization.",
          details:
            "Once validated, you receive a signed GMO-Free Certificate and permission to display the NKB GMO-Free seal across labels, packaging cartons, and online product listings - valid as long as the composition remains unchanged.",
          bullets: ["Signed official GMO-Free compliance certificate", "Packaging & digital marketing seal usage", "Ongoing validity unless formula changes"],
          outputLabel: "Output: Signed GMO-Free Certificate",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Key Clean-Beauty Advantages",
      heading: "Strengthen Brand Integrity With Third-Party Proof",
      description: "Reassure health-conscious shoppers seeking transparent agricultural sourcing.",
      items: [
        { tag: "EU Aligned", title: "Rigorous Statutory Basis", desc: "Anchored in Regulation EC No 1829/2003 and Directive 2001/18 rather than vague self-declared badges." },
        { tag: "Biotech Coverage", title: "Covers Plant & Bio-Ferments", desc: "Verifies not only crop oils like soybean/maize, but also hyaluronic acid, peptides, and thickeners." },
        { tag: "Bundled Speed", title: "Rapid Multi-Seal Certification", desc: "Easily bundled with Vegan, Natural/Organic, and Gluten/Soy-Free reviews in one submission." },
      ],
    },
    faqs: [
      {
        q: "Does GMO-Free certification stay valid if we change ingredient suppliers?",
        a: "The certification remains valid as long as your product's composition and vetted raw-material sourcing stay unchanged. Any reformulation or supplier swap triggers a quick reassessment.",
      },
      {
        q: "Which cosmetic ingredients carry the highest GMO risk?",
        a: "Derivatives of corn/maize (starches, polyols), soy (lecithin, tocopherols), canola/rapeseed, cottonseed, and biotechnology ferments (xanthan, enzymes, peptides) require clear supplier non-GMO attestations.",
      },
    ],
    relatedServices: [
      { title: "All Cosmetics Certifications", desc: "View the full clean-beauty certification suite.", to: "/industries/cosmetics/cosmetics-certifications" },
      { title: "Natural & Organic (ISO 16128)", desc: "Verify natural-origin and certified organic thresholds.", to: "/industries/cosmetics/natural-and-organic-certifications" },
      { title: "Vegan Certification", desc: "Guarantee zero animal-derived inputs or animal testing.", to: "/industries/cosmetics/vegan-certification" },
      { title: "Gluten-Free & Soy-Free", desc: "Protect sensitive skin, lip & oral care consumers.", to: "/industries/cosmetics/gluten-free-and-soy-free-certifications" },
    ],
    ctaTitle: "Demonstrate Clear GMO-Free Sourcing on Your Cosmetics",
    ctaSubtitle: "Earn transparent third-party GMO-Free certification quickly from existing supplier data.",
  },

  "gluten-free-and-soy-free-certifications": {
    slug: "gluten-free-and-soy-free-certifications",
    heroVariant: "editorial-centered",
    visualKey: "label",
    eyebrow: "Cosmetics Certifications · Sensitivity & Safety",
    h1: "Gluten-Free & Soy-Free Cosmetic Certifications",
    subtitle: "Quantitative <20 ppm Gluten Verification & Zero-Soy Supply Audits for Lip, Oral & Sensitive-Skin Products",
    heroSummary:
      "Consumers with celiac disease, wheat sensitivities, or soy allergies closely avoid hidden dietary allergens in products applied to lips, teeth, or delicate facial skin. NKB Regovanta certifies Gluten-Free (<20 ppm) and Soy-Free cosmetics through comprehensive documentary ingredient evaluation.",
    breadcrumbLabel: "Gluten-Free & Soy-Free",
    parentBreadcrumb: { label: "Certifications", to: "/industries/cosmetics/cosmetics-certifications" },
    highlightsBar: [
      { value: "< 20 ppm", label: "EC 41/2009 & FDA 21 CFR 101.91" },
      { value: "0% Soy", label: "Zero Soy Derivatives Verified" },
      { value: "Lip & Oral", label: "Highest Consumer Sensitivity Zones" },
      { value: "Signed Seal", label: "Packaging & Digital Trust Mark" },
    ],
    introSection: {
      eyebrow: "Targeted Allergy & Celiac Protection",
      heading: "Why Gluten-Free & Soy-Free Matters in Cosmetics",
      paragraphs: [
        "Hidden wheat proteins, hydrolyzed oat/barley extracts, soy lecithin, or tocopherols derived from soybean oil frequently appear inside lipsticks, lip balms, toothpastes, mouthwashes, and facial moisturizers - creating accidental ingestion exposure for sensitive buyers.",
        "Drawing on Regulation (EC) No 41/2009 and US FDA 21 CFR §101.91 thresholds (<20 ppm total gluten) alongside full raw-material soy traceability, our experts verify your formulations so brands can state allergen exclusions credibly.",
      ],
      checklistHeading: "Where These Certifications Deliver Maximum Impact",
      checklistItems: [
        "Oral care formulations (toothpastes, teeth-whitening gels, mouthwashes)",
        "Lip care & lip color (lipsticks, glosses, balms, overnight lip masks)",
        "Peri-oral skincare, facial cleansers & baby sensitivity lines",
        "Fast streamlined audit when paired with your safety assessment",
      ],
    },
    interactiveShowcase: {
      eyebrow: "Two Specialized Verification Tracks",
      heading: "How Gluten-Free and Soy-Free Audits Work",
      subheading: "Inspect quantitative thresholds, supplier declarations, and deliverables.",
      steps: [
        {
          tag: "Standard 01 · <20 ppm Benchmark",
          title: "Gluten-Free Certification (EC 41/2009 & 21 CFR 101.91)",
          summary: "Evaluate every raw material across the recipe to prove total gluten stays strictly under 20 ppm.",
          details:
            "Our regulatory chemists scrutinize grain-derived proteins, hydrolyzed wheat/barley/rye/oat extracts, Vitamin E carriers, and starch excipients - calculating worst-case trace gluten totals across the finished formulation.",
          bullets: [
            "Modeled on EC Reg 41/2009 & FDA 21 CFR 101.91 standards",
            "Quantitative <20 ppm threshold verification",
            "Verification of shared-line manufacturing allergen controls",
          ],
          outputLabel: "Verdict: Total Gluten Confirmed < 20 ppm",
        },
        {
          tag: "Standard 02 · Complete Absence",
          title: "Soy-Free Certification (Zero Soy Derivatives)",
          summary: "Audit botanical oils, emulsifiers (lecithin), phytosterols, and tocopherols to confirm zero soy inputs.",
          details:
            "Soybean derivatives often hide inside fragrance solvents, mixed tocopherols (Vitamin E), vegetable glycerides, and emulsifiers like lecithin. We audit supplier technical dossiers down to carrier oils.",
          bullets: [
            "Screening of mixed tocopherols, lecithin & glycine soja extracts",
            "Carrier-oil and hidden-excipient vendor attestation check",
            "Guarantee of zero soy protein or derivative presence",
          ],
          outputLabel: "Verdict: 100% Soy-Free Formula Confirmed",
        },
        {
          tag: "Deliverables",
          title: "Official Certificates & Valid Packaging Logos",
          summary: "Display trusted Gluten-Free and/or Soy-Free seals cleanly while your formula stays unchanged.",
          details:
            "Once approved, you receive official signed certificates plus logo usage rights for cartons, websites, and campaigns - already fast-tracked if NKB Regovanta holds your existing CPSR technical data.",
          bullets: [
            "Signed Gluten-Free and/or Soy-Free compliance certificate",
            "Packaging & storefront seal usage rights",
            "Re-validated efficiently upon any reformulation",
          ],
          outputLabel: "Output: Signed Allergen-Free Certificates & Seals",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "High-Sensitivity Categories",
      heading: "Priority Cosmetic Lines Seeking Allergen Seals",
      description: "Reassure buyers where cosmetic products contact mouth or mucosal tissues.",
      items: [
        { tag: "Oral Care", title: "Toothpastes & Mouthwashes", desc: "Products directly contacting oral mucosa where strict <20 ppm gluten and soy exclusion protects celiac consumers." },
        { tag: "Lip Products", title: "Lipsticks, Balms & Glosses", desc: "Everyday peri-oral ingestion exposure makes certified allergen-free labels a powerful differentiator." },
        { tag: "Peri-Oral & Sensitive", title: "Facial Skincare & Baby Lines", desc: "Reassure eczema-prone, allergy-sensitive, and pediatric households with independently audited packaging." },
      ],
    },
    faqs: [
      {
        q: "Can a product obtain both Gluten-Free and Soy-Free certification together?",
        a: "Yes. Both criteria can be evaluated together in one documentary review, issuing separate or combined certificates and seal rights.",
      },
      {
        q: "Does this check Vitamin E (Tocopherol) and emulsifiers like Lecithin?",
        a: "Yes. Because Vitamin E (Tocopherol) and Lecithin are frequently manufactured from soybean oil, our review specifically audits supplier origin sheets to confirm sunflower, rapeseed, or synthetic non-soy origins.",
      },
    ],
    relatedServices: [
      { title: "All Cosmetics Certifications", desc: "Explore Vegan, Natural/Organic & GMO-Free seals.", to: "/industries/cosmetics/cosmetics-certifications" },
      { title: "Vegan Certification", desc: "Combine allergen-free claims with animal-ethics certification.", to: "/industries/cosmetics/vegan-certification" },
      { title: "Ingredient & Toxicology Review", desc: "Deep-dive safety profiling for sensitive-skin actives.", to: "/industries/cosmetics/cosmetic-ingredient-review" },
      { title: "Label & Claims Review", desc: "Verify allergen-free pack wording across markets.", to: "/industries/cosmetics/cosmetic-label-review" },
    ],
    ctaTitle: "Certify Gluten-Free & Soy-Free Status for Sensitive Categories",
    ctaSubtitle: "Protect consumer trust in lip, oral, and facial skincare with transparent audits.",
  },
} satisfies Record<string, CosmeticServicePageData>;
