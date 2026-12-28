/* =========================================================
   Neural Cloud Enterprise — site content & configuration
   Edit this file to change contact details, copy and products.
   ========================================================= */

window.NCE_CONFIG = {
  email: "hello@neuralcloudonline.com",   // ⚠️ confirm this inbox is live
  whatsapp: "260768839816",              // international format, digits only (no +, no spaces)
  phoneDisplay: "+260 76 883 9816",
  location: "Lusaka, Zambia · serving clients across Africa and beyond",
  hours: "Mon–Fri, 08:00–17:00 CAT · WhatsApp replies 7 days",
  website: "neuralcloudonline.com",

  // Optional form backend. Paste a Formspree / Getform / your own API URL here and
  // every form (consultation, finder, newsletter, chatbot leads) will POST JSON to it.
  // Leave empty and forms hand off to WhatsApp or email instead.
  formEndpoint: "",

  // Social profiles. Paste each full profile URL. Any left empty is hidden from the site
  // (so visitors never land on a blank linkedin.com page). WhatsApp is always shown.
  socials: {
    linkedin: "",
    facebook: "",
    instagram: "",
    x: "",
    tiktok: "",
    youtube: "",
    whatsappChannel: ""   // optional WhatsApp Channel link (whatsapp.com/channel/...)
  },

  // Funnels: external landing pages, booking links or lead magnets. Each one shows up in
  // the "Get started" strip, the contact section and the footer. Leave the list empty to hide them.
  // Example: { label: "Book a call", d: "Pick a time that suits you", url: "https://calendly.com/...", icon: "calendar" }
  funnels: []
};

