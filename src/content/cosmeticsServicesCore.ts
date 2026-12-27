import type { CosmeticServicePageData } from "@/components/site/CosmeticServiceLayout";

export const COSMETICS_CORE_SERVICES = {
  "cosmetic-formula-review": {
    slug: "cosmetic-formula-review",
    heroVariant: "clean-split",
    visualKey: "formula",
    eyebrow: "Cosmetics Formulation Compliance",
    h1: "Cosmetic Formula Review & Global Formula Check Services",
    subtitle: "INCI Screening, Ingredient Concentration Checks, Impurities Analysis & Multi-Market Formula Clearance",
    heroSummary:
      "Confirm your cosmetic formulation can be sold legally in every target market before investing in testing or print runs. NKB Regovanta provides both rapid preliminary INCI screenings (Global Formula Check) and exhaustive raw-material compliance verdicts (Global Formula Review) across 16+ jurisdictions simultaneously.",
    breadcrumbLabel: "Formula Review",
    highlightsBar: [
      { value: "2 Tiers", label: "Global Check vs Full Review" },
      { value: "16+ Markets", label: "Simultaneous Multi-Country Audit" },
      { value: "100% INCI", label: "Trade Name to Quantitative Mix" },
      { value: "MoS Check", label: "Early Toxicological Safety Margin" },
    ],
    introSection: {
      eyebrow: "Step 01 of Global Cosmetic Compliance",
      heading: "Two Levels of Formulation Evaluation Tailored to Your Stage",
      paragraphs: [
        "Every cosmetic market enforces distinct prohibited substance lists, maximum active limits, colorant numbers, preservative approvals, and purity specifications. Checking a formula after artwork is printed or inventory is shipped leads to costly reformulations and port holds.",
        "To match both early R&D feasibility and final pre-launch sign-off, NKB Regovanta offers two clearly defined scopes: the Global Formula Check (fast non-exhaustive screening built from your INCI composition) and the Full Global Formula Review (a definitive compliance and raw-material verification required as the prerequisite to a signed CPSR, PIF, or regional notification).",
      ],
      checklistHeading: "Regions Covered Simultaneously",
      checklistItems: [
        "European Union (Regulation EC 1223/2009 Annexes II-VI & IFRA)",
        "United Kingdom (UK Cosmetics Regulation Schedule 34)",
        "United States Federal (21 CFR, Color Additives & MoCRA)",
        "Canada (Health Canada Cosmetic Ingredient Hotlist)",
        "China (IECIC & Safety and Technical Standards)",
        "India (BIS IS 4707), Japan, South Korea, Taiwan, ASEAN & Australia",
        "GCC (GSO 1943:2024), Brazil (ANVISA) & Andean Community (CAN)",
      ],
      callout: {
        title: "Key Distinction: Global Formula Check vs. Full Formula Review",
        text: "A Global Formula Check evaluates only INCI names and percentages as a fast R&D red-flag screen without raw-material dossier verification. A Full Formula Review inspects trade names, SDS/TDS specs, allergen sheets, impurities, and laboratory data to certify formal market compliance.",
      },
    },
    interactiveShowcase: {
      eyebrow: "Inside the Verification Workflow",
      heading: "How Our Regulatory Chemists Clear Your Formula",
      subheading: "Follow each checkpoint our toxicology and formulation experts execute from R&D screening to final INCI generation.",
      steps: [
        {
          tag: "Option A · Early R&D Screening",
          title: "Global Formula Check (INCI-Level Screen)",
          summary: "Rapid compatibility determination across priority regions based on INCI names and weight percentages.",
          details:
            "Ideal during early formulation selection or market-expansion scoping, our Global Formula Check screens every declared INCI substance against banned lists, concentration ceilings, and preliminary Margin of Safety (MoS) bounds in each target territory.",
          bullets: [
            "Screening against target market bans and restricted substance Annexes",
            "Preliminary Margin of Safety (MoS) calculation per ingredient",
            "Identification of potential reformulation flags across EU, UK, US, Canada & APAC",
            "Fast feasibility verdict before requesting full supplier dossiers",
          ],
          outputLabel: "Output: Preliminary Formula Compatibility Report",
        },
        {
          tag: "Option B · Registration Prerequisite",
          title: "Full Global Formula Review (Raw Material Audit)",
          summary: "Definitive legal and safety conclusion examining trade names, impurities, allergens, and full supplier documentation.",
          details:
            "Required before drafting CPSRs, Product Information Files, or portal notifications. Our experts dissect the 100% raw-material composition, trace impurities (heavy metals, 1,4-dioxane, nitrosamines), nanomaterials, and finished-product stability/micro data.",
          bullets: [
            "Quantitative composition breakdown by raw-material trade names",
            "Impurities, allergen report & nanomaterial compliance verification",
            "Validation of SDS, TDS, IFRA 51st Amendment & Certificate of Analysis",
            "Generation of the compliant Final Ingredients List (FIL)",
          ],
          outputLabel: "Output: Final Compliance Report & Master INCI List",
        },
        {
          tag: "Step 03 · Cross-Market Harmonization",
          title: "Restriction Mapping & Mandatory Warnings",
          summary: "Prevent formulation silos by identifying minor percentage adjustments that unlock one master global formula.",
          details:
            "Where an ultraviolet filter, preservative, retinol percentage, or color pigment faces conflicting national limits (e.g., EU Annex IV CI dye vs US batch-certified colorant), we map exact delta adjustments and draft required Annex warning statements.",
          bullets: [
            "Unified global INCI order list reconciliation",
            "Colorant & preservative delta matrix across US, EU, APAC & LATAM",
            "Exact statutory consumer warning & condition-of-use text",
            "Finished-product stability & PET test validation",
          ],
          outputLabel: "Output: Global Restriction & Labeling Brief",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "What Every Report Delivers",
      heading: "Deliverables Inside Your Formula Review Package",
      description: "Clear, actionable scientific findings structured so chemists, suppliers, and designers know every adjustment needed before manufacture.",
      items: [
        {
          tag: "Deliverable 01",
          title: "Ingredient Bans & Cap Verdict",
          desc: "Line-by-line clearance status showing permitted vs restricted concentrations under EU Annexes, US 21 CFR, Health Canada Hotlist, China IECIC, and ASEAN/GSO lists.",
        },
        {
          tag: "Deliverable 02",
          title: "Raw Material Data Validation",
          desc: "Verification of supplier Safety Data Sheets, Technical Data Sheets, IFRA certificates, allergen declarations, and impurity limits (Pb, As, Cd, Hg).",
        },
        {
          tag: "Deliverable 03",
          title: "Final Ingredients List (FIL)",
          desc: "Ready-to-print INCI sorting in descending order of incorporation (with 1% threshold rules, colorant CI numbers, and flavor/aroma declarations).",
          to: "/industries/cosmetics/cosmetic-label-review",
          linkLabel: "Learn more about Label Review",
        },
      ],
    },
    marketCoverage: {
      heading: "Formula Audits Aligned With Country Frameworks",
      description: "Explore full regional regulations handled alongside your formula review.",
      regions: [
        { code: "eu", name: "European Union", note: "EC 1223/2009 Annexes II-VI & IFRA", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
        { code: "gb", name: "United Kingdom", note: "UK Schedule 34 & OPSS Restrictions", to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance" },
        { code: "us", name: "United States", note: "21 CFR Batch Dyes, MoCRA & OTC Rules", to: "/industries/cosmetics/usa-cosmetics-regulatory-compliance" },
        { code: "ca", name: "Canada", note: "Health Canada Ingredient Hotlist & CNF", to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance" },
      ],
    },
    faqs: [
      {
        q: "What is the main difference between Global Formula Check and Global Formula Review?",
        a: "A Global Formula Check uses only your high-level INCI list and ingredient percentages to give an early compatibility check and preliminary Margin of Safety without verifying raw-material supplier documents. A Global Formula Review audits exact raw-material trade compositions, TDS/SDS sheets, impurities, allergens, and finished test reports to confirm full legal compliance for product launch.",
      },
      {
        q: "Can a formula review be ordered independently without full EU or US registration?",
        a: "Yes. Many brands, contract manufacturers, and R&D labs commission standalone Formula Checks or Full Formula Reviews across one or several countries before finalizing commercial contracts or Responsible Person appointments.",
      },
      {
        q: "Does a Formula Review include checking fragrance allergens and essential oils?",
        a: "Yes. For a Full Formula Review, we check IFRA certificates and fragrance allergen breakdowns to ensure declarable allergens (including expanded EU and Canadian thresholds) and phototoxicity limits are accurately reflected in your final INCI list.",
      },
    ],
    relatedServices: [
      { title: "Ingredient & Toxicology Review", desc: "Deep-dive safety profiling for individual novel or borderline actives.", to: "/industries/cosmetics/cosmetic-ingredient-review" },
      { title: "CPSR & Safety Assessment", desc: "Part A and signed Part B toxicological risk reports.", to: "/industries/cosmetics/cpsr-safety-assessment" },
      { title: "Label & Claims Review", desc: "Verify INCI formatting, warnings, and marketing claims.", to: "/industries/cosmetics/cosmetic-label-review" },
      { title: "REACH for Cosmetics", desc: "Substance tonnage, D4/D5/D6, microplastics & Only Representative.", to: "/industries/cosmetics/reach-for-cosmetics" },
    ],
    ctaTitle: "Verify Your Cosmetic Formula Before Production Begins",
    ctaSubtitle: "Send your quantitative breakdown for a fast multi-country feasibility screen or full regulatory clearance.",
  },

  "cosmetic-ingredient-review": {
    slug: "cosmetic-ingredient-review",
    heroVariant: "navy-split",
    visualKey: "toxicology",
    eyebrow: "Cosmetic Ingredient Safety & Toxicology",
    h1: "Cosmetic Ingredient & Toxicology Review Services",
    subtitle: "Individual Raw Material Safety Profiling, Literature Evaluation & Multi-Country Acceptance Checks",
    heroSummary:
      "Launching confident skincare or personal care innovations requires verifying that every single raw ingredient in your portfolio is toxicologically sound, scientifically supported, and legally accepted across your destination markets before formulations lock.",
    breadcrumbLabel: "Ingredient & Toxicology Review",
    highlightsBar: [
      { value: "NOAEL / MoS", label: "Quantitative Exposure Toxicology" },
      { value: "SCCS / CIR", label: "Published Scientific Opinion Audit" },
      { value: "Purity Specs", label: "Trace Impurity & CMR Checks" },
      { value: "Global Scope", label: "EU, UK, US, ASEAN & GCC Check" },
    ],
    introSection: {
      eyebrow: "Proactive Raw Material Governance",
      heading: "Why Focused Ingredient Reviews Eliminate Costly Reformulations",
      paragraphs: [
        "Discovering a restricted preservative, unapproved UV filter, heavy-metal trace risk, or missing toxicological dataset late in product development routinely forces painful packaging write-offs and missed retail launch windows.",
        "A dedicated Cosmetic Ingredient & Toxicology Review evaluates individual ingredients - including botanical extracts, actives, colorants, or novel raw materials - examining chemical identity, toxicological profiles, systemic exposure routes, SCCS or CIR safety opinions, and regulatory caps across global jurisdictions.",
      ],
      checklistHeading: "Why Cosmetic Ingredient Reviews Matter",
      checklistItems: [
        "Protect end-consumer dermal, ocular, and systemic safety",
        "Verify compliance with Annex II-VI bans, caps, and warning conditions",
        "Reduce reformulation delays and customs rejection risks",
        "Build retailer & buyer confidence in clean, traceable ingredient choices",
      ],
    },
    interactiveShowcase: {
      eyebrow: "4-Part Toxicological Evaluation",
      heading: "How We Assess Individual Cosmetic Ingredients",
      subheading: "Inspect every scientific and regulatory pillar evaluated inside an Ingredient & Toxicology Review.",
      steps: [
        {
          tag: "Pillar 01",
          title: "Safety Assessment & Exposure Toxicology",
          summary: "Evaluate dermal absorption, systemic exposure dosage (SED), sensitization potential, and NOAEL data.",
          details:
            "Our toxicologists evaluate hazard profiles across intended application routes (leave-on, rinse-off, lip, eye area, spray inhalation), establishing safe concentration ceilings for sensitive groups including infants or eye contours.",
          bullets: [
            "Acute, chronic & repeated-dose dermal toxicology data review",
            "Eye/skin irritation and sensitization (allergenicity) check",
            "Exposure modeling matched to product category",
            "Phototoxicity & CMR (carcinogenic/mutagenic/reprotoxic) screening",
          ],
          outputLabel: "Output: Toxicological Risk Profile",
        },
        {
          tag: "Pillar 02",
          title: "Regulatory Compliance Verification",
          summary: "Cross-check each CAS/EC and INCI substance against global positive, restricted, and prohibited rosters.",
          details:
            "Even safe natural substances face distinct statutory prohibitions or concentration caps per country. We compare acceptable concentrations across EU Annexes, UK Schedule 34, US FDA rules, Health Canada Hotlist, ASEAN Cosmetic Directive, and GCC standards.",
          bullets: [
            "Allowed concentration thresholds & target body-area restrictions",
            "Mandatory label warning triggers",
            "Permitted function classification (preservative, colorant, UV filter)",
            "Nanomaterial, PFAS & state-level restriction checks",
          ],
          outputLabel: "Output: Multi-Market Restriction Matrix",
        },
        {
          tag: "Pillar 03",
          title: "Scientific Evidence & Literature Evaluation",
          summary: "Review SCCS Opinions, CIR assessments, REACH dossiers, and peer-reviewed toxicological monographs.",
          details:
            "Where an ingredient lacks obvious regulatory precedent or faces an emerging safety debate, our PhD toxicologists weigh authoritative literature, REACH human health endpoints (non-animal compliant), and published safety committee opinions.",
          bullets: [
            "SCCS (EU) & SAG-CS (UK) scientific opinion alignment",
            "CIR (US) & IFRA published guidance validation",
            "Impurity, solvent residue & trace heavy-metal limits audit",
            "Gap roadmap identifying any missing test or supplier specification",
          ],
          outputLabel: "Output: Scientific Evidence Summary",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Global Regulatory Frameworks",
      heading: "Navigating Divergent Regional Ingredient Rules",
      description: "Comprehensive screening across major international beauty regulatory frameworks.",
      items: [
        {
          tag: "Europe",
          title: "European Union (EC 1223/2009)",
          desc: "Screening against Annexes II-VI, annual CMR Omnibus updates, Retinol/Alpha-Arbutin limits, and expanded allergen lists.",
          to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance",
          linkLabel: "EU Compliance Guide",
        },
        {
          tag: "United Kingdom & US",
          title: "UK Schedule 34 & US FDA / MoCRA",
          desc: "Post-Brexit UK Annex divergences (e.g., SAG-CS rulings) alongside FDA color additive batch certification and state chemical bans.",
          to: "/industries/cosmetics/mocra-compliance-usa-cosmetics",
          linkLabel: "MoCRA Compliance Guide",
        },
        {
          tag: "Global Expansion",
          title: "ASEAN, GCC, Canada, China & India",
          desc: "Parallel compatibility screening against Health Canada Hotlist, China IECIC, ASEAN ACD, India BIS IS 4707, and GSO 1943.",
          to: "/industries/cosmetics/all-international-cosmetic-markets",
          linkLabel: "Compare All Markets",
        },
      ],
    },
    faqs: [
      {
        q: "What is included in a cosmetic ingredient review?",
        a: "An ingredient review includes identity and impurity screening, toxicological safety profiling (NOAEL/irritation/sensitization), scientific literature evaluation (SCCS/CIR), and regulatory restriction verification across your target markets.",
      },
      {
        q: "Does an ingredient review replace a Cosmetic Product Safety Report (CPSR)?",
        a: "No. An ingredient review focuses on verifying individual substances before or during formulation. For EU, UK, ASEAN, or Taiwan commercialization, finished products still require a signed CPSR or equivalent full-product Safety Assessment.",
      },
      {
        q: "What happens if an ingredient in our draft formula is restricted or prohibited?",
        a: "Our experts pinpoint the exact regulatory ceiling or prohibition and propose practical fixes, including concentration adjustments or compliant alternative ingredients that preserve performance.",
      },
      {
        q: "How often should cosmetic ingredients be reviewed?",
        a: "Ingredients should be re-evaluated whenever you change raw material suppliers, adjust concentrations, launch into a new country, or when regulators publish new Omnibus/SCCS/Hotlist restrictions.",
      },
    ],
    relatedServices: [
      { title: "Cosmetic Formula Review", desc: "Full 100% quantitative formula audit and Master INCI list.", to: "/industries/cosmetics/cosmetic-formula-review" },
      { title: "CPSR & Safety Assessment", desc: "Signed Annex I Part A & Part B cosmetic safety reports.", to: "/industries/cosmetics/cpsr-safety-assessment" },
      { title: "REACH for Cosmetics", desc: "EU chemical tonnage & SVHC compliance for ingredients.", to: "/industries/cosmetics/reach-for-cosmetics" },
      { title: "Laboratory Testing", desc: "Stability, challenge, heavy-metal & HRIPT testing.", to: "/industries/cosmetics/cosmetic-laboratory-testing" },
    ],
    ctaTitle: "Validate Novel or Sensitive Ingredients With Confidence",
    ctaSubtitle: "Spot restricted chemicals and toxicology gaps in R&D before scaling production.",
  },

  "cpsr-safety-assessment": {
    slug: "cpsr-safety-assessment",
    heroVariant: "editorial-centered",
    visualKey: "toxicology",
    eyebrow: "Mandatory Consumer Safety Sign-Off",
    h1: "Cosmetic Product Safety Report (CPSR) & Safety Substantiation",
    subtitle: "Annex I Part A & Signed Part B Safety Reports for EU, UK, ASEAN, Taiwan & US MoCRA",
    heroSummary:
      "Every cosmetic placed on the EU, UK, or allied markets must be backed by a signed Cosmetic Product Safety Report prepared by a qualified safety assessor. NKB Regovanta compiles thorough Part A scientific data and delivers legally defensible Part B Margin of Safety conclusions.",
    breadcrumbLabel: "CPSR & Safety Assessment",
    highlightsBar: [
      { value: "Part A + B", label: "EU Annex I Structured Format" },
      { value: "MoS >= 100", label: "Toxicological Exposure Modeling" },
      { value: "MoCRA Sec 608", label: "US Safety Substantiation Aligned" },
      { value: "Qualified Team", label: "Toxicologists, Pharmacists & Chemists" },
    ],
    introSection: {
      eyebrow: "EU Article 10, UK Schedule 34 & MoCRA Sec. 608",
      heading: "Two Mandatory Parts Protecting Consumers and Brand Liability",
      paragraphs: [
        "Under Article 10 and Annex I of Regulation (EC) No 1223/2009 (and retained UK law), placing a cosmetic on sale without a high-quality Cosmetic Product Safety Report (CPSR) exposes the Responsible Person and brand owner to mandatory withdrawals, financial penalties, and customs blocks.",
        "Equally, US MoCRA Section 608 mandates documented 'adequate safety substantiation' for every cosmetic marketed in the United States, while ASEAN, Taiwan, and South Africa rely on parallel safety report dossiers. Our qualified safety assessors structure every dossier to maximize reuse across territories.",
      ],
      checklistHeading: "Key Inputs Assessed Inside Every CPSR",
      checklistItems: [
        "100% quantitative & qualitative product composition (incl. fragrances)",
        "Physical/chemical specs & accelerated/real-time stability",
        "Microbiological quality specs & ISO 11930 preservative efficacy (PET)",
        "Raw-material impurities, trace contaminants & packaging compatibility",
        "Normal and reasonably foreseeable exposure (leave-on vs rinse-off, target site)",
        "Signed Part B Safety Conclusion, reasoning & mandatory warnings",
      ],
    },
    interactiveShowcase: {
      eyebrow: "Inside the Annex I Dossier",
      heading: "How Part A Evidence Leads to Your Signed Part B Verdict",
      subheading: "Walk through each technical stage our safety assessors execute to clear your product.",
      steps: [
        {
          tag: "Section 01 · Part A (10 Data Modules)",
          title: "Cosmetic Product Safety Information Compilation",
          summary: "Systematically assemble all quantitative, chemical, microbiological, packaging, and exposure facts.",
          details:
            "Part A collates 10 mandatory Annex I datasets: exact formulation, physicochemical identity, microbiology/PET challenge curves, trace impurities, container migration characteristics, normal & foreseeable exposure levels (g/day), complete toxicological profiles of every ingredient, and undesirable-effect history.",
          bullets: [
            "Sections 1-3: Composition, physical stability & microbiological specs",
            "Sections 4-5: Trace impurities, packaging materials & normal use exposure",
            "Sections 6-8: Systemic Exposure Dosage (SED) & ingredient toxicological profiles",
            "Sections 9-10: Undesirable effects (SUE) & supporting clinical/patch data",
          ],
          outputLabel: "Output: Complete CPSR Part A Scientific Data Dossier",
        },
        {
          tag: "Section 02 · Toxicological Modeling",
          title: "Margin of Safety (MoS) & Vulnerable Group Checks",
          summary: "Calculate Systemic Exposure Dose against NOAEL benchmarks per ingredient and product category.",
          details:
            "Following SCCS Notes of Guidance, our safety assessors calculate Margin of Safety (MoS = NOAEL / SED >= 100) factoring dermal absorption rates, retention factors, target consumer groups (such as children under 3, eye area, or oral care), and cumulative multi-source exposure.",
          bullets: [
            "SCCS Notes of Guidance calculation verification",
            "Special protection margins for baby (<3 yrs) & eye/lip products",
            "Fragrance IFRA QRA and expanded allergen dermal limits",
            "Non-animal testing (Article 18) compliance verification",
          ],
          outputLabel: "Output: Signed Margin of Safety Worksheet",
        },
        {
          tag: "Section 03 · Part B Signature",
          title: "Formal Safety Assessment & Assessor Sign-Off",
          summary: "Legally binding conclusion confirming consumer safety alongside mandatory on-pack warnings.",
          details:
            "Part B delivers the qualified Safety Assessor's expert scientific reasoning, formal safety conclusion, any required label precautions (e.g., sun-alert warnings for AHAs or Vitamin A caps), and credentials/diploma proof ready for EU/UK competent authority inspection.",
          bullets: [
            "Formal signed Safety Assessment verdict",
            "Required label warnings & instructions for use",
            "Assessor diploma & qualification archive included",
            "Adaptable for US MoCRA Sec. 608 & Taiwan/ASEAN PIFs",
          ],
          outputLabel: "Output: Signed EU / UK / Global CPSR",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Global Safety Report Applications",
      heading: "Where Your CPSR & Safety Substantiation Apply",
      description: "Reuse core safety toxicology efficiently across multiple regulatory filings.",
      items: [
        {
          tag: "Europe & Great Britain",
          title: "EU & UK CPSR (Part A + Part B)",
          desc: "Mandatory core component of every Product Information File (PIF) prior to CPNP or UK SCPN notification.",
          to: "/industries/cosmetics/pif-and-product-notifications",
          linkLabel: "Learn more about PIF & Notifications",
        },
        {
          tag: "United States",
          title: "MoCRA Sec. 608 Safety Substantiation",
          desc: "Adapts toxicological profiles, PET/stability data, and Margin of Safety evidence into FDA inspection-ready US records.",
          to: "/industries/cosmetics/mocra-compliance-usa-cosmetics",
          linkLabel: "Explore MoCRA Compliance",
        },
        {
          tag: "APAC & South Africa",
          title: "ASEAN, Taiwan & South Africa Safety Dossiers",
          desc: "Satisfies ACD Part IV safety evaluation, Taiwan MOOC-qualified signatory rules, and South African CPSR standards.",
          to: "/industries/cosmetics/taiwan-cosmetics-regulatory-compliance",
          linkLabel: "Explore Taiwan PIF Rules",
        },
      ],
    },
    faqs: [
      {
        q: "Can a finished cosmetic be sold in the EU or UK without a signed CPSR?",
        a: "No. Placing a cosmetic on the EU or UK market without a valid, signed CPSR inside an accessible Product Information File is a statutory violation subject to product withdrawal, fines, and enforcement action.",
      },
      {
        q: "Who is legally permitted to sign Part B of a CPSR?",
        a: "Under Article 10(2), the safety assessor must hold a university diploma or recognized equivalent in pharmacy, toxicology, medicine, or a closely related discipline.",
      },
      {
        q: "Do we need a separate CPSR for minor shade or fragrance variants?",
        a: "Multiple color shades sharing an identical base formulation (e.g., lipstick shade ranges) can often be assessed efficiently within a grouped CPSR, keeping per-SKU costs low while preserving full toxicological rigor.",
      },
    ],
    relatedServices: [
      { title: "Product Information File (PIF)", desc: "Compile Article 11 dossiers and complete CPNP/SCPN filings.", to: "/industries/cosmetics/pif-and-product-notifications" },
      { title: "Laboratory Testing", desc: "Coordinate stability, PET challenge & patch tests needed for Part A.", to: "/industries/cosmetics/cosmetic-laboratory-testing" },
      { title: "Cosmetic Formula Review", desc: "Clear ingredients and caps prior to safety assessment.", to: "/industries/cosmetics/cosmetic-formula-review" },
      { title: "EU Responsible Person", desc: "Appoint an established EU legal anchor to hold your PIF.", to: "/industries/cosmetics/eu-responsible-person" },
    ],
    ctaTitle: "Secure Signed CPSRs & MoCRA Safety Substantiation",
    ctaSubtitle: "Protect consumers and streamline multi-market cosmetic registrations with qualified toxicologists.",
  },

  "pif-and-product-notifications": {
    slug: "pif-and-product-notifications",
    heroVariant: "navy-split",
    visualKey: "qms",
    eyebrow: "Technical Dossiers & Portal Filings",
    h1: "Product Information File (PIF) & Product Notifications (CPNP / SCPN)",
    subtitle: "Article 11 PIF Compilation, Living Dossier Retention, EU CPNP, UK SCPN & Nanomaterial Filings",
    heroSummary:
      "Authorities rarely pre-approve cosmetics before sale in Europe or the UK. Instead, your Responsible Person must hold a complete Product Information File (PIF) available within 72 hours and submit pre-market electronic notifications via CPNP, SCPN, or regional government portals.",
    breadcrumbLabel: "PIF & Product Notifications",
    highlightsBar: [
      { value: "Article 11", label: "5-Section Mandatory PIF File" },
      { value: "10 Years", label: "Post-Last-Batch Audit Retention" },
      { value: "CPNP + SCPN", label: "EU & UK Pre-Market Portals" },
      { value: "6 Months", label: "Art. 16 Nanomaterial Advance Notice" },
    ],
    introSection: {
      eyebrow: "Audit-Ready Regulatory Files",
      heading: "From Scattered Supplier PDFs to an Inspection-Ready Living PIF",
      paragraphs: [
        "The Product Information File (PIF) is an organized regulatory dossier combining manufacturer specifications, ISO 22716 GMP statements, independent laboratory test reports, signed CPSR toxicology, proof of claimed effects, and non-animal testing declarations.",
        "Once your PIF is finalized, the product becomes eligible for electronic notification on the European Commission's CPNP portal and/or the UK OPSS SCPN portal. Note that post-Brexit rules require dual filings with separate CPNP and SCPN reference numbers when selling on both sides of the Channel.",
      ],
      checklistHeading: "What Every EU / UK PIF Contains",
      checklistItems: [
        "Product description linking SKU clearly to the PIF & CPNP/SCPN ID",
        "Signed Cosmetic Product Safety Report (CPSR Part A + Part B)",
        "Method of manufacture & formal ISO 22716 GMP compliance statement",
        "Scientific proof of effect claimed (efficacy / claim substantiation)",
        "Article 18 non-animal testing compliance records across suppliers",
        "Final approved artwork & continuous SUE / variation logs",
      ],
    },
    interactiveShowcase: {
      eyebrow: "Step-by-Step Portal Execution",
      heading: "How We Compile Your PIF & File Portal Notifications",
      subheading: "Coordinate electronic PIF custody alongside accurate EU, UK, and international portal submissions.",
      steps: [
        {
          tag: "Phase 01 · Dossier Assembly",
          title: "Complete Article 11 PIF Structuring",
          summary: "Verify every technical sheet, GMP declaration, stability curve, and claims substantiation study.",
          details:
            "We collect and index all raw-material SDS/TDS/IFRA certificates, batch COAs, manufacturing method descriptions, packaging compatibility records, ISO 22716 GMP attestations, and signed CPSRs into one inspection-ready electronic PIF.",
          bullets: [
            "Audit against Article 11 & Article 18 (zero animal testing)",
            "Translation alignment for host Responsible Person member state",
            "Claim substantiation dossier verification (Reg 655/2013)",
            "10-year structured retention setup after last batch marketed",
          ],
          outputLabel: "Output: Complete Auditable Electronic PIF",
        },
        {
          tag: "Phase 02 · Pre-Market Filings",
          title: "EU CPNP & UK SCPN Electronic Notifications",
          summary: "Submit exact composition/frame formulations, nanomaterial data, and label photos prior to sale.",
          details:
            "We prepare and submit your pre-market filings across the EU Cosmetic Products Notification Portal (CPNP) and the UK Submit Cosmetic Product Notification (SCPN) database, generating official notification IDs required by customs and distributors.",
          bullets: [
            "Frame formulation or exact concentration declaration",
            "Primary & secondary label artwork upload",
            "Member state of first market placement designation",
            "Six-month advance Article 16 nanomaterial notification (if triggered)",
          ],
          outputLabel: "Output: CPNP & SCPN Reference Confirmations",
        },
        {
          tag: "Phase 03 · Living File Updates",
          title: "Post-Approval Changes & Regional Notification Extensions",
          summary: "Keep PIFs and notifications synchronized whenever formulas, suppliers, labels, or laws evolve.",
          details:
            "A PIF is a living legal file. Whenever an Annex restriction changes, a raw-material vendor shifts, or new marketing claims or countries are added (including Taiwan TFDA, Canada CNF, FDA Cosmetics Direct, ASEAN, or GCC), we update your master dossier cleanly.",
          bullets: [
            "Formula, artwork & supplier revision control",
            "Parallel extensions to FDA SPL, Health Canada CNF & Taiwan PIF",
            "Authority inspection response within 72 hours",
            "Ongoing Serious Undesirable Effect (SUE) archival",
          ],
          outputLabel: "Output: Synchronized Global Notification Portfolio",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Global Portal Filing Coverage",
      heading: "Product Notification Systems We Manage",
      description: "Direct portal preparation or local-partner filing support across every major cosmetic notification gateway.",
      items: [
        {
          tag: "European Union & UK",
          title: "EU CPNP & UK SCPN Notifications",
          desc: "Centralized Poison Control and market-surveillance filings plus Article 16 nanomaterial pre-notifications.",
          to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance",
          linkLabel: "Explore EU Rules",
        },
        {
          tag: "North America",
          title: "US FDA Cosmetics Direct & Canada CNF",
          desc: "MoCRA SPL cosmetic product listings + FEI facility registrations and Health Canada 10-day CNF notifications.",
          to: "/industries/cosmetics/canada-cosmetics-regulatory-compliance",
          linkLabel: "Explore Canada CNF",
        },
        {
          tag: "Asia-Pacific & GCC",
          title: "India COS-1/2, Taiwan PIF, ASEAN & GCC",
          desc: "SUGAM COS-1 import dossiers, Taiwan TFDA notifications, ASEAN ACD 4-Part PIFs, and GCC country portals.",
          to: "/industries/cosmetics/asean-cosmetics-regulatory-compliance",
          linkLabel: "Explore ASEAN Dossier",
        },
      ],
    },
    faqs: [
      {
        q: "Can CPNP or SCPN data be transferred automatically between the EU and UK?",
        a: "No. After Brexit, the UK operates the independent SCPN portal under OPSS. Products sold in both Great Britain and the EU require two distinct notifications linked to a UK RP and an EU RP respectively.",
      },
      {
        q: "What triggers a 6-month advance nanomaterial notification under Article 16?",
        a: "Any cosmetic containing a nanomaterial (insoluble or biopersistent intentionally manufactured material with dimensions 1-100 nm) not already authorized specifically in Annexes III, IV, V, or VI requires a separate Article 16 CPNP module filing six months before market entry.",
      },
      {
        q: "How long must the Product Information File be retained?",
        a: "Under Article 11, the Responsible Person must maintain the PIF readily accessible to authorities for 10 years following the date the last batch of the cosmetic product was placed on the market.",
      },
    ],
    relatedServices: [
      { title: "CPSR & Safety Assessment", desc: "Signed Part A & Part B toxicology embedded inside your PIF.", to: "/industries/cosmetics/cpsr-safety-assessment" },
      { title: "EU Responsible Person", desc: "Legal EU entity holding your PIF for competent authority inspection.", to: "/industries/cosmetics/eu-responsible-person" },
      { title: "UK Responsible Person", desc: "Great Britain SCPN & OPSS compliance representation.", to: "/industries/cosmetics/uk-responsible-person" },
      { title: "Free Sales Certificate", desc: "Obtain official export certificates once notified.", to: "/industries/cosmetics/free-sales-certificate" },
    ],
    ctaTitle: "Compile Inspection-Ready PIFs & Clear Portal Notifications",
    ctaSubtitle: "Avoid customs delays and keep your CPNP, SCPN, and international filings synchronized.",
  },

  "cosmetic-label-review": {
    slug: "cosmetic-label-review",
    heroVariant: "clean-split",
    visualKey: "label",
    eyebrow: "Artwork & Borderline Claim Audits",
    h1: "Cosmetic Product Labeling Review & Claims Review",
    subtitle: "Mandatory Consumer Information, Localized INCI Blocks, Artwork Symbols & Substantiated Claims",
    heroSummary:
      "A compliant cosmetic label protects your consumers and shields your business from port detentions, retailer rejections, and costly carton reprints. Our regulatory specialists verify every artwork element, translation, symbol, and marketing claim before you go to print.",
    breadcrumbLabel: "Label & Claims Review",
    highlightsBar: [
      { value: "Primary + Box", label: "Bottle, Outer Carton & Leaflet" },
      { value: "Reg 655/2013", label: "6-Criteria EU Claims Defense" },
      { value: "Multi-Market", label: "EU, UK, US FPLA & Canada EN/FR" },
      { value: "Pre-Print", label: "Clear Markups Before Printing" },
    ],
    introSection: {
      eyebrow: "What We Verify on Packaging & Marketing Copy",
      heading: "Prevent Costly Reprints and Misleading-Claim Enforcement",
      paragraphs: [
        "Even when a formulation is safe, packaging mistakes or unsubstantiated marketing statements frequently trigger customs seizures, distributor refusals, or class-action risk in litigious markets like the United States.",
        "Reviewing primary labels, secondary boxes, leaflets, and e-commerce claims early in product development lets you align artwork with available efficacy proof, coordinate any required additional clinical studies, and harmonize packaging across multiple countries wherever legally feasible.",
      ],
      checklistHeading: "Six Core Elements Checked in Every Label Audit",
      checklistItems: [
        "Mandatory information: RP details, origin, nominal content, PAO/expiry, batch & function",
        "Verified INCI ingredient declaration formatted to local nomenclature rules",
        "Annex-triggered precautions, warnings & directions for safe use",
        "Claims wording audit: cosmetic vs OTC drug, medicinal, or biocide boundaries",
        "Claims substantiation review matching copy against clinical or literature data",
        "Country-specific requirements: official languages, symbols & disposal icons",
      ],
    },
    interactiveShowcase: {
      eyebrow: "3-Step Artwork Review Workflow",
      heading: "How Our Label & Claims Review Works",
      subheading: "Structured, actionable feedback built directly for your regulatory, legal, and graphic design teams.",
      steps: [
        {
          tag: "Step 01 · Project Intake",
          title: "Submit Packaging Files, Formula & Target Claims",
          summary: "Share primary container artwork, outer carton proofs, leaflets, quantitative recipe, and proposed claims.",
          details:
            "Whether you are at initial concept stage, updating an existing SKU, or localizing for new regions, we review all intended packaging panels alongside supporting test evidence and target country markets.",
          bullets: [
            "Primary container, outer box & insert leaflet layouts",
            "Quantitative formula or verified Final Ingredient List (FIL)",
            "Proposed on-pack, web & social marketing claims + study PDFs",
            "Target destination list & language markets",
          ],
          outputLabel: "Input: Artwork & Claim Brief",
        },
        {
          tag: "Step 02 · Expert Audit",
          title: "Regulatory, Linguistic & Claim Substantiation Review",
          summary: "Evaluate mandatory text placement, typography sizing, INCI ordering, allergen caps & borderline wording.",
          details:
            "Our labeling specialists examine every panel against EU Regulation (EC) 1223/2009 & Common Criteria Regulation (EU) 655/2013, UK OPSS mandates, US FD&C Act / FPLA / MoCRA, Health Canada bilingual rules, or APAC/GCC standards.",
          bullets: [
            "Primary vs secondary vs small-pack exemption rules",
            "INCI threshold (>1%, <1%, colorant CI numbers, fragrance allergens)",
            "Claim-by-claim truthfulness, honesty & borderline drug checks",
            "Dual-unit US weight (fl oz / ml), Canada EN/FR & Quebec Bill 96 rules",
          ],
          outputLabel: "Process: Multi-Jurisdiction Technical Scrutiny",
        },
        {
          tag: "Step 03 · Final Report",
          title: "Annotated Artwork Compliance Report & Alternatives",
          summary: "Receive clear line-by-line markups and compliant wording alternatives ready for print release.",
          details:
            "You receive a comprehensive table verifying mandatory element presence across every packaging layer, the final print-ready INCI block, a clear verdict on each claim, and compliant alternative wording where claims risk crossing regulatory lines.",
          bullets: [
            "Checklist confirmation across Primary, Secondary & Leaflet",
            "Ready-to-paste Final INCI Ingredient List",
            "Approved / Modify / Delete verdict per marketing claim",
            "Pre-press correction guidance preserving brand voice",
          ],
          outputLabel: "Output: Signed Label & Claims Review Report",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Market-Specific Labeling Rules",
      heading: "How Requirements Diverge Across Major Regions",
      description: "There is no single universal cosmetic label. Here is how our specialists adapt artwork cleanly per region.",
      items: [
        {
          tag: "Europe & Great Britain",
          title: "EU Regulation 1223/2009 & UK OPSS",
          desc: "Underlined EU & UK Responsible Person street addresses, PAO/hourglass, expanded allergen list, official destination languages, and Reg 655/2013 claims.",
          to: "/industries/cosmetics/uk-cosmetics-regulatory-compliance",
          linkLabel: "UK Compliance Guide",
        },
        {
          tag: "United States",
          title: "US FDA FD&C Act, FPLA & MoCRA",
          desc: "Strict cosmetic vs OTC drug wording control, Principal Display Panel geometry, dual customary + metric net quantity, US INCI rules, and MoCRA adverse event contact.",
          to: "/industries/cosmetics/mocra-compliance-usa-cosmetics",
          linkLabel: "MoCRA Compliance Guide",
        },
        {
          tag: "Canada & International",
          title: "Canada EN/FR Bilingual, APAC, GCC & LATAM",
          desc: "Health Canada bilingual English/French & Quebec Charter rules alongside simplified/traditional Chinese, Japanese Kana, Korean Hangul, and Arabic labels.",
          to: "/industries/cosmetics/all-international-cosmetic-markets",
          linkLabel: "International Markets",
        },
      ],
    },
    faqs: [
      {
        q: "Can proposed marketing claims be reviewed before artwork design begins?",
        a: "Yes. Early claim checks during concept development identify high-risk drug/medical wording upfront and pinpoint which efficacy or clinical tests will be required to substantiate your planned messaging.",
      },
      {
        q: "Can we print one multi-market cosmetic label for EU, UK, US, and Canada?",
        a: "Because the US requires FPLA customary units and specific colorant names while Canada mandates bilingual English/French and EU states enforce local languages and RP addresses, one single global SKU pack is rare for full ranges - however, we frequently harmonize bilingual/regional sub-markets (such as EU+UK or US+Canada) where box space permits.",
      },
      {
        q: "Do you rewrite non-compliant claims instead of just flagging errors?",
        a: "Yes. Wherever a claim creates regulatory risk, we explain why and suggest compliant alternative wording that preserves your marketing intent without triggering drug or misleading-advertising liability.",
      },
    ],
    relatedServices: [
      { title: "Cosmetic Formula Review", desc: "Generate verified Final INCI Lists & warning conditions first.", to: "/industries/cosmetics/cosmetic-formula-review" },
      { title: "Laboratory Testing", desc: "Efficacy, HRIPT & SPF studies needed to substantiate pack claims.", to: "/industries/cosmetics/cosmetic-laboratory-testing" },
      { title: "Responsible Person Services", desc: "Compliant EU, UK, Canada & US RP contact blocks for your label.", to: "/industries/cosmetics/responsible-person" },
      { title: "Cosmetics Certifications", desc: "Verified Vegan, ISO 16128 Natural, GMO-Free & Allergen badges.", to: "/industries/cosmetics/cosmetics-certifications" },
    ],
    ctaTitle: "Clear Your Packaging Artwork Before Going to Press",
    ctaSubtitle: "Get line-by-line regulatory markups across labels, cartons, leaflets, and e-commerce claims.",
  },

  "free-sales-certificate": {
    slug: "free-sales-certificate",
    heroVariant: "navy-split",
    visualKey: "global",
    eyebrow: "International Export Documentation",
    h1: "Free Sales Certificate (FSC) Services for Cosmetics",
    subtitle: "Official Export Attestation Proving Market Compliance Across Asia, Middle East, Africa & Latin America",
    heroSummary:
      "When exporting cosmetic lines into regulated import markets such as China, South Korea, Saudi Arabia, UAE, India, or Latin America, customs and ministries of health commonly require an official Free Sales Certificate (FSC). NKB Regovanta streamlines audit, notification, and legalized FSC issuance.",
    breadcrumbLabel: "Free Sales Certificate (FSC)",
    highlightsBar: [
      { value: "~1 Week", label: "Typical FSC Processing Window" },
      { value: "Apostille", label: "Chamber / Embassy Legalization" },
      { value: "EU / Origin", label: "Proves Lawful Origin Sale" },
      { value: "Global Trade", label: "Accepted Across 60+ Importers" },
    ],
    introSection: {
      eyebrow: "Unlock Export Customs Clearance",
      heading: "What Is a Cosmetic Free Sales Certificate?",
      paragraphs: [
        "A Free Sales Certificate (FSC), also known as a Certificate for Export, is an official document issued by a competent chamber, regulatory authority, or designated certifying body confirming that your cosmetic products are freely marketed and compliant in their jurisdiction of origin.",
        "Importing authorities across Asia, the Middle East, Eurasia, and Latin America routinely insist on legalized FSCs before releasing cosmetic shipments or approving local product registrations.",
      ],
      checklistHeading: "Key Regions Requiring a Free Sales Certificate",
      checklistItems: [
        "Asia: India (CDSCO COS-1), China (NMPA), South Korea, Indonesia",
        "Middle East & Africa: Saudi Arabia (SFDA), UAE, Egypt, South Africa",
        "Europe & Eurasia: Armenia, Belarus & Non-EU neighbors",
        "Americas: Argentina, Chile, Ecuador & Andean/Mercosur markets",
      ],
    },
    interactiveShowcase: {
      eyebrow: "5-Step Turnkey FSC Issuance",
      heading: "Our Streamlined Free Sales Certificate Process",
      subheading: "Coordinate origin dossier verification, portal notification, and legalized export issuance without bottlenecks.",
      steps: [
        {
          tag: "Step 01 · Technical File Check",
          title: "Dossier Audit & Origin Compliance Verification",
          summary: "Ensure your EU or origin PIF, formula, CPSR, and labels meet current standards before application.",
          details:
            "Free Sales Certificates attest that products are lawfully compliant in the origin territory. We verify your underlying formula, CPSR, GMP declaration, and artwork so the FSC rests on airtight documentation.",
          bullets: [
            "Audit existing PIF, CPSR & artwork readiness",
            "Verify manufacturer & brand legal entity alignments",
            "Confirm destination country Embassy/Apostille phrasing",
          ],
          outputLabel: "Gate 01: Dossier Cleared for Export Attestation",
        },
        {
          tag: "Step 02 · Active Notification",
          title: "Portal Notification & Responsible Person Alignment",
          summary: "Ensure products are properly notified (e.g., CPNP/SCPN) under an active legal representation mandate.",
          details:
            "Issuing bodies confirm active portal registration and Responsible Person status. Where we serve as your EU or domestic regulatory representative, FSC requests can be processed rapidly directly against your indexed file.",
          bullets: [
            "CPNP / national notification number cross-verification",
            "Active Responsible Person authorization letter",
            "Exact SKU shade & pack-size schedule matching invoices",
          ],
          outputLabel: "Gate 02: Portal & Representative Confirmed",
        },
        {
          tag: "Step 03 · Issuance & Legalization",
          title: "Official Legalized FSC Delivery",
          summary: "Obtain notarized, Apostilled, or Embassy-legalized Free Sales Certificates ready for port submission.",
          details:
            "We handle formal application filing, notarization, Hague Apostille stamps, or consular chamber legalization as specified by your importing distributor and destination health authority.",
          bullets: [
            "Standard issuance typically within 1 week",
            "Hague Apostille or Ministry of Foreign Affairs / Embassy attestation",
            "Digital copy + tracked original hard-copy courier delivery",
          ],
          outputLabel: "Output: Official Legalized Free Sales Certificate",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Why NKB Regovanta for Export Certificates",
      heading: "Designed for International Distributors & Export Teams",
      description: "Eliminate delays caused by mismatched SKU names, missing apostilles, or incomplete technical dossiers.",
      items: [
        {
          tag: "Speed & Clarity",
          title: "Rapid Dossier Pre-Validation",
          desc: "Because our team manages both cosmetic dossiers and export certificates, we catch formula or SKU naming mismatches before chamber submission.",
        },
        {
          tag: "Full Legalization",
          title: "Apostille & Embassy Coordination",
          desc: "Whether your destination accepts Hague Apostilles (e.g., India, Brazil, EU neighbors) or requires Gulf consular stamps, we arrange complete legalization.",
        },
        {
          tag: "Integrated Access",
          title: "Direct Alignment With Destination Filings",
          desc: "Pair your FSC smoothly with downstream filings in India CDSCO, GCC SFDA/Montaji, China CSAR, or Latin America.",
          to: "/industries/cosmetics/india-cosmetics-regulatory-compliance",
          linkLabel: "Explore India COS-1 Rules",
        },
      ],
    },
    faqs: [
      {
        q: "How long does it take to obtain a cosmetic Free Sales Certificate?",
        a: "Once your EU or origin product dossier and notification are verified, official FSC issuance typically completes within approximately one week, excluding additional Embassy legalization transit time if required.",
      },
      {
        q: "Can one FSC list multiple SKUs or shades together?",
        a: "Yes, provided all listed products share the same brand/manufacturer/Responsible Person scope and your destination authority allows multi-SKU schedules.",
      },
    ],
    relatedServices: [
      { title: "India Cosmetics (COS-1 / COS-2)", desc: "Apostilled FSCs are mandatory for CDSCO import registrations.", to: "/industries/cosmetics/india-cosmetics-regulatory-compliance" },
      { title: "GCC / Middle East Cosmetics", desc: "SFDA GHAD & UAE Montaji require origin compliance proof.", to: "/industries/cosmetics/gcc-middle-east-cosmetics-regulatory-compliance" },
      { title: "EU Responsible Person", desc: "Active EU representation unlocks EU Free Sales Certificates.", to: "/industries/cosmetics/eu-responsible-person" },
      { title: "PIF & Product Notifications", desc: "Complete your dossier foundation before FSC application.", to: "/industries/cosmetics/pif-and-product-notifications" },
    ],
    ctaTitle: "Obtain Legalized Free Sales Certificates Without Delays",
    ctaSubtitle: "Accelerate international customs clearance and distributor onboarding.",
  },

  "regulatory-due-diligence": {
    slug: "regulatory-due-diligence",
    heroVariant: "editorial-centered",
    visualKey: "qms",
    eyebrow: "Cosmetics M&A & Portfolio Risk Audits",
    h1: "Regulatory Due Diligence for Cosmetics Acquisitions & Divestitures",
    subtitle: "Independent Compliance Audits, Hidden Recall Exposure Detection & Valuation Risk Mitigation",
    heroSummary:
      "Financial success in beauty can mask severe underlying regulatory exposure. Before acquiring, merging with, or investing in a cosmetic brand, NKB Regovanta conducts targeted due diligence auditing product approvals, safety dossiers, claims substantiation, QA/QC, and post-market vigilance.",
    breadcrumbLabel: "Regulatory Due Diligence",
    highlightsBar: [
      { value: "M&A Ready", label: "Buy-Side & Sell-Side Audits" },
      { value: "PIF & MoCRA", label: "Technical Dossier Gap Checks" },
      { value: "Red Flags", label: "Recall & Non-Compliance Detection" },
      { value: "Remediation", label: "Post-Deal Cost & Timeline Plan" },
    ],
    introSection: {
      eyebrow: "Decision-Grade Acquisition Intelligence",
      heading: "Uncover Regulatory Liabilities Before Valuation Closes",
      paragraphs: [
        "Acquiring a rapidly growing skincare, makeup, or clean-beauty portfolio carries hidden commercial hazards if historic growth relied on unsubstantiated claims, missing CPSRs/MoCRA safety files, unapproved color additives, or unmanaged Responsible Person transfers.",
        "Improperly audited cosmetic compliance can trigger authority sanctions, mandatory market withdrawals, or forced reformulations years after closing. Our due diligence team inspects governance, technical documentation, and ongoing post-market systems to give acquirers clear business certainty.",
      ],
      checklistHeading: "Typical Regulatory Red Flags We Uncover",
      checklistItems: [
        "Incomplete or missing CPNP, SCPN, FDA MoCRA, or Health Canada CNF filings",
        "Deficient CPSRs, missing stability/PET studies, or weak MoCRA safety records",
        "Inconsistent labelling claims drifting into unlicensed OTC drug or medicinal risk",
        "Supply-chain QA/QC gaps & unverified ISO 22716 GMP credentials",
        "Inadequate SUE / Serious Adverse Event (15-day) handling systems",
        "Uncontrolled contract manufacturing changes or unlisted fragrance allergens",
      ],
    },
    interactiveShowcase: {
      eyebrow: "5-Stage M&A Audit Methodology",
      heading: "Our Proven Cosmetics Due Diligence Approach",
      subheading: "Structured data-room evaluation combining management interviews with senior toxicologist technical scrutiny.",
      steps: [
        {
          tag: "Phase 01",
          title: "Scope & Materiality Planning",
          summary: "Prioritize top revenue SKUs, hero claims, high-risk actives, and priority geographic markets.",
          details:
            "Rather than wasting deal-room hours on low-impact legacy items, we structure the audit around top revenue drivers, core formulations, active claim exposures, and active sales territories.",
          bullets: [
            "Deal-room request list tailoring",
            "Hero SKU & high-scrutiny market prioritization",
            "Transaction closing timeline synchronization",
          ],
          outputLabel: "Deliverable: Tailored Due Diligence Charter",
        },
        {
          tag: "Phase 02",
          title: "Leadership Interviews & QA Governance Audit",
          summary: "Assess compliance culture, adverse-event tracking, change control, and RP continuity through structured interviews.",
          details:
            "We interview quality, regulatory, and supply-chain leads to evaluate how raw-material changes, customer complaints, SUE/SAE tracking, and distributor contracts are actually governed day to day.",
          bullets: [
            "SUE / SAE complaint-handling SOP evaluation",
            "Distributor vs independent Responsible Person ownership check",
            "Manufacturing GMP & batch-release oversight verification",
          ],
          outputLabel: "Deliverable: Governance & Process Risk Memo",
        },
        {
          tag: "Phase 03",
          title: "Technical File Audit & Deal Risk Report",
          summary: "Inspect formulas, CPSRs, PIFs, labels, and portal IDs - delivering an executive Red-Flag & Remediation Report.",
          details:
            "Senior toxicologists and regulatory leads audit sampled technical dossiers, flagging non-compliant ingredients (e.g., upcoming Annex/PFAS bans), missing clinical proofs, and exact remediation budgets and timelines to support valuation adjustment.",
          bullets: [
            "Portfolio-wide technical dossier & formula red-flag matrix",
            "Quantified cost and timeline estimates for remediation",
            "Post-close RP transition & cleanup roadmap",
          ],
          outputLabel: "Output: Executive Due Diligence Risk & Remediation Report",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Post-Acquisition Follow-Through",
      heading: "From Diligence Findings to Seamless Compliance Integration",
      description: "We do not just diagnose liabilities - we execute the remediation plan immediately after closing.",
      items: [
        {
          tag: "Transition",
          title: "Seamless Responsible Person Takeover",
          desc: "Consolidate fragmented distributor notifications under one neutral EU, UK, Canada, or US Agent anchor after acquisition.",
          to: "/industries/cosmetics/change-of-responsible-person",
          linkLabel: "Learn more about Change of RP",
        },
        {
          tag: "Remediation",
          title: "PIF, CPSR & MoCRA Gap Closure",
          desc: "Rapidly update outdated safety reports, complete missing stability/PET testing, and bring FDA/CPNP/SCPN listings current.",
          to: "/industries/cosmetics/cpsr-safety-assessment",
          linkLabel: "Learn more about CPSR",
        },
        {
          tag: "Label Alignment",
          title: "Artwork & Claims Harmonization",
          desc: "Rebrand acquired SKUs cleanly while fixing claim substantiation and mandatory allergen disclosures ahead of reprint.",
          to: "/industries/cosmetics/cosmetic-label-review",
          linkLabel: "Learn more about Label Review",
        },
      ],
    },
    faqs: [
      {
        q: "How do you keep M&A due diligence fast during tight exclusivity windows?",
        a: "We use a risk-weighted sampling strategy focused on top-selling SKUs, borderline active ingredients (retinol, SPF, acids), and primary revenue markets so investment committees get decisive red-flag findings within days.",
      },
      {
        q: "Can you support both buy-side investors and sell-side founders preparing a data room?",
        a: "Yes. On the sell side, we perform pre-sale cleanups so missing PIFs or label errors do not trigger price chips; on the buy side, we uncover hidden compliance gaps before closing.",
      },
    ],
    relatedServices: [
      { title: "Change of Responsible Person", desc: "Streamlined post-M&A transfer of EU/UK RP mandates.", to: "/industries/cosmetics/change-of-responsible-person" },
      { title: "Product Information File (PIF)", desc: "Remediate missing PIF & portal notifications.", to: "/industries/cosmetics/pif-and-product-notifications" },
      { title: "Cosmetic Formula Review", desc: "Portfolio-wide INCI screening against upcoming bans.", to: "/industries/cosmetics/cosmetic-formula-review" },
      { title: "MoCRA Compliance (US)", desc: "Audit FDA FEI, SPL listings & Sec. 608 substantiation.", to: "/industries/cosmetics/mocra-compliance-usa-cosmetics" },
    ],
    ctaTitle: "Protect Your Cosmetics Investment With Decision-Grade Diligence",
    ctaSubtitle: "Identify hidden compliance risks, quantify remediation costs, and close with confidence.",
  },

  "cosmetic-laboratory-testing": {
    slug: "cosmetic-laboratory-testing",
    heroVariant: "navy-split",
    visualKey: "testing",
    eyebrow: "Accredited Laboratory Coordination",
    h1: "Cosmetic Laboratory Testing, Coordinated With Your Compliance",
    subtitle: "Stability & Compatibility, Microbiological & Challenge (PET), Efficacy, SPF & Clinical Safety Studies",
    heroSummary:
      "Before market launch, cosmetic formulations must prove they remain stable, well preserved, microbiologically clean, safe on human skin, and effective at their claims. NKB Regovanta plans the exact non-animal laboratory battery your product needs and integrates every report directly into your CPSR and PIF.",
    breadcrumbLabel: "Laboratory Testing",
    highlightsBar: [
      { value: "6 Areas", label: "Core Testing Disciplines Covered" },
      { value: "ISO 17025", label: "Vetted Non-Animal Partner Labs" },
      { value: "ISO 11930", label: "Preservative Challenge & Micro" },
      { value: "100% Linked", label: "Built Directly Into Your CPSR/PIF" },
    ],
    introSection: {
      eyebrow: "Testing Aligned With Toxicology",
      heading: "One Partner Defining Required Tests and Validating Final Reports",
      paragraphs: [
        "Laboratory test reports are only valuable when designed to satisfy the exact questions your Safety Assessor and regulators will check. Commissioning the wrong protocol wastes months and budget, while skipped tests stall CPSRs and claims approval.",
        "Because NKB Regovanta coordinates testing alongside your regulatory strategy, the same scientific team drafting your safety assessment specifies your lean test plan upfront, verifies lab protocols, and interprets final studies straight into your CPSR, PIF, and label claim files.",
      ],
      checklistHeading: "How Our Lab Coordination Supports You",
      checklistItems: [
        "Identifying exactly which tests apply to your formula and claims (no wasted tests)",
        "Placing studies cleanly across qualified ISO 17025 non-animal laboratories",
        "Monitoring timelines and quality checkpoints through report issuance",
        "Interpreting data straight into your CPSR Part A, PIF & claim substantiation",
      ],
    },
    interactiveShowcase: {
      eyebrow: "Testing Integration Workflow",
      heading: "How Laboratory Studies Feed Into Market Entry",
      subheading: "Coordinate stability, microbiological quality, tolerance, and efficacy without fragmented vendor handoffs.",
      steps: [
        {
          tag: "Phase 01 · Gap Scoping",
          title: "Targeted Non-Redundant Testing Plan",
          summary: "Determine mandatory safety tests vs optional claim-driven studies based on formula matrix.",
          details:
            "Anhydrous oils may qualify for ISO 29621 low-microbiological-risk justification, whereas water-containing emulsions require full ISO 11930 preservative challenge testing. We scope every SKU so you run only what regulations and claims truly require.",
          bullets: [
            "Water-activity / anhydrous exemption screening",
            "Claim-driven efficacy vs baseline safety study mapping",
            "Combined multi-test scheduling to minimize lead time",
          ],
          outputLabel: "Output: Lean SKU Testing Matrix",
        },
        {
          tag: "Phase 02 · Study Execution",
          title: "Stability, Challenge, Tolerance & SPF Oversight",
          summary: "Coordinate accelerated/real-time stability, container compatibility, PET, HRIPT & clinical evaluations.",
          details:
            "Through recognized human, in-vitro, and instrumental laboratories - respecting strict cosmetic animal-testing bans - we oversee sample dispatch, protocol controls, and milestone interim checks (e.g., Day 7/14/28 PET and 3-month stability).",
          bullets: [
            "Accelerated (40C/45C) & transport simulation + packaging compatibility",
            "ISO 11930 challenge against 5 reference microorganisms",
            "HRIPT patch, ophthalmological & instrumental efficacy tracking",
          ],
          outputLabel: "Process: Quality-Monitored Lab Execution",
        },
        {
          tag: "Phase 03 · Dossier Integration",
          title: "Safety Assessor Verification & Claim Alignment",
          summary: "Embed validated lab conclusions straight into your CPSR Part A, PAO justification & artwork audit.",
          details:
            "Our toxicologists review passing curves, pH/viscosity drift, PAO support, and statistical efficacy thresholds so your label claims ('dermatologically tested', '24h hydration', 'SPF 50+') remain completely audit-ready.",
          bullets: [
            "PAO / shelf-life formal justification",
            "Exact wording alignment for claim substantiation",
            "Immediate PIF, CPNP & MoCRA archive readiness",
          ],
          outputLabel: "Output: Dossier-Integrated Lab Evidence Package",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Six Core Testing Areas",
      heading: "Complete Cosmetic Laboratory Testing Scope",
      description: "Comprehensive testing capabilities covering stability, microbiology, efficacy, sun protection, dermatological safety, and eye comfort.",
      items: [
        {
          tag: "Area 01",
          title: "Stability & Packaging Compatibility Testing",
          desc: "Evaluates pH, viscosity, color, odor, and container integrity across temperature, humidity, and light conditions (typically 3+ months) to substantiate shelf life and PAO.",
        },
        {
          tag: "Area 02",
          title: "Microbiological & Challenge (PET) Testing",
          desc: "Checks batch microbial purity (total aerobic count, yeast/mold) plus ISO 11930 preservative efficacy challenge against E. coli, P. aeruginosa, S. aureus, C. albicans & A. niger at Days 7, 14, and 28.",
        },
        {
          tag: "Area 03",
          title: "Efficacy & Performance Testing",
          desc: "Instrumental, dermatologist-graded, or controlled consumer studies generating scientific proof for hydration, wrinkle reduction, sebum control, and barrier claims.",
        },
        {
          tag: "Area 04",
          title: "SPF & Broad-Spectrum Sun Protection",
          desc: "In vivo / ISO SPF UVB assessment, separate UVA protection factor testing, and water-resistance protocols aligned with Commission Recommendation 2006/647/EC and regional rules.",
        },
        {
          tag: "Area 05",
          title: "Safety & Dermatological Tolerance (HRIPT)",
          desc: "Human Repeat Insult Patch Testing (HRIPT) and eye-irritation screening conducted under medical supervision supporting gentle or 'dermatologically tested' claims.",
        },
        {
          tag: "Area 06",
          title: "No-Tears & Eye-Stinging Evaluation",
          desc: "Targeted ocular comfort studies for baby shampoos, cleansers, and eye-contour formulas validating gentle-on-eyes positioning under defined conditions.",
        },
      ],
    },
    faqs: [
      {
        q: "Does NKB Regovanta perform or commission any animal testing?",
        a: "Never. All coordinated studies utilize recognized non-animal in-vitro, analytical, instrumental, or ethically supervised human volunteer methods in full compliance with EU, UK, India, and international cosmetic animal-testing bans.",
      },
      {
        q: "Which laboratory tests does almost every new cosmetic formula need?",
        a: "Almost all water-containing cosmetic launches require Stability & Compatibility testing alongside Microbiological Quality and ISO 11930 Preservative Efficacy (Challenge) testing to establish PAO and CPSR safety. Efficacy, SPF, or HRIPT studies depend on your product type and marketing claims.",
      },
      {
        q: "Can multiple tests be coordinated concurrently to save time?",
        a: "Yes. We routinely initiate Stability/Compatibility and Challenge (PET) testing in parallel so results arrive together for CPSR finalization.",
      },
    ],
    relatedServices: [
      { title: "Cosmetic Formula Review", desc: "Check INCI & preservative legality prior to lab testing.", to: "/industries/cosmetics/cosmetic-formula-review" },
      { title: "CPSR & Safety Assessment", desc: "Convert lab study results into signed Part B safety verdicts.", to: "/industries/cosmetics/cpsr-safety-assessment" },
      { title: "Label & Claims Review", desc: "Match clinical outcomes with compliant on-pack claim wording.", to: "/industries/cosmetics/cosmetic-label-review" },
      { title: "EU Responsible Person", desc: "Maintain lab evidence inside your 10-year governed PIF.", to: "/industries/cosmetics/eu-responsible-person" },
    ],
    ctaTitle: "Build a Focused, Non-Redundant Testing Plan for Your Launch",
    ctaSubtitle: "Connect partner laboratory execution directly with your safety assessment and claims dossier.",
  },

  "reach-for-cosmetics": {
    slug: "reach-for-cosmetics",
    heroVariant: "clean-split",
    visualKey: "techdocs",
    eyebrow: "EU Chemicals & Cosmetic Intersection",
    h1: "REACH for Cosmetic Products & Only Representative Services",
    subtitle: "Regulation (EC) No 1907/2006 Tonnage Tracking, D4/D5/D6, Microplastics & ECHA Compliance",
    heroSummary:
      "Selling cosmetics in the European Union requires satisfying two parallel legal regimes: Cosmetics Regulation (EC) 1223/2009 and REACH Regulation (EC) 1907/2006. NKB Regovanta tracks substance-level tonnage (>1 tonne/year), manages Annex XVII restrictions on siloxanes & microplastics, and serves non-EU exporters cleanly.",
    breadcrumbLabel: "REACH for Cosmetics",
    highlightsBar: [
      { value: "1 Tonne / Yr", label: "Per Substance Per Legal Entity" },
      { value: "Jun 2026", label: "Siloxanes D4/D5/D6 0.1% Limit" },
      { value: "2027 - 2031", label: "EU Microplastics Phase-Out" },
      { value: "Only Rep", label: "Non-EU Exporter Protection" },
    ],
    introSection: {
      eyebrow: "Two Interacting European Frameworks",
      heading: "Why Cosmetic Brands Cannot Ignore EU REACH Obligations",
      paragraphs: [
        "Many beauty founders assume compliance with EU Cosmetics Regulation (EC) 1223/2009 exempts their business from chemical laws. In reality, a finished cosmetic product is legally a chemical mixture under REACH (EC) No 1907/2006 - meaning every individual substance manufactured in or imported into the EU at 1 tonne or more per year per legal entity must hold a valid ECHA registration ('no data, no market').",
        "Even below the 1-tonne registration threshold, REACH Annex XVII restrictions (including Commission Regulation (EU) 2024/1328 restricting D4, D5, and D6 siloxanes to <0.1% from June 2026 and Commission Regulation (EU) 2023/2055 phasing out synthetic microplastics) and REACH Annex XIV SVHC Authorisations apply independently to all cosmetic companies.",
      ],
      checklistHeading: "Key EU REACH Cosmetic Watchouts",
      checklistItems: [
        "Tonnage aggregation of the same substance across all imported SKUs",
        "Siloxanes D4, D5 & D6 strictly capped below 0.1% w/w from 6 June 2026",
        "Microplastics phase-out: rinse-off (2027) & leave-on / make-up labels (2031)",
        "REACH Annex XIV SVHC sunset dates removing raw materials from supply",
        "Animal-testing interaction: ECHA / EC restrictions on exclusive cosmetic substances",
      ],
    },
    interactiveShowcase: {
      eyebrow: "Practical REACH Governance",
      heading: "How We Manage REACH & Cosmetics Compliance Together",
      subheading: "Coordinate upstream ingredient supplier checks, import tonnage tracking, and Only Representative structures.",
      steps: [
        {
          tag: "Step 01 · Substance Audit",
          title: "Portfolio Substance & Annual Tonnage Calculation",
          summary: "Sum every raw substance imported across your entire product range per EU legal importer.",
          details:
            "Because REACH registration counts total yearly weight of each chemical substance rather than single SKUs, we map all formulations, aggregate imported tonnages, and flag ingredients nearing or exceeding 1 tonne/year.",
          bullets: [
            "CAS/EC substance aggregation across multi-SKU portfolios",
            "Annex XVII active restriction screening (siloxanes, microplastics)",
            "Candidate List & Annex XIV SVHC supply-chain warning check",
          ],
          outputLabel: "Output: Portfolio REACH Exposure Matrix",
        },
        {
          tag: "Step 02 · Upstream Checks",
          title: "Supply-Chain Registration Coverage Verification",
          summary: "Communicate directly with ingredient vendors to confirm cosmetic-use REACH coverage without guesswork.",
          details:
            "When raw ingredients are sourced globally or re-imported, gaps often appear in upstream ECHA registration numbers or non-EU exporter documentation. We audit vendor SDSs and REACH letters cleanly.",
          bullets: [
            "Direct upstream supplier REACH confirmation outreach",
            "Safety Data Sheet Section 1/3/15 compliance verification",
            "Identification of non-registered substances requiring coverage",
          ],
          outputLabel: "Process: Verified Supply-Chain Documentation",
        },
        {
          tag: "Step 03 · Non-EU Exporter Solution",
          title: "Only Representative (OR) Mechanism vs Importer Duties",
          summary: "Protect your commercial independence and multi-distributor flexibility when exporting to Europe.",
          details:
            "Non-EU manufacturers cannot register directly under REACH - liability normally lands on each EU importer, who may refuse shipments or ask for proprietary formulas. Appointing an EU-established Only Representative (OR) centralizes REACH compliance on behalf of all your EU buyers.",
          bullets: [
            "OR mechanism exclusively available to non-EU manufacturers",
            "Maintains imported volume records & SDS updates cleanly",
            "Allows selling to multiple EU importers without duplicating filings",
          ],
          outputLabel: "Output: Independent EU Market Access Continuity",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Active REACH Cosmetic Restrictions",
      heading: "Major Chemical Deadlines Shaping Beauty Formulas",
      description: "Proactive reformulation timelines coordinated alongside your Cosmetic Product Safety Reports.",
      items: [
        {
          tag: "June 2026 Deadline",
          title: "Cyclic Siloxanes D4, D5 & D6 (<0.1%)",
          desc: "Commission Regulation (EU) 2024/1328 caps Cyclotetrasiloxane (D4), Cyclopentasiloxane (D5), and Cyclohexasiloxane (D6) at <0.1% across leave-on and rinse-off cosmetics.",
        },
        {
          tag: "2027 - 2031 Phased",
          title: "Synthetic Polymer Microparticles (Microplastics)",
          desc: "Commission Regulation (EU) 2023/2055 transitions out rinse-off microbeads/microplastics from 2027 and triggers mandatory make-up/nail notices by 2031.",
        },
        {
          tag: "Dual Compliance",
          title: "EU Cosmetics Regulation + REACH Together",
          desc: "Managing REACH alongside your EU Responsible Person and CPSR prevents siloed teams from missing conflicting ingredient deadlines.",
          to: "/industries/cosmetics/eu-responsible-person",
          linkLabel: "Learn more about EU RP",
        },
      ],
    },
    faqs: [
      {
        q: "Does complying with Regulation (EC) 1223/2009 exempt cosmetics from REACH?",
        a: "No. Regulation 1223/2009 governs finished product consumer safety, whereas REACH governs chemical substances imported/manufactured at 1+ tonne/year plus chemical restrictions (Annex XVII) and authorisations (Annex XIV).",
      },
      {
        q: "Who can appoint a REACH Only Representative (OR)?",
        a: "Under REACH Article 8, a non-EU manufacturer formulating mixtures or producing substances exported into the EU may appoint an EU-established Only Representative to relieve EU importers of registration duties. Pure trading distributors cannot appoint an OR.",
      },
    ],
    relatedServices: [
      { title: "Safety Data Sheets (SDS)", desc: "16-section CLP/REACH SDS authoring & UFI/PCN filings.", to: "/industries/cosmetics/safety-data-sheets" },
      { title: "Cosmetic Formula Review", desc: "Check Annexes & REACH restrictions across formulations.", to: "/industries/cosmetics/cosmetic-formula-review" },
      { title: "EU Cosmetics Regulation", desc: "Complete CPNP, CPSR, PIF & Article 14-19 guidance.", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
      { title: "EU Responsible Person", desc: "Dedicated legal EU anchor for finished cosmetic products.", to: "/industries/cosmetics/eu-responsible-person" },
    ],
    ctaTitle: "Align Cosmetics Formulation With EU REACH Rules",
    ctaSubtitle: "Track tonnage, D4/D5/D6, and microplastics deadlines before customs disruption.",
  },

  "safety-data-sheets": {
    slug: "safety-data-sheets",
    heroVariant: "navy-split",
    visualKey: "techdocs",
    eyebrow: "CLP, GHS & Chemical Hazard Documentation",
    h1: "Safety Data Sheets (SDS) & Poison Centre Notification (PCN)",
    subtitle: "16-Section REACH/CLP Safety Data Sheets, Global GHS Localization, UFI Codes & ECHA PCN Filings",
    heroSummary:
      "While finished retail cosmetics generally do not require Safety Data Sheets under Regulation (EC) 1223/2009, raw materials, bulk fragrance mixtures, aerosols, candles, room sprays, essential oil blends, and DIY kits legally require 16-section SDSs, UFI codes, and Poison Centre Notifications.",
    breadcrumbLabel: "Safety Data Sheets (SDS)",
    highlightsBar: [
      { value: "16 Sections", label: "Standardized GHS / CLP Layout" },
      { value: "UFI & PCN", label: "ECHA Poison Centre Integration" },
      { value: "Multi-Language", label: "EU States, UK, US OSHA & CA" },
      { value: "Transport Safe", label: "ADR / IATA / IMDG Classification" },
    ],
    introSection: {
      eyebrow: "Chemical Mixture & Borderline Product Compliance",
      heading: "Who Needs a Compliant Safety Data Sheet (SDS)?",
      paragraphs: [
        "Manufacturing, importing, or shipping raw ingredients, bulk personal-care intermediates, fragrance oils, candles, home diffusers, detergents, or borderline chemical accessories brings immediate hazard-communication obligations under EU CLP Regulation (EC) No 1272/2008, UK GB-CLP, US OSHA HCS, and Canada WHMIS.",
        "Forwarders, warehouses, and retail marketplaces routinely freeze goods when 16-section SDS documentation, transport classification (Section 14), or Poison Centre UFI codes are outdated or missing.",
      ],
      checklistHeading: "Products & Scenarios Requiring SDSs",
      checklistItems: [
        "Cosmetic raw materials, active blends & fragrance oils shipped in bulk",
        "Mixtures classified as hazardous under EU CLP / GHS rules",
        "Home fragrance candles, reed diffusers, room sprays & essential oil blends",
        "Detergents, surface cleaners & chemical-containing cosmetic accessories",
        "Note: Finished cosmetics do not require legal SDSs, though airlines/warehouses often request transport statements",
      ],
    },
    interactiveShowcase: {
      eyebrow: "SDS Authoring & Revision Cycle",
      heading: "End-to-End SDS Drafting, Translation & UFI / PCN Support",
      subheading: "Accurate hazard calculations and country-specific statutory phrasing maintained as laws evolve.",
      steps: [
        {
          tag: "Step 01 · Hazard Authoring",
          title: "16-Section SDS Drafting & Mixture Classification",
          summary: "Calculate acute/chronic CLP hazard pictograms, H/P statements, exposure controls & transport UN classes.",
          details:
            "Working from your full formulation and physical flashpoint/pH specs, our chemical regulatory specialists classify hazards under CLP (EC 1272/2008) / GHS Rev. and draft complete 16-section SDS documents tailored to consumer, professional, or industrial use.",
          bullets: [
            "Sections 1-16 fully aligned with Annex II of REACH",
            "Harmonized H-statements, P-statements & signal words",
            "Transport UN Number, ADR, IMDG & IATA Section 14 review",
          ],
          outputLabel: "Output: Complete Master 16-Section SDS",
        },
        {
          tag: "Step 02 · Localization",
          title: "Multi-Language & International GHS Adaptation",
          summary: "Adapt SDS phrasing and occupational exposure limits cleanly into destination languages and national rules.",
          details:
            "We adapt master Safety Data Sheets across all EU member state official languages, post-Brexit UK GB-CLP, US OSHA HazCom 2012/2024, Canada WHMIS, and APAC GHS standards.",
          bullets: [
            "EU member-state official language translations",
            "UK GB-CLP, US OSHA HCS & Canada WHMIS localized formats",
            "National OEL (Occupational Exposure Limit) alignment",
          ],
          outputLabel: "Output: Country-Localized Compliant SDS Suite",
        },
        {
          tag: "Step 03 · UFI & PCN Filing",
          title: "Unique Formula Identifiers (UFI) & ECHA PCN Notifications",
          summary: "Generate valid 16-character UFI codes and lodge Poison Centre dossiers before placing hazardous mixtures on sale.",
          details:
            "For home fragrance oils, reed diffusers, detergents, or CLP-classified blends triggering Annex VIII duties, we generate UFI codes, assemble toxicological composition dossiers, and file Poison Centre Notifications across target EU countries.",
          bullets: [
            "16-character UFI generation linked to company VAT",
            "ECHA Submission Portal PCN dossier preparation",
            "Label placement verification for hazard pictograms & UFI",
          ],
          outputLabel: "Output: Official ECHA PCN Receipt & UFI Label Brief",
        },
      ],
    },
    breakdownCards: {
      eyebrow: "Global SDS Coverage",
      heading: "Safety Data Sheets Formatted for Every Major Economy",
      description: "Consistent hazard data across global customs, freight carriers, and industrial supply chains.",
      items: [
        {
          tag: "Europe & UK",
          title: "EU REACH/CLP & UK GB-CLP SDS",
          desc: "Annex II compliant 16-section authoring, national language adaptation, and ECHA Poison Centre Notification (PCN).",
          to: "/industries/cosmetics/reach-for-cosmetics",
          linkLabel: "Explore REACH Services",
        },
        {
          tag: "North America",
          title: "US OSHA HCS & Canada WHMIS",
          desc: "North American hazard communication compliance for chemical suppliers, aerosols, and bulk ingredient importers.",
        },
        {
          tag: "Ongoing Lifecycle",
          title: "Automatic Classification Revision & Updates",
          desc: "Continuous monitoring of harmonized ATP updates so SDSs never lapse behind amended chemical hazard rules.",
        },
      ],
    },
    faqs: [
      {
        q: "Do finished consumer cosmetic products legally require an SDS in Europe?",
        a: "Under Regulation (EC) 1223/2009 and REACH, finished cosmetics sold to end users are generally exempt from formal SDS mandates. However, bulk fragrance blends, raw ingredients, candles, diffusers, detergents, and certain shipping/air-freight carriers still require valid 16-section SDSs.",
      },
      {
        q: "Can you generate UFI codes and file Poison Centre Notifications (PCN)?",
        a: "Yes. Whenever home-fragrance mixtures or CLP-hazardous chemical products trigger Annex VIII notifications, we generate the UFI and submit complete PCN notifications directly to the ECHA portal.",
      },
    ],
    relatedServices: [
      { title: "REACH for Cosmetics", desc: "Manage substance tonnage, SVHCs & EU restrictions.", to: "/industries/cosmetics/reach-for-cosmetics" },
      { title: "Cosmetic Formula Review", desc: "Audit raw-material specs and finished product formulas.", to: "/industries/cosmetics/cosmetic-formula-review" },
      { title: "EU Cosmetics Regulation", desc: "Complete compliance for finished EU cosmetic products.", to: "/industries/cosmetics/eu-cosmetics-regulatory-compliance" },
      { title: "Cosmetics Hub", desc: "Return to full global cosmetics regulatory directory.", to: "/industries/cosmetics-regulatory-compliance-support" },
    ],
    ctaTitle: "Author Compliant 16-Section SDSs & UFI / PCN Filings",
    ctaSubtitle: "Keep raw materials, home fragrances, and hazardous blends clear through customs and warehouses.",
  },
} satisfies Record<string, CosmeticServicePageData>;
