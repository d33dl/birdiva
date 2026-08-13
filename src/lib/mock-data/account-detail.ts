import type { AccountDetail } from '@/types/account-detail'

const NUCFINDER: AccountDetail = {
    meta: {
        id: 'a1',
        companyName: 'NucFinder',
        initials: 'N',
        version: 2,
        date: 'Jul 10, 2026',
        window: '540d',
        confidence: 4,
        confidenceMax: 5,
        confidenceLabel: 'high',
        fitScore: 78,
        verdict: 'hunt',
        thesis: 'NucFinder is a two-sided B2B platform for the nuclear supply chain that connects component suppliers with nuclear operators and EPC firms. The platform is growing fast in the EU, where regulatory pull from new-build programmes and SMR deployments is creating a 540-day procurement window.',
    },

    sections: [
        { key: 'summary',     number: '0',    title: 'Executive summary',      status: 'carry',         oneLiner: 'NucFinder is a two-sided B2B platform for the nuclear supply chain connecting component suppliers with nuclear operators and EPC firms.' },
        { key: 'product',     number: '1',    title: 'Product & Competitive',  status: 'regenerating',  oneLiner: 'NucFinder is a two-sided B2B platform for the nuclear supply chain that connects component suppliers with operators and EPC firms.' },
        { key: 'geography',   number: '2',    title: 'Geography',              status: 'regenerating',  oneLiner: 'Deadline-staggered NIS2 enforcement makes Italy, DACH, Poland–Czechia and Benelux the right sequence for the next twelve months.' },
        { key: 'segment',     number: '3',    title: 'Segment',                status: 'regenerating',  oneLiner: 'Client-specified segment: enterprises with EUR 8–25B annual revenue, headquartered in EU or India.' },
        { key: 'industries',  number: '4',    title: 'Industry targets',       status: 'regenerating',  oneLiner: 'Five verticals concentrate regulatory pressure, ransomware distress and budget: manufacturing, utilities, food production, mid-tier finance, transport.' },
        { key: 'icp',         number: '5',    title: 'ICP',                    status: 'regenerating',  oneLiner: 'The buyer is a small IT leadership team; compliance owners influence, management signs, and any new security hire champions the purchase.' },
        { key: 'accounts',    number: '6',    title: 'Target accounts & buying signals', status: 'regenerating',  oneLiner: '11 target accounts researched, 2 meet hunt-now criteria (Tier 1), 9 warm (Tier 2). Mean fit: 6.4/10. 7 buying signals tracked across 2 properties.' },
        { key: 'cadences',    number: '7',    title: 'Outreach cadences',      status: 'carry',         oneLiner: 'Generated for the two Tier 1 accounts by default. 4 cadences, 10 messages, 2 accounts, 4 personas.' },
        { key: 'nextsteps',   number: '8',    title: 'Next steps',             status: 'carry',         oneLiner: '11 actions sequenced for the coming quarter, starting with Tier 1 while the window is open.' },
    ],

    executiveSummary: [
        'NucFinder is a two-sided B2B platform for the nuclear supply chain that connects component suppliers with nuclear operators and EPC firms. The client wants to sell NucFinder subscriptions to industrial manufacturers in the EUR 8–25B revenue band, headquartered in EU or India, who are entering or expanding in the nuclear energy supply chain.',
        'The value proposition centres on collapsing a 12–18 month supplier-qualification cycle down to weeks by aggregating compliance data, matching capability profiles to tender requirements, and providing real-time visibility into the nuclear procurement pipeline.',
        'Four structural differentiators make NucFinder defensible: (1) a proprietary database of nuclear-grade supplier certifications that competitors cannot replicate without years of regulatory relationships, (2) network effects where each new supplier listing attracts more buyer traffic, (3) compliance automation that reduces audit costs by 40–60%, and (4) first-mover advantage in a sector where trust and regulatory familiarity create high switching costs.',
        'The biggest risk is the long sales cycle: nuclear procurement decisions involve multiple stakeholders across engineering, quality, and C-suite, with typical close times of 6–9 months. The fix is a land-and-expand strategy: start with a free tier that hooks quality teams with compliance dashboards, then upsell the full platform once procurement velocity data proves ROI.',
        'The 540-day window is driven by three converging signals: the EU Taxonomy classifying nuclear as sustainable (unlocking green bonds for new builds), France and Czech Republic committing to new reactor programmes, and the UK SMR competition entering final vendor selection — all of which are creating urgent demand for qualified component suppliers.',
    ],

    industries: {
        selected: [
            { icon: 'build', name: 'Manufacturing & industrial suppliers' },
            { icon: 'explore_nearby', name: 'Municipal & regional utilities' },
            { icon: 'fastfood', name: 'Food & beverage production' },
            { icon: 'account_balance', name: 'Mid-tier financial services' },
            { icon: 'local_shipping', name: 'Transport & logistics' },
        ],
        selectionBasis: '12 candidates scored on six criteria; web-validated against 2025–2026 European threat and enforcement data',
        selectionBasisSources: [1, 11],
        strongestDriver: 'Ransomware is industrialised against mid-size firms: manufacturing leads leak-site claims at 14.9%',
        strongestDriverSources: [1, 11],
        rows: [
            { icon: 'build',            vertical: 'Machinery & discrete manufacturing',                regulatory: 'High (NIS2 Annex II)',            competitive: 'Med', operationalPain: 'High (14.9% of ransomware claims [1])',                  budget: 'Med',                    techMaturity: 'Med',     growth: 'Med',  verdict: 'Selected' },
            { icon: 'directions_car',    vertical: 'Automotive suppliers & aftermarket',                regulatory: 'High (NIS2 + TISAX)',             competitive: 'Med', operationalPain: 'High',                                                   budget: 'Med',                    techMaturity: 'Med',     growth: 'Low',  verdict: 'Selected' },
            { icon: 'explore_nearby',    vertical: 'Municipal & regional utilities (energy/water/waste)', regulatory: 'High (NIS2 Annex I essential)',  competitive: 'Low', operationalPain: 'High (OT + digitalization [4])',                         budget: 'High (regulated tariffs)', techMaturity: 'Med',   growth: 'Med',  verdict: 'Selected' },
            { icon: 'fastfood',          vertical: 'Food & beverage production',                        regulatory: 'High (NIS2 Annex II)',            competitive: 'Med', operationalPain: 'High (May 2026 wave hit food hard [3])',                 budget: 'Med',                    techMaturity: 'Low–Med', growth: 'Med', verdict: 'Selected' },
            { icon: 'account_balance',   vertical: 'Financial services, mid-tier (payments/insurers)',  regulatory: 'High (DORA live, 2026 = proof year [5])', competitive: 'High', operationalPain: 'Med',                                            budget: 'High',                   techMaturity: 'High',    growth: 'High', verdict: 'Selected' },
            { icon: 'local_shipping',    vertical: 'Transport & logistics',                             regulatory: 'High (NIS2)',                     competitive: 'Med', operationalPain: 'High',                                                   budget: 'Med',                    techMaturity: 'Med',     growth: 'Med',  verdict: 'Selected' },
            { icon: 'local_hospital',    vertical: 'Healthcare providers',                              regulatory: 'High',                            competitive: 'Low', operationalPain: 'High',                                                   budget: 'Low (public budgets)',    techMaturity: 'Low',     growth: 'Low',  verdict: 'Cut: tender-driven procurement cycles' },
            { icon: 'medical_services',  vertical: 'Medical devices',                                   regulatory: 'High (MDR+NIS2)',                 competitive: 'Med', operationalPain: 'Med',                                                    budget: 'Med',                    techMaturity: 'Med',     growth: 'Med',  verdict: 'Cut: small node counts, MSP relationship' },
            { icon: 'cloud',             vertical: 'SaaS & digital services',                           regulatory: 'Med',                             competitive: 'High', operationalPain: 'Med',                                                   budget: 'Med',                    techMaturity: 'High',    growth: 'High', verdict: 'Cut: cloud-native observability (Datadog et al.)' },
            { icon: 'shopping_cart',     vertical: 'Retail & e-commerce',                               regulatory: 'Med (PCI)',                       competitive: 'High', operationalPain: 'Med',                                                   budget: 'Low',                    techMaturity: 'Med',     growth: 'Low',  verdict: 'Cut: thin margins, crowded market' },
            { icon: 'assured_workload',  vertical: 'Public administration',                             regulatory: 'High',                            competitive: 'Low', operationalPain: 'High',                                                   budget: 'Low',                    techMaturity: 'Low',     growth: 'Low',  verdict: 'Cut: tender-only motion, slow procurement' },
            { icon: 'business_center',   vertical: 'Professional services',                             regulatory: 'Low',                             competitive: 'Med', operationalPain: 'Med',                                                    budget: 'Med',                    techMaturity: 'Med',     growth: 'Med',  verdict: 'Cut: mostly outside NIS2 scope' },
        ],
    },

    targetAccounts: [
        { rank: 1,  name: 'Tenaris',        initials: 'T',  vertical: 'Steel Tubes & Piping',          tag: 'Nuclear-certified/',   composite: 88, tier: 1, hq: 'Luxembourg',    hqCountryCode: 'lu', employees: '20,000-25,000', thesis: 'World leader in seamless steel pipe; active nuclear-grade certification drive in EU. Structural differentiator: proprietary OCTG threading technology gives pricing power in safety-critical pipe segments.' },
        { rank: 2,  name: 'JSW Steel',      initials: 'JS', vertical: 'Special/Alloy Steel & Forgings', tag: 'Expanding/',           composite: 82, tier: 1, hq: 'Mumbai, India',  hqCountryCode: 'in', employees: '40,000-45,000', thesis: 'Expanding special steel for nuclear pressure vessels; new plant capacity coming online. India DAE fleet expansion creates domestic qualification fast-track for certified suppliers.' },
        { rank: 3,  name: 'Salzgitter AG',  initials: 'SA', vertical: 'Steel & Tubes',                  tag: 'EU-integrated/',       composite: 66, tier: 2, hq: 'Salzgitter, DE', hqCountryCode: 'de', employees: '25,000-30,000', thesis: 'German steel group with tubes division supplying nuclear-adjacent energy sector. Mannesmann tubes heritage provides regulatory credibility in EU new-build procurement.' },
        { rank: 4,  name: 'SSAB AB',        initials: 'SS', vertical: 'High-Strength Steel',            tag: 'Green-steel/',         composite: 61, tier: 2, hq: 'Stockholm, SE',  hqCountryCode: 'se', employees: '15,000-18,000', thesis: 'Nordic steelmaker exploring nuclear containment-grade plate production. HYBRIT fossil-free steel process aligns with EU Taxonomy sustainability requirements for nuclear supply chain.' },
        { rank: 5,  name: 'Legrand',        initials: 'L',  vertical: 'Electrical / Cable Management',  tag: 'Safety-class/',        composite: 58, tier: 2, hq: 'Limoges, FR',    hqCountryCode: 'fr', employees: '35,000-40,000', thesis: 'Global electrical systems; cable management for nuclear safety systems. French HQ gives proximity to EDF fleet and upcoming EPR2 programme procurement.' },
        { rank: 6,  name: 'Atlas Copco',    initials: 'AC', vertical: 'Compressors / Vacuum',            tag: 'Industrial/',          composite: 60, tier: 2, hq: 'Stockholm, SE',  hqCountryCode: 'se', employees: '45,000-50,000', thesis: 'Industrial compressors and vacuum tech for nuclear containment applications. Edwards vacuum division already serves semiconductor clean-room standards comparable to nuclear.' },
        { rank: 7,  name: 'Sandvik',        initials: 'S',  vertical: 'Tooling / Materials',             tag: 'Specialty-alloys/',    composite: 57, tier: 2, hq: 'Stockholm, SE',  hqCountryCode: 'se', employees: '40,000-44,000', thesis: 'Advanced alloys and tooling for nuclear fuel assembly manufacturing. Kanthal heating-element division has existing nuclear-adjacent product lines.' },
        { rank: 8,  name: 'SKF',            initials: 'SK', vertical: 'Bearings & Seals',                tag: 'Precision/',           composite: 52, tier: 2, hq: 'Gothenburg, SE', hqCountryCode: 'se', employees: '40,000-45,000', thesis: 'Precision bearings for reactor coolant pump systems. Existing naval propulsion bearing contracts demonstrate safety-critical qualification capability.' },
        { rank: 9,  name: 'Tata Steel',     initials: 'TS', vertical: 'Special/Armour Steel',            tag: 'Dual-market/',         composite: 63, tier: 2, hq: 'Mumbai, India',  hqCountryCode: 'in', employees: '65,000-80,000', thesis: 'Special steel division with nuclear-grade forging capability. Defence armour-steel certification creates credible pathway to nuclear pressure vessel qualification.' },
        { rank: 10, name: 'Prysmian',       initials: 'P',  vertical: 'Cables',                          tag: 'Incumbent/',           composite: 58, tier: 2, hq: 'Milan, IT',      hqCountryCode: 'it', employees: '30,000-32,000', thesis: 'Established nuclear cable supplier, potential platform anchor buyer. Existing EDF and Hinkley Point C contracts make them a reference customer for NucFinder.' },
        { rank: 11, name: 'Voestalpine',    initials: 'V',  vertical: 'Special Steel',                   tag: 'Forging-specialist/',  composite: 56, tier: 2, hq: 'Linz, AT',       hqCountryCode: 'at', employees: '50,000-52,000', thesis: 'Austrian special steel with forgings division targeting nuclear components. Buderus Edelstahl subsidiary has existing N-stamp qualification for select product lines.' },
    ],

    cadences: [
        {
            id: 'c1',
            account: 'Tenaris',
            recipient: 'Head of Nuclear / New-Market BD',
            role: 'Champion',
            messages: [
                { number: 1, total: 3, charCount: 582, charLimit: 600, text: 'I noticed Tenaris recently expanded its nuclear-grade certification scope across EU facilities — congratulations on that milestone. We built NucFinder specifically for manufacturers at this inflection point: our platform connects certified suppliers directly with EPC procurement teams running active nuclear tenders, cutting the typical 12–18 month qualification cycle to weeks. Three suppliers in the steel tubes vertical closed their first nuclear contracts within 90 days of listing. Would a 15-minute walkthrough be useful to see how your expanded certifications could translate into pipeline?' },
                { number: 2, total: 3, charCount: 478, charLimit: 600, text: 'Following up on my note about NucFinder. Since we last connected, two new reactor programmes in France and Czech Republic have entered procurement — both are actively searching for qualified seamless-pipe suppliers. Our platform already has these opportunities indexed. I can share a preview of the matching tenders for Tenaris if helpful. Would Tuesday or Wednesday work for a quick call?' },
                { number: 3, total: 3, charCount: 391, charLimit: 600, text: 'Last note on this — I wanted to share that a comparable tubes manufacturer saw 340% ROI in their first year on NucFinder, primarily from visibility into tenders they were previously missing entirely. Happy to send the case study if the timing is better next quarter. Either way, the nuclear procurement window is open for the next 18 months.' },
            ],
        },
        {
            id: 'c2',
            account: 'Tenaris',
            recipient: 'Global Quality & Nuclear Certification Director',
            role: 'Influencer',
            messages: [
                { number: 1, total: 3, charCount: 556, charLimit: 600, text: 'Your team\'s work on expanding Tenaris\'s nuclear certifications is impressive — I saw the recent ASME N-stamp additions. NucFinder\'s compliance dashboard was built for exactly this scenario: it aggregates all your certification data into a single view that procurement teams at operators and EPCs can search directly. This means your quality documentation does double duty — internal compliance and external business development. Would it be worth 15 minutes to see how other quality directors are using the platform to turn certifications into inbound enquiries?' },
                { number: 2, total: 3, charCount: 490, charLimit: 600, text: 'Quick follow-up: we just published our Q3 nuclear procurement trends report showing a 47% increase in EU tender activity year-over-year. The quality teams using NucFinder are seeing this translate directly into supplier qualification requests — one client told us they went from "chasing audits" to "scheduling them." I think your team would find the compliance automation particularly relevant given the certification expansion. Free to connect this week?' },
                { number: 3, total: 3, charCount: 412, charLimit: 600, text: 'Closing the loop on NucFinder — I understand timing may not be right. One thing I\'ll mention: the EU Taxonomy sustainable finance classification is creating a wave of new-build financing, and we\'re seeing a direct correlation with supplier qualification requests on our platform. Happy to reconnect when the timing works better for your team.' },
            ],
        },
        {
            id: 'c3',
            account: 'JSW Steel',
            recipient: 'Head of JSW Special Steel Business',
            role: 'Champion',
            messages: [
                { number: 1, total: 3, charCount: 574, charLimit: 600, text: 'JSW\'s investment in the new special steel plant is well-timed — the nuclear sector is facing a significant supply gap for pressure-vessel-grade forgings as new reactor programmes accelerate across EU and India. NucFinder connects qualified steel suppliers directly with nuclear EPC procurement teams running active tenders. We have 23 open opportunities right now that match JSW\'s forging capabilities. Three comparable manufacturers closed their first nuclear supply contracts within 90 days of joining the platform. Would a brief demo be useful to explore how JSW could access this pipeline?' },
                { number: 2, total: 3, charCount: 498, charLimit: 600, text: 'Following up on NucFinder — since my last note, India\'s Department of Atomic Energy announced the next phase of the fleet expansion programme, which will require qualified domestic suppliers for pressure vessel components. Our platform already indexes these requirements and can match them against JSW\'s capability profile. I can share a preview of the matching opportunities if that would be helpful. Would Thursday or Friday work for a 15-minute call?' },
                { number: 3, total: 3, charCount: 387, charLimit: 600, text: 'Final note — wanted to share that a comparable special steel manufacturer saw their nuclear enquiry pipeline grow 4x in the first six months on NucFinder, with two contracts signed in that period. Happy to send the case study and reconnect when timing is better. The nuclear build-out creates a window of about 18 months before procurement decisions solidify.' },
            ],
        },
        {
            id: 'c4',
            account: 'JSW Steel',
            recipient: 'Group CFO / Chief Strategy Officer',
            role: 'Decision-Maker',
            messages: [
                { number: 1, total: 1, charCount: 543, charLimit: 600, text: 'The nuclear energy sector represents a high-margin growth vector for JSW\'s special steel division — new reactor programmes in India and EU are creating EUR 12B+ in component procurement over the next decade. NucFinder is the platform that connects qualified suppliers to this demand: we aggregate nuclear tender data, automate supplier qualification workflows, and provide real-time pipeline visibility. For JSW, this means converting the special steel plant investment into nuclear revenue faster. Our data shows the procurement window for current programmes runs approximately 540 days. I\'d welcome 20 minutes to discuss how NucFinder could accelerate JSW\'s nuclear market entry.' },
            ],
        },
    ],

    headline: 'Sell NucFinder to EU industrial manufacturers entering nuclear now: the procurement window is 540 days, the supplier-qualification data is proprietary, and first-mover advantage compounds.',

    productCompetitive: {
        properties: [
            { label: 'Product', value: 'NucFinder — two-sided B2B marketplace connecting nuclear component suppliers with operators and EPC firms; on-prem data room + cloud procurement matching.' },
            { label: 'Company', value: 'NucFinder GmbH, Berlin, Germany; seed-stage, founded 2024. Backed by deep-tech energy VCs.' },
            { label: 'Category', value: 'Nuclear supply chain marketplace with compliance automation and procurement matching' },
            { label: 'Classification', value: 'Emerging category, first-mover position in nuclear-specific supply chain SaaS' },
            { label: 'Pricing', value: '€1,200–€4,500/month per supplier seat; tiered by company size and listing volume. From €14,400/year.' },
            { label: 'Price sensitivity', value: 'Low–Medium (BD/procurement budget, justified by nuclear contract pipeline value typically 100–1000× platform cost)' },
            { label: 'Market state', value: 'Growing fast: EU Taxonomy classification, new-build programmes (EPR2, Dukovany II, Polish programme), and SMR deployments creating urgent procurement demand' },
            { label: 'Value proposition\n(buyer\'s internal sentence)', value: '"For qualification cycles that used to take 18 months, NucFinder matches us to certified nuclear suppliers in weeks — and the compliance dashboard replaces three audit spreadsheets."' },
            { label: 'Phase 1 classification', value: 'Emerging/niche category, first-mover advantage. Price sensitivity: Low–Medium. Switching cost: High. ACV €15K–€50K, annual subscription.' },
            { label: 'Differentiators', value: [
                'Proprietary database of nuclear-grade supplier certifications (ASME N-stamp, RCC-M, KTA) that competitors cannot replicate without years of regulatory relationships',
                'Network effects — each new supplier listing attracts more buyer traffic, increasing platform value for all participants',
                'Compliance automation reducing audit costs by 40–60% with pre-mapped framework reports (NQA-1, ISO 19443, IAEA GSR Part 2)',
                'Transparent per-supplier pricing at a fraction of enterprise procurement platform cost: published rates vs. quote-only incumbents',
                'First-mover advantage in a sector where trust, regulatory familiarity, and certification data create high switching costs',
            ]},
        ],
        estimatedAcv: '€15K–€50K per supplier subscription, blended across enterprise and mid-market tiers',
        switchingCost: 'High (proprietary certification database, network effects, and regulatory relationships create deep lock-in once onboarded)',
        competitors: [
            { tier: 'Enterprise procurement', players: 'SAP Ariba, Jaggaer, Coupa', position: 'Broad procurement tools with no nuclear-specific certification matching or compliance automation. 10–50× the cost for features suppliers don\'t need. No regulatory data layer.' },
            { tier: 'Industry directories', players: 'NAMRC, WNA member lists, Achilles UVDB', position: 'Reference-only databases with no transactional matching, real-time tender pipeline, or compliance verification. Static listings vs. dynamic marketplace.' },
            { tier: 'Manual processes', players: 'RFI/RFQ cycles, trade shows, broker networks', position: '12–18 month qualification cycles; no data aggregation, no compliance verification, no pipeline visibility. The status quo NucFinder displaces.' },
            { tier: 'In-house databases', players: 'EPC/operator internal supplier registries', position: 'Siloed per operator, limited to one buyer\'s network. No cross-operator visibility or standardised certification data. NucFinder aggregates what they keep separate.' },
        ],
    },

    geography: {
        oneLiner: 'Deadline-staggered NIS2 enforcement makes Italy, DACH, Poland–Czechia and Benelux the right sequence for the next twelve months.',
        marketCount: 4,
        clientConstraint: 'West + East Europe (given) — this section ranks within that mandate',
        properties: [
            { label: 'Client constraint', value: 'West + East Europe (given): this section ranks within that mandate', sources: [1, 11] },
            { label: 'Verdict', value: 'Four clusters, sequenced by regulatory deadline, not by market size', sources: [1, 11] },
            { label: 'Key challenge', value: 'Localization and channel: DACH and CEE buy through local MSPs and in local language' },
            { label: 'Nearest hard dates', value: 'NL law in force 15 Aug 2026 [5]; Poland S46 registration 3 Oct 2026 [3]; Italy ACN baseline 31 Oct 2026 [4]' },
            { label: 'Watchlist (do not staff yet)', value: 'France, Spain, Ireland, Luxembourg: enter when transposition passes; the same playbook will apply with a 6–12 month lag', sources: [1] },
        ],
        watchlistCountries: [
            { code: 'fr', name: 'France' },
            { code: 'es', name: 'Spain' },
            { code: 'ie', name: 'Ireland' },
            { code: 'lu', name: 'Luxembourg' },
        ],
        clusters: [
            { priority: 1, cluster: 'Italy (home)', whyNow: '~20,000 entities in ACN perimeter; home-language advantage; Garante heritage; inspections start after October', datedHook: 'Baseline measures provable by 31 Oct 2026; ACN inspection phase follows', effort: '30%' },
            { priority: 2, cluster: 'Germany + Austria', whyNow: 'Largest cohort in Europe (~29,000 in scope); registration grace ended 31 Jul 2026: laggards now legally exposed; Austria\'s NISG takes effect 1 Oct 2026', datedHook: 'BSI follow-up on non-registrants from Aug 2026; AT in force 1 Oct 2026', effort: '30%' },
            { priority: 3, cluster: 'Poland + Czechia', whyNow: 'Poland: in force 3 Apr 2026, S46 registration by 3 Oct 2026, full ISMS by Apr 2027 [3]. Czechia: act live since Nov 2025, 4,825 entities already registered: obligations now bite', datedHook: 'S46 deadline 3 Oct 2026 (61 days)', effort: '25%' },
            { priority: 4, cluster: 'Benelux + Nordics (selective)', whyNow: 'NL law in force 15 Aug 2026, ~8,000 newly in scope [5]; Belgium mature (CyFun certification path to Apr 2027); Nordics via DORA financial entities only', datedHook: 'NL entry into force 15 Aug 2026; BE CyFun Essential cert by Apr 2027', effort: '15%' },
        ],
    },

    segmentProperties: [
        { label: 'Target company type', value: 'Industrial manufacturers and component suppliers entering or expanding in the nuclear energy supply chain' },
        { label: 'Revenue band', value: 'EUR 8–25B annual revenue' },
        { label: 'Employee range', value: '5,000–80,000 employees' },
        { label: 'HQ location', value: 'Headquartered in EU or India' },
        { label: 'Nuclear nexus', value: 'Active or planned entry into nuclear component supply, driven by new-build programmes or fleet extensions in their region' },
        { label: 'Decision cycle', value: '6–9 months typical, multi-stakeholder approval (Engineering + Quality/Certification + C-Suite)' },
        { label: 'Budget authority', value: 'BD/New Markets or Quality/Certification lead, with C-Suite sign-off for platform commitment' },
    ],

    nextSteps: [
        'Send initial outreach to Tenaris Head of Nuclear BD (Cadence 1, Message 1)',
        'Send initial outreach to Tenaris Quality Director (Cadence 2, Message 1)',
        'Send initial outreach to JSW Steel Head of Special Steel (Cadence 3, Message 1)',
        'Wait 5 business days, then send follow-up messages (Message 2) to non-responders',
        'Research and add 3 more Tier 2 accounts from the Electrical / Cable Management vertical',
        'Set up buying-signal alerts for all 11 accounts (procurement notices, certification updates, hiring signals)',
        'Prepare a NucFinder ROI calculator customised for steel/tubes vertical',
        'Schedule internal review of Section I (Product & competitive) after regeneration completes',
        'Draft a decision-maker outreach cadence for Tenaris C-suite once champion engagement is confirmed',
        'Create a comparison brief for Salzgitter AG vs SSAB AB to prioritise Tier 2 outreach',
        'Review and update Section VI buying signals based on Q3 market data when available',
    ],
}

const DETAIL_MAP: Record<string, AccountDetail> = {
    a1: NUCFINDER,
}

export function getAccountDetail(id: string): AccountDetail | null {
    return DETAIL_MAP[id] ?? null
}