/* ---------- Platforms (Products) ---------- */
window.NCE_PLATFORMS = [
  { id: "nurodial", name: "NuroDial", cat: "Communication & CRM platform", icon: "headset", group: "Enterprise software",
    short: "Customer conversations, CRM, help desk and AI agents in one place.",
    desc: "NuroDial unifies customer communication, contact center operations, omnichannel messaging, help desk and sales pipeline — with WhatsApp Business and AI agents built in.",
    who: "Telecom, banking, insurance, retail, healthcare, government and education.",
    feats: ["CRM", "Contact center", "Omnichannel messaging", "Help desk", "Sales pipeline", "WhatsApp Business suite", "Customer experience platform", "AI agent"] },
  { id: "nuropharm", name: "NuroPharm OS", cat: "Pharmaceutical management platform", icon: "pill", group: "Enterprise software",
    short: "POS, stock, batches, expiry and prescriptions across every branch.",
    desc: "A pharmacy and pharmaceutical operations system for POS, inventory, batch tracking, expiry monitoring, procurement, suppliers, prescriptions, loyalty, compliance and multi-branch control.",
    who: "Pharmacies, drug stores, medical distributors, hospitals and clinics.",
    feats: ["Pharmacy POS", "Inventory management", "Batch tracking", "Expiry monitoring", "Procurement", "Supplier management", "Prescription management", "Customer loyalty"] },
  { id: "wholesale", name: "Wholesale OS", cat: "Wholesale & distribution ERP", icon: "truck", group: "Enterprise software",
    short: "Sales, routes, credit and warehouses under one control tower.",
    desc: "A distribution operating platform for sales, inventory, procurement, delivery tracking, credit control, collections, routes, warehouse management, accounting and BI.",
    who: "FMCG, beverage distribution, wholesale trade, manufacturing and logistics.",
    feats: ["Sales management", "Inventory management", "Procurement", "Delivery tracking", "Credit control", "Collections", "Route planning", "Warehouse management"] },
  { id: "retail", name: "Retail OS", cat: "Retail commerce platform", icon: "store", group: "Enterprise software",
    short: "POS, loyalty and e-commerce for stores that want to grow.",
    desc: "A retail operations system for POS, inventory, loyalty, e-commerce, customer management and branch management.",
    who: "Supermarkets, hardware stores, electronics stores and fashion retail.",
    feats: ["POS", "Inventory", "Loyalty programs", "E-commerce", "Customer management", "Branch management"] },
  { id: "school", name: "School OS", cat: "Education management platform", icon: "graduation-cap", group: "Enterprise software",
    short: "Students, exams, fees, staff and parents — connected.",
    desc: "A school, college and university operating system for student information, learning, exams, finance, HR and parent communication.",
    who: "Schools, colleges and universities.",
    feats: ["Student information system", "Learning management", "Examinations", "Finance", "HR", "Parent portal"] },
  { id: "nurospace", name: "NuroSpace", cat: "Smart connectivity platform", icon: "radio-tower", group: "Connectivity & cloud",
    short: "Managed internet, mesh WiFi and community networks.",
    desc: "A connectivity platform for internet services, smart mesh networks, rural connectivity, campus connectivity, hospital connectivity and community networks.",
    who: "Schools, universities, hospitals, businesses and rural communities.",
    feats: ["Internet services", "Smart mesh networks", "Rural connectivity", "Campus connectivity", "Hospital connectivity", "Community networks"] },
  { id: "nova", name: "Nova Academia", cat: "Digital learning platform", icon: "book-open", group: "AI, learning & commerce",
    short: "Courses, certifications and AI skills for teams and talent.",
    desc: "A digital learning and skills platform for online courses, professional certifications, corporate learning, technical training, digital skills and AI training.",
    who: "Students, professionals, corporates and government.",
    feats: ["Online courses", "Professional certifications", "Corporate learning", "Technical training", "Digital skills training", "AI training"] },
  { id: "pay", name: "Neural Pay", cat: "Financial technology platform", icon: "wallet", group: "AI, learning & commerce",
    short: "Gateways, wallets, billing and collections that just work.",
    desc: "A payments and collections platform for payment gateways, merchant services, wallets, billing, subscriptions and collections.",
    who: "E-commerce, utilities, telecom, education and SMEs.",
    feats: ["Payment gateway", "Merchant services", "Wallet platform", "Collections platform", "Billing platform", "Subscription management"] },
  { id: "nep", name: "Neural Enterprise Platform", cat: "Unified enterprise platform", icon: "layers", group: "AI, learning & commerce",
    short: "One login, one ecosystem: CRM, ERP, HR, finance and AI.",
    desc: "Our long-term flagship: one login, one ecosystem and one platform for CRM, ERP, HRM, payroll, finance, procurement, inventory, projects, analytics, AI, communications and learning.",
    who: "Enterprises, government, pan-African corporations and regional companies.",
    feats: ["CRM", "ERP", "HRM", "Payroll", "Finance", "Procurement", "Inventory", "Projects"] },

  /* Platforms below are not on the scroll dial; they appear in the menu, catalogue, route and footer. */
  { id: "gov", name: "Neural GovTech", cat: "Government solutions", icon: "landmark", group: "Enterprise software", dial: false,
    short: "Citizen portals, licensing and revenue systems for the public sector.",
    desc: "Secure digital platforms for public institutions: citizen service portals, digital identity, revenue and licensing systems, automated approvals, smart-city services and sector systems for health and education, with KPI dashboards for leadership.",
    who: "Ministries, councils, regulators, state enterprises and public agencies.",
    feats: ["Citizen portals", "Digital identity", "Revenue collection", "Licensing & permits", "Workflow automation", "Smart city services", "Records management", "Executive KPI dashboards"] },
  { id: "cloudp", name: "Neural Cloud Platform", cat: "Cloud infrastructure", icon: "cloud", group: "Connectivity & cloud", dial: false,
    short: "Managed hosting, databases, backups and disaster recovery.",
    desc: "Run your applications on managed cloud infrastructure designed for reliability: hosting, managed servers, databases, backups, disaster recovery and day-to-day infrastructure management, monitored around the clock.",
    who: "Any organisation running business systems, websites or data that can't go down.",
    feats: ["Cloud hosting", "Managed servers", "Managed databases", "Automated backups", "Disaster recovery", "24/7 monitoring", "Security hardening", "Migration support"] },
  { id: "voice", name: "Neural Voice", cat: "Business telephony", icon: "phone-call", group: "Connectivity & cloud", dial: false,
    short: "Cloud PBX, SIP trunks and VoIP for teams and contact centres.",
    desc: "Modern business voice without the hardware: cloud PBX, SIP trunks, VoIP lines, IVR menus and call routing, with call recording and reporting. Plugs straight into NuroDial for contact centres.",
    who: "Offices, branches, contact centres, hospitals and schools.",
    feats: ["Cloud PBX", "SIP trunks", "VoIP lines", "IVR & call routing", "Call recording", "Call analytics", "Softphone & desk phones", "NuroDial integration"] },
  { id: "managed", name: "Neural Managed Services", cat: "Managed IT & networks", icon: "server-cog", group: "Connectivity & cloud", dial: false,
    short: "Your IT, networks and support handled end to end.",
    desc: "A managed IT team on call: help desk, remote and on-site support, network management, device and user management, patching, security monitoring and infrastructure optimisation, on clear SLAs.",
    who: "SMEs, schools, clinics and enterprises without a large in-house IT team.",
    feats: ["IT help desk", "Remote & on-site support", "Network management", "Device management", "Patching & updates", "Security monitoring", "Clear SLAs", "Monthly reporting"] },
  { id: "data", name: "Neural Data Intelligence", cat: "Data, analytics & research", icon: "chart-line", group: "AI, learning & commerce", dial: false,
    short: "Dashboards, KPI tracking, forecasting, research and M&E.",
    desc: "Turn fragmented operational data into executive dashboards, KPI monitoring, forecasting and decision-ready reporting. Includes data management, market research, M&E for NGOs and churn prediction for customer businesses.",
    who: "Leadership teams, operations, NGOs, donors and research-driven organisations.",
    feats: ["Executive dashboards", "KPI & trade monitoring", "Forecasting", "Churn prediction", "Data management", "Market research", "Monitoring & evaluation", "Social listening"] },
  { id: "ailabs", name: "Neural AI Labs", cat: "Applied AI & automation", icon: "brain-circuit", group: "AI, learning & commerce", dial: false,
    short: "AI agents, chatbots and automation that do the busywork.",
    desc: "Deploy AI assistants and agents that support customers, analyse conversations, surface insights and reduce manual workload. We build knowledge bases, document automation, predictive models and workflow automation around your data.",
    who: "Contact centres, banks, telecoms, retailers and any team buried in repetitive work.",
    feats: ["AI customer agents", "WhatsApp & web chatbots", "Conversation analytics", "Knowledge bases", "Document automation", "Predictive models", "Workflow automation", "AI training for teams"] },
  { id: "yowifi", name: "Yo-WiFi Marketplace", cat: "Digital marketplace", icon: "shopping-bag", group: "AI, learning & commerce", dial: false, soon: true,
    short: "Connectivity devices and digital services, bought online.",
    desc: "Our digital marketplace for connectivity devices, data bundles and digital services, opening the way to wider B2B commerce. Register your interest and we'll let you know when it opens.",
    who: "Households, small businesses, resellers and community networks.",
    feats: ["Connectivity devices", "Data bundles", "Digital services", "Reseller accounts", "Mobile money checkout", "Delivery tracking"] }
];

/* ---------- BPO & digital services ---------- */
/* grp: IT & technical · Marketing & sales · Creative & design · Education & training · Consulting */
window.NCE_SERVICES = [
  { name: "IT support & services", grp: "IT & technical", icon: "server", interest: "BPO services", d: "Remote and on-site support, network management, troubleshooting and infrastructure optimisation, so systems run smoothly and securely." },
  { name: "Data management & analytics", grp: "IT & technical", icon: "database", interest: "Data & analytics", d: "Storage, processing and analytics that turn raw data into decisions and uncover growth opportunities." },
  { name: "Customer service & contact centre", grp: "IT & technical", icon: "headset", interest: "BPO services", d: "Trained agents on voice, WhatsApp, email and chat, running on NuroDial with live SLA and quality tracking." },
  { name: "Telemarketing & lead generation", grp: "Marketing & sales", icon: "phone-outgoing", interest: "BPO services", d: "Personal, professional outreach that generates qualified leads and nurtures prospects into your sales pipeline." },
  { name: "Market research", grp: "Marketing & sales", icon: "search", interest: "Data & analytics", d: "Deep-dive research into your target markets, industry trends and competitors, so strategy rests on evidence." },
  { name: "Digital marketing", grp: "Marketing & sales", icon: "megaphone", interest: "Digital marketing", d: "SEO, social media, paid ads, email and content campaigns that build presence and drive conversions." },
  { name: "Social media management", grp: "Marketing & sales", icon: "share-2", interest: "Digital marketing", d: "Calendars, community management, engagement metrics and social listening from a single dashboard." },
  { name: "Graphic design & branding", grp: "Creative & design", icon: "palette", interest: "Web & app design", d: "Brand identities, promotional graphics, print and digital assets that make your brand recognisable." },
  { name: "Web & app design", grp: "Creative & design", icon: "monitor-smartphone", interest: "Web & app design", d: "Fast, usable websites and mobile apps with seamless navigation, built to your brand and to convert." },
  { name: "Content creation", grp: "Creative & design", icon: "clapperboard", interest: "Digital marketing", d: "Blogs, video and social posts that capture attention and carry your message across platforms." },
  { name: "eLearning & course development", grp: "Education & training", icon: "monitor-play", interest: "Training", d: "eLearning platforms and courses that onboard new hires fast and keep remote teams learning." },
  { name: "Corporate training & development", grp: "Education & training", icon: "presentation", interest: "Training", d: "Custom programmes in technology, digital marketing, customer service and leadership development." },
  { name: "Process optimisation consulting", grp: "Consulting", icon: "workflow", interest: "Consulting", d: "We map your workflows, customer acquisition and data processes, then remove the friction and the waste." },
  { name: "Digital transformation", grp: "Consulting", icon: "rocket", interest: "Consulting", d: "From paper and spreadsheets to modern systems: CRM rollout, SaaS adoption, change management and integration." },
  { name: "Software development & integration", grp: "Consulting", icon: "code-xml", interest: "Customization & integration", d: "Custom modules, APIs and integrations that connect our platforms to the systems you already run." }
];

/* ---------- Industry SaaS solutions (from the business model) ---------- */
window.NCE_SAAS = [
  { name: "Finance SaaS", icon: "banknote", d: "CRM for compliance, risk management and financial reporting, with real-time analytics." },
  { name: "Healthcare SaaS", icon: "heart-pulse", d: "Patient relationships, scheduling and secure records, with telehealth support." },
  { name: "eCommerce SaaS", icon: "shopping-cart", d: "Inventory, order processing and customer behaviour tracking in one place." },
  { name: "Call Center SaaS", icon: "phone-call", d: "Predictive dialing, call routing and omnichannel tools for efficient centres." },
  { name: "BPO SaaS", icon: "briefcase", d: "Workflow automation, performance metrics and service management for outsourced operations." },
  { name: "Government SaaS", icon: "landmark", d: "Workflows, citizen engagement and data management for transparent public service." },
  { name: "Trade & KPI SaaS", icon: "gauge", d: "Custom dashboards for KPIs and trade metrics that sharpen strategic decisions." },
  { name: "Agriculture SaaS", icon: "sprout", d: "Crop yields, weather forecasts and supply-chain tracking in real time." },
  { name: "Intranet SaaS", icon: "folder-kanban", d: "Collaboration, document management and internal communication for teams." },
  { name: "Social Media SaaS", icon: "at-sign", d: "Campaigns, engagement metrics and audience interaction from one interface." }
];

/* ---------- About: mission, promise, pillars ---------- */
window.NCE_ABOUT = {
  mission: "To build Africa's digital infrastructure, enterprise software, cloud platforms, data intelligence systems and digital marketplaces that power businesses, governments and communities.",
  pillars: [
    { icon: "boxes", h: "Software for real operations", d: "Systems that run actual business processes: workflows, modules, dashboards and control points, not decorative apps." },
    { icon: "cloud", h: "Cloud & connectivity", d: "We host, run and connect your systems: managed cloud, smart networks, voice and internet services." },
    { icon: "brain-circuit", h: "Data intelligence & AI", d: "Operational data turned into decisions, and repetitive work handed to AI agents and automation." },
    { icon: "globe-2", h: "African context, global standard", d: "Built for local realities, from mobile money to multi-branch operations, and to modern global standards." },
    { icon: "users", h: "People and platforms", d: "Trained BPO teams run the software with you, with one account manager for everything." }
  ]
};

/* ---------- Industries ---------- */
window.NCE_INDUSTRIES = [
  { id: "telecom", name: "Telecommunications", icon: "radio-tower",
    challenge: "High customer volumes across many channels, churn pressure and network operations that must never sleep.",
    solution: "Omnichannel contact center, CRM and AI agents on NuroDial, plus managed connectivity and voice through NuroSpace.",
    stack: ["NuroDial", "Neural Voice", "NuroSpace", "Neural AI Labs"],
    outcomes: ["One view of every customer conversation", "Faster resolution with AI-assisted agents", "Churn risk flagged before customers leave"] },
  { id: "health", name: "Healthcare & pharma", icon: "heart-pulse",
    challenge: "Stock that expires, patients who need follow-up, and records that must stay private and compliant.",
    solution: "NuroPharm OS for dispensing, batch and expiry control; patient relationship and scheduling tools; secure hosting.",
    stack: ["NuroPharm OS", "NuroDial", "Neural Cloud Platform", "NuroSpace"],
    outcomes: ["Expiry losses caught early with alerts", "Multi-branch stock visible in real time", "Secure, governed patient data handling"] },
  { id: "finance", name: "Banking & fintech", icon: "banknote",
    challenge: "Compliance, risk and reporting demands growing faster than manual processes can keep up.",
    solution: "Finance CRM with compliance management and real-time analytics, plus Neural Pay for collections and billing.",
    stack: ["Neural Pay", "NuroDial", "Neural Data Intelligence", "Neural AI Labs"],
    outcomes: ["Live dashboards for risk and performance", "Automated collections and reminders", "Audit-ready records and role-based access"] },
  { id: "gov", name: "Government", icon: "landmark",
    challenge: "Citizens expect digital services; departments run on paper, silos and slow approvals.",
    solution: "Neural GovTech for citizen portals, digital identity, licensing and revenue systems, with automated workflows and KPI tracking for leadership.",
    stack: ["Neural GovTech", "Neural Pay", "Neural Data Intelligence", "NuroSpace"],
    outcomes: ["Transparent, trackable service delivery", "Fewer manual approvals and lost files", "Executive KPI visibility across departments"] },
  { id: "edu", name: "Education", icon: "graduation-cap",
    challenge: "Admissions, fees, exams and parent communication scattered across spreadsheets and phones.",
    solution: "School OS for administration and learning, Nova Academia for courses, and campus connectivity.",
    stack: ["School OS", "Nova Academia", "NuroSpace", "Neural Pay"],
    outcomes: ["Fees collected and reconciled automatically", "Parents informed through one portal", "Connected campuses and digital classrooms"] },
  { id: "wholesale", name: "Wholesale & distribution", icon: "truck",
    challenge: "Stock, credit and deliveries tracked in different places, so cash and margin leak quietly.",
    solution: "Wholesale OS for sales, routes, credit control and warehouses, with BI dashboards on top.",
    stack: ["Wholesale OS", "Neural Pay", "Neural Data Intelligence"],
    outcomes: ["Route and delivery tracking end to end", "Tighter credit control and collections", "Margin and stock visibility per branch"] },
  { id: "retail", name: "Retail & SMEs", icon: "store",
    challenge: "Owners need simple tools for stock, sales, payments and loyal customers — without enterprise complexity.",
    solution: "Retail OS for POS and loyalty, Neural Pay for payments, and digital marketing to bring customers in.",
    stack: ["Retail OS", "Neural Pay", "Digital marketing"],
    outcomes: ["Know what sells, what's low and who's loyal", "Accept payments in more ways", "Practical packages with onboarding support"] },
  { id: "agri", name: "Agriculture", icon: "sprout",
    challenge: "Decisions on crops, weather and supply chains made with too little data, too late.",
    solution: "Farm management software with real-time data on crop yields, weather forecasts and supply chain tracking.",
    stack: ["Neural Data Intelligence", "NuroSpace", "Neural Pay"],
    outcomes: ["Yield and weather insight in one view", "Traceable supply chains", "Connectivity for rural operations"] },
  { id: "ngo", name: "NGOs & development", icon: "users",
    challenge: "Programs must prove impact to donors while running lean teams across remote sites.",
    solution: "M&E dashboards, research and data collection, learning platforms and rural connectivity.",
    stack: ["Neural Data Intelligence", "Nova Academia", "NuroSpace"],
    outcomes: ["Donor-ready impact reporting", "Field data collected and cleaned faster", "Teams trained wherever they are"] },
  { id: "logistics", name: "Logistics & transport", icon: "route",
    challenge: "Fleets, drivers and consignments tracked over phone calls, so delays and fuel leaks are found too late.",
    solution: "Route planning and delivery tracking in Wholesale OS, driver and customer messaging on NuroDial, and live fleet dashboards.",
    stack: ["Wholesale OS", "NuroDial", "Neural Data Intelligence", "Neural Pay"],
    outcomes: ["Every consignment visible from depot to doorstep", "Customers updated automatically on WhatsApp", "Cost per trip and on-time rate on one dashboard"] },
  { id: "ecom", name: "eCommerce & trade", icon: "shopping-cart",
    challenge: "Orders arrive on WhatsApp, Instagram and the website, while stock and payments live somewhere else.",
    solution: "Retail OS e-commerce with inventory and order processing, Neural Pay checkout, and digital marketing to drive traffic.",
    stack: ["Retail OS", "Neural Pay", "NuroDial", "Neural Data Intelligence"],
    outcomes: ["Orders from every channel in one queue", "Stock that never oversells", "Customer behaviour insight to sell more"] },
  { id: "bpo", name: "BPO & call centers", icon: "phone-call",
    challenge: "Agents juggling tools, performance hard to measure, and peak demand hard to staff.",
    solution: "Call Center and BPO SaaS with predictive dialing, routing, workflow automation and performance tracking.",
    stack: ["NuroDial", "Neural Voice", "Neural Data Intelligence", "Nova Academia"],
    outcomes: ["Smarter routing and dialing", "Live agent and SLA performance", "Faster agent onboarding and training"] }
];

/* ---------- Ways to work with us ---------- */
window.NCE_MODELS = [
  { name: "Contract outsourcing", icon: "briefcase", tag: "Monthly · quarterly · annual", d: "IT support, telemarketing, customer service and training delivered by our team over an agreed term and scope." },
  { name: "Project engagements", icon: "target", tag: "Fixed scope", d: "Market research, lead generation, a new website or a system rollout — delivered within a defined time frame." },
  { name: "Retainers", icon: "repeat", tag: "Ongoing", d: "Dedicated, continuous access to digital marketing, customer support or IT — predictable for you and us." },
  { name: "SaaS subscriptions", icon: "cloud", tag: "Tiered plans", d: "Our platforms on monthly or annual plans, with tiers for different sizes, features and support levels." },
  { name: "Customization & integration", icon: "workflow", tag: "Bespoke", d: "We adapt platforms to your industry and connect them to the systems you already run." },
  { name: "Consulting & licensing", icon: "lightbulb", tag: "Advisory", d: "Process optimization and digital transformation advice, or licensed deployments with maintenance and support." }
];

/* ---------- FAQ ---------- */
window.NCE_FAQ = [
  ["What exactly does Neural Cloud Enterprise do?", "We combine two things most companies buy separately: people-powered business process outsourcing (IT support, telemarketing, research, marketing, design and training) and industry-specific SaaS platforms (CRM, pharmacy, distribution, retail, education, connectivity, payments and more). You can use either, but they're designed to work together."],
  ["Do you only work with companies in Zambia?", "No. We have a strong local presence in Zambia and serve international clients too. Global companies use us for cost-effective, high-quality BPO, and our cloud platforms work wherever your teams are."],
  ["We're a small business. Is this too much for us?", "Not at all. SMEs get high-touch, cost-effective packages with simple onboarding — for example Retail OS with Neural Pay, or a digital marketing retainer. Enterprises get scalable, customizable solutions for complex needs."],
  ["Can you customize a platform or integrate it with our systems?", "Yes. Customization and integration are a core service: we adapt our platforms to your workflows and industry rules and connect them to the systems you already run."],
  ["How do you handle security and data protection?", "Systems are designed with role-based access, audit trails, encryption, backups and secure cloud infrastructure, aligned with regulations such as GDPR and HIPAA and local data protection laws — especially important for finance and healthcare clients."],
  ["What support do we get after go-live?", "Every client gets a dedicated account manager. SaaS clients can add premium 24/7 technical support, and all clients get onboarding, training, regular performance reviews and a customer success plan."],
  ["How do we get started?", "Book a free consultation using the form below, message us on WhatsApp, or chat with Nuro, our assistant. We'll understand your goals, recommend a solution and send a clear proposal."]
];

/* ---------- Chatbot knowledge ---------- */
window.NCE_BOT = {
  greeting: "Hi, I'm Nuro ☁️ — Neural Cloud's assistant. I can explain our platforms and services, help you find the right fit, or connect you with our team. What brings you here today?",
  quick: ["Our platforms", "BPO services", "Pricing", "Book a consultation", "Talk on WhatsApp"],
  intents: [
    { k: ["price", "pricing", "cost", "how much", "plan", "subscription", "fee", "quote"], a: "Pricing depends on what you need. SaaS platforms run on monthly or annual subscription tiers; BPO work is available as contract, project or retainer; customization and integration are quoted per scope. Share a few details and we'll send a tailored proposal — want me to take them now?", lead: true },
    { k: ["bpo", "outsourc", "service", "telemarket", "call center", "it support", "marketing", "design", "research", "content", "training"], a: "Our BPO and digital services team covers:<ul><li>IT support & data analytics</li><li>Telemarketing, lead generation & market research</li><li>Digital marketing, graphic design & content</li><li>Web & app design</li><li>eLearning & corporate training</li></ul>Which of these are you looking at?" },
    { k: ["security", "secure", "gdpr", "hipaa", "compliance", "privacy", "data protection"], a: "Security is built in: role-based access, audit trails, encryption, backups and secure cloud hosting, aligned with GDPR, HIPAA and local data protection laws. Our finance and healthcare clients rely on this." },
    { k: ["where", "location", "zambia", "office", "based", "country", "international"], a: "We're based in Zambia and serve clients locally and internationally — combining local insight with global standards and competitive rates." },
    { k: ["support", "24/7", "help desk", "after", "maintenance"], a: "Every client gets a dedicated account manager, onboarding and training. SaaS clients can add premium 24/7 support with advanced troubleshooting and system updates." },
    { k: ["sme", "small business", "startup", "shop"], a: "For SMEs we keep things simple and affordable — Retail OS for POS and stock, Neural Pay for payments, plus marketing packages to grow. Want a recommendation for your business?" , lead: true },
    { k: ["job", "career", "hiring", "vacanc", "intern"], a: "We're growing our teams in customer success, software, data and AI. Send your CV and the role you're interested in to <a href='mailto:{email}'>{email}</a>." },
    { k: ["ai", "chatbot", "automation", "machine learning", "agent"], a: "We put AI to practical work: AI agents in NuroDial that support customers and summarise conversations, predictive analytics that flag churn risk, and workflow automation that removes manual steps. Nova Academia also runs AI training for teams." }
  ]
};

/* ---------- Platform story (dial panels) ----------
   tag: short category · h: headline [plain, underlined] · theme: dark | cream | gold · tint: app-icon gradient */
window.NCE_STORY = {
  nurodial:  { tag: "Communication", h: ["Every conversation.", "One inbox."],            theme: "dark",  tint: ["#5271FF", "#06B6D4"] },
  nuropharm: { tag: "Health",        h: ["Never sell an", "expired pack again."],        theme: "cream", tint: ["#10B981", "#047857"] },
  wholesale: { tag: "Distribution",  h: ["Warehouse to doorstep.", "Tracked."],           theme: "dark",  tint: ["#F59E0B", "#B45309"] },
  retail:    { tag: "Commerce",      h: ["Sell more.", "Know more."],                     theme: "gold",  tint: ["#FFDE59", "#F5B400"] },
  school:    { tag: "Education",     h: ["Fees, exams and parents.", "Connected."],       theme: "dark",  tint: ["#8B5CF6", "#5B21B6"] },
  nurospace: { tag: "Connectivity",  h: ["Bring the whole campus", "online."],             theme: "cream", tint: ["#06B6D4", "#0E7490"] },
  nova:      { tag: "Learning",      h: ["Skills that", "move careers."],                 theme: "dark",  tint: ["#EC4899", "#9D174D"] },
  pay:       { tag: "FinTech",       h: ["Get paid.", "Every way."],                      theme: "gold",  tint: ["#16A34A", "#065F46"] },
  nep:       { tag: "Enterprise",    h: ["One login.", "Your whole business."],           theme: "dark",  tint: ["#00214D", "#5271FF"] },
  // Not on the dial: icon colours only
  gov:       { tag: "Government",    tint: ["#0EA5E9", "#1E3A8A"] },
  cloudp:    { tag: "Cloud",         tint: ["#38BDF8", "#2563EB"] },
  voice:     { tag: "Voice",         tint: ["#F97316", "#C2410C"] },
  managed:   { tag: "Managed IT",    tint: ["#64748B", "#1E293B"] },
  data:      { tag: "Data",          tint: ["#22D3EE", "#0E7490"] },
  ailabs:    { tag: "AI",            tint: ["#FFDE59", "#C48A00"] },
  yowifi:    { tag: "Marketplace",   tint: ["#A855F7", "#6D28D9"] }
};

/* ---------- The route: divisions as districts, products/services as exits ---------- */
window.NCE_DISTRICTS = [
  { id: "software", name: "Software Avenue", color: "#5271FF", title: "Run the whole operation.",
    sub: "Industry platforms for the businesses that keep Africa moving: pharmacies, distributors, shops, schools and contact centres.",
    chips: ["Built for local workflows and rules", "Multi-branch from day one", "Works on the devices you already have"],
    media: { type: "arches", imgs: ["pharmacy", "market", "classroom", "agents"] },
    exits: ["nurodial", "nuropharm", "wholesale", "retail", "school", "gov"] },
  { id: "cloud", name: "Cloud & Data Way", color: "#06B6D4", title: "Always on. Always close.",
    sub: "Connectivity, hosting, voice and data intelligence that keep your platforms fast, safe and measurable.",
    chips: ["Managed hosting, backups and recovery", "Dashboards, KPIs and forecasting", "Campus, hospital and rural networks"],
    media: { type: "video", src: "datacenter", poster: "datacenter-poster" },
    exits: ["nurospace", "cloudp", "voice", "managed", "data", "ailabs"] },
  { id: "people", name: "People Street", color: "#FFDE59", title: "A team that works like yours.",
    sub: "Business process outsourcing from Zambia: trained people, clear SLAs and the tools to prove the work.",
    chips: ["Contract, project or retainer", "Dedicated account manager", "Local insight, global standards"],
    media: { type: "video", src: "callcenter", poster: "callcenter-poster" },
    exits: [{ name: "Customer service & contact centre", icon: "headset", d: "Voice, WhatsApp, email and chat teams", interest: "BPO services" },
            { name: "IT support & services", icon: "server", d: "Remote and on-site support", interest: "BPO services" },
            { name: "Telemarketing & leads", icon: "phone-outgoing", d: "Qualified pipeline, every week", interest: "BPO services" },
            { name: "Market research", icon: "search", d: "Markets, trends and competitors", interest: "Data & analytics" },
            { name: "Digital marketing", icon: "megaphone", d: "SEO, social and content that converts", interest: "Digital marketing" },
            { name: "Design, web & apps", icon: "palette", d: "Brand, websites and mobile apps", interest: "Web & app design" },
            { name: "Training & consulting", icon: "presentation", d: "Upskilling and digital transformation", interest: "Training" }] },
  { id: "growth", name: "Growth Row", color: "#16A34A", title: "Money, skills and scale.",
    sub: "Collect payments, upskill your people and bring every system under one login as you grow.",
    chips: ["Wallets, gateways and billing", "Courses and certifications", "One platform for CRM, ERP and HR"],
    media: { type: "image", src: "women" },
    exits: ["pay", "nova", "yowifi", "nep"] }
];

/* ---------- Nuro AI: questions it can answer (illustrative) ---------- */
window.NCE_ASK = [
  { q: "Which branch is running low on stock?", icon: "package", t: "NuroPharm OS", a: "Kabwata is below reorder level on 6 items. I've drafted a transfer from Woodlands so you don't need to buy more." },
  { q: "Summarise today's customer calls.", icon: "headset", t: "NuroDial", a: "212 conversations, 91% resolved first time. Billing questions are up; I've tagged the 14 that need a callback." },
  { q: "Who still owes school fees?", icon: "graduation-cap", t: "School OS", a: "38 families have a balance this term. Want me to send a friendly reminder with a payment link?" },
  { q: "Is our campus network healthy?", icon: "radio-tower", t: "NuroSpace", a: "41 of 42 mesh nodes are online. Library node 7 dropped at 09:12, and a technician has been notified." }
];

/* ---------- Extra stock photography (Pexels, free to use under the Pexels licence) ----------
   Served from Pexels' CDN. To host them yourself, download each one into assets/media/
   and replace the URL with the file name (without .jpg). */
window.NCE_PX = (() => {
  const px = (id, w = 1400) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  return {
    truck: px(37102469), warehouse: px(9090940), tower: px(2352277), gov: px(33806113), mobile: px(8052215),
    cityAerial: px(36964425), dataWoman: px(1181354), marketWoman: px(34523107), road: px(35437902)
  };
})();
