import type { ServiceCategory } from "./types";

export const graphicDesigningCategory: ServiceCategory = {
  slug: "graphic-designing",
  title: "Graphic Designing Services",
  shortTitle: "Graphic Designing",
  intro:
    "Design that makes your brand impossible to ignore. From logos and brand identity to social creative, packaging and presentations — More Visible delivers clean, professional graphic design that works everywhere your brand shows up.",
  metaTitle: "Graphic Designing Services — Logo, Brand & Creative Design | More Visible",
  metaDescription:
    "Professional graphic design: logo design, brand identity, social media posts & ad creatives, banners, flyers, business cards, infographics, thumbnails, presentations and packaging design.",
  services: [
    {
      slug: "logo-design",
      title: "Logo Design",
      desc: "Distinctive, versatile logo design that captures your brand and works at every size.",
      features: ["Multiple concept options", "Unlimited revisions within scope", "Full file package (SVG, PNG, EPS)", "Color & monochrome versions", "Usage guidelines", "Social profile kits"],
      faqs: [
        { q: "How many logo concepts do we get?", a: "Typically 2–3 distinct concepts, refined into one polished final logo with full file formats." },
        { q: "Who owns the final logo?", a: "You do. Full ownership and source files transfer to you on delivery." },
      ],
    },
    {
      slug: "brand-identity-design",
      title: "Brand Identity Design",
      desc: "A complete visual identity system — logo, colors, typography and guidelines that keep your brand consistent everywhere.",
      features: ["Logo & wordmark suite", "Color palette & typography", "Brand guidelines document", "Stationery & templates", "Social media kit", "Brand asset library"],
      faqs: [
        { q: "What's included in brand identity?", a: "Logo suite, colors, fonts, graphic elements, templates and a guidelines document so anyone can apply the brand correctly." },
        { q: "Can you rebrand an existing business?", a: "Yes — rebranding with evolution rather than revolution is a specialty." },
      ],
    },
    {
      slug: "social-media-post-design",
      title: "Social Media Post Design",
      desc: "Scroll-stopping social creatives — consistent, on-brand and designed for engagement.",
      features: ["Feed post templates", "Story & reel covers", "Carousel designs", "Seasonal campaign sets", "Platform-optimized sizing", "Editable source files"],
      faqs: [
        { q: "Do you design for every platform?", a: "Yes — Instagram, Facebook, LinkedIn, TikTok, Pinterest and more, sized and styled for each." },
        { q: "Can we get templates to reuse?", a: "Yes — editable templates are included so your team can keep creating on-brand posts." },
      ],
    },
    {
      slug: "social-media-ad-creatives",
      title: "Social Media Ad Creatives",
      desc: "Ad creatives engineered to stop the scroll and drive clicks — designed for performance.",
      features: ["Static & animated ad sets", "A/B creative variations", "Platform-specific formats", "Hook-driven visuals", "CTA-focused design", "Performance-informed iterations"],
      faqs: [
        { q: "How many ad variants do we get?", a: "Campaigns include multiple creative variations for testing — typically 3–6 per campaign concept." },
        { q: "Do you design for Google Display too?", a: "Yes — display banner sets in all standard sizes are included." },
      ],
    },
    {
      slug: "website-banner-design",
      title: "Website & Banner Design",
      desc: "Website graphics that elevate the experience — hero banners, feature graphics and campaign visuals.",
      features: ["Hero & slider banners", "Feature & promo graphics", "Web ad formats", "Landing page visuals", "Icon & illustration sets", "Responsive asset sizing"],
      faqs: [
        { q: "Do you follow our website's design style?", a: "Yes — we match your existing design system or create visual direction that fits your brand." },
        { q: "What formats are delivered?", a: "Web-optimized PNG/WebP plus source files, sized for every placement." },
      ],
    },
    {
      slug: "flyer-brochure-design",
      title: "Flyer & Brochure Design",
      desc: "Print-ready flyers and brochures that inform, persuade and look premium in hand.",
      features: ["Single & multi-page layouts", "Print-ready file setup", "Bleed & color accuracy", "Custom illustration & icons", "Digital versions included", "Multiple format delivery"],
      faqs: [
        { q: "Do you handle print specifications?", a: "Yes — bleed, CMYK and resolution are set correctly for your printer's requirements." },
        { q: "Can we get both print and digital versions?", a: "Yes — every project includes web-friendly versions alongside print files." },
      ],
    },
    {
      slug: "business-card-design",
      title: "Business Card Design",
      desc: "Business cards that make the right first impression — clean, memorable and print-perfect.",
      features: ["Standard & custom sizes", "Double-sided designs", "Premium finish options", "Print-ready artwork", "QR code integration", "Full team variations"],
      faqs: [
        { q: "Can you manage the printing too?", a: "We prepare perfect print files and can coordinate with your printer or recommend options." },
        { q: "Do you design for the whole team?", a: "Yes — one design system with per-person variations keeps the whole team consistent." },
      ],
    },
    {
      slug: "infographic-design",
      title: "Infographic Design",
      desc: "Complex information made clear and shareable — data visualization that earns attention.",
      features: ["Data visualization design", "Long-form & social formats", "Custom icons & illustrations", "Branded templates", "Research & copy support", "Source file delivery"],
      faqs: [
        { q: "Do we need to provide the data?", a: "Share your data and message goals — we handle structure, storytelling and design." },
        { q: "Can infographics support SEO?", a: "Yes — well-designed infographics attract links and shares that build authority." },
      ],
    },
    {
      slug: "youtube-thumbnail-design",
      title: "YouTube Thumbnail Design",
      desc: "Thumbnails that earn the click — high-contrast, curiosity-driven and consistently branded.",
      features: ["Click-optimized concepts", "A/B thumbnail variants", "Series & channel branding", "Text & face composition", "CTR-focused design", "Fast turnaround"],
      faqs: [
        { q: "Do thumbnails really affect views?", a: "Dramatically — thumbnail and title together determine whether impressions become views." },
        { q: "Can we get a consistent channel style?", a: "Yes — thumbnail systems keep your channel visually recognizable while optimizing for clicks." },
      ],
    },
    {
      slug: "presentation-design",
      title: "Presentation Design",
      desc: "Presentations that command attention — pitch decks, sales decks and corporate presentations.",
      features: ["Pitch & sales decks", "Template systems", "Data slide design", "Visual storytelling", "Speaker-ready polish", "PowerPoint & Google Slides"],
      faqs: [
        { q: "Can you work from our existing slides?", a: "Yes — we redesign existing decks as well as building from scratch." },
        { q: "What formats do we receive?", a: "Editable PowerPoint/Google Slides plus PDF exports." },
      ],
    },
    {
      slug: "packaging-design",
      title: "Packaging Design",
      desc: "Packaging that sells from the shelf — distinctive design with production-ready artwork.",
      features: ["Structural & visual design", "Label & dieline setup", "Multi-SKU systems", "Print-ready artwork", "Mockup presentations", "Compliance-aware layouts"],
      faqs: [
        { q: "Do you handle print-ready packaging files?", a: "Yes — dielines, bleed, color profiles and manufacturer specifications are all covered." },
        { q: "Can you design for a whole product line?", a: "Yes — packaging systems keep ranges cohesive while giving each product its own identity." },
      ],
    },
  ],
};

export const videoEditingCategory: ServiceCategory = {
  slug: "video-editing",
  title: "Basic Video Editing Services",
  shortTitle: "Video Editing",
  intro:
        "Sharp, social-ready video editing that keeps your content consistent and engaging. From YouTube videos and Instagram Reels to podcasts and captions — More Visible handles the everyday editing that keeps your channels active, without the complexity of full-scale production.",
  metaTitle: "Basic Video Editing Services — YouTube, Reels & Social Video | More Visible",
  metaDescription:
    "Affordable video editing for YouTube, Instagram Reels, TikTok, Shorts, promos, podcasts and talking heads — plus captions, subtitles, motion graphics basics and formatting.",
  services: [
    {
      slug: "youtube-video-editing",
      title: "YouTube Video Editing",
      desc: "Clean, engaging YouTube edits — pacing, cuts and polish that keep viewers watching.",
      features: ["Jump cut & pacing edits", "Intro & outro sequences", "B-roll & graphics integration", "Audio cleanup & leveling", "Thumbnail coordination", "Consistent episode style"],
      faqs: [
        { q: "How long is the turnaround?", a: "Standard turnaround is 2–4 business days per video, with rush options available." },
        { q: "What do we need to provide?", a: "Raw footage and any brand assets or direction — we handle the rest." },
      ],
    },
    {
      slug: "instagram-reels-editing",
      title: "Instagram Reels Editing",
      desc: "Fast, trendy Reels edits designed to hook viewers in the first second.",
      features: ["Hook-driven openings", "Trending audio integration", "Text overlays & captions", "Smooth transitions", "Brand-consistent styling", "9:16 optimized export"],
      faqs: [
        { q: "Do you follow current trends?", a: "Yes — edits are styled for what's working on the platform right now while staying on-brand." },
        { q: "Can you edit from long-form content?", a: "Absolutely — repurposing long videos into Reels is one of the most popular requests we handle." },
      ],
    },
    {
      slug: "tiktok-video-editing",
      title: "TikTok Video Editing",
      desc: "Native-feeling TikTok edits — authentic, fast-paced and built for the platform's audience.",
      features: ["Platform-native pacing", "Text & caption styling", "Sound design & sync", "Trend-aware formatting", "Series content systems", "9:16 export & delivery"],
      faqs: [
        { q: "Should TikToks feel polished or raw?", a: "Native. We match the platform's conventions — over-polished content often underperforms on TikTok." },
        { q: "Can we supply clips filmed on a phone?", a: "Yes — most TikTok content is phone-shot and that works perfectly." },
      ],
    },
    {
      slug: "youtube-shorts-editing",
      title: "YouTube Shorts Editing",
      desc: "Vertical Shorts optimized for reach — punchy edits that turn views into subscribers.",
      features: ["Short-form pacing", "Loop-friendly endings", "Caption & text design", "Channel branding", "Hook testing variations", "9:16 delivery"],
      faqs: [
        { q: "How long should a Short be?", a: "Under 60 seconds — but the right length depends on your content, and we edit to maximize completion rate." },
        { q: "Can Shorts be cut from existing videos?", a: "Yes — repurposing your long-form library into Shorts is a smart, low-cost content engine." },
      ],
    },
    {
      slug: "social-media-video-editing",
      title: "Social Media Video Editing",
      desc: "Multi-platform video edits from one footage set — consistent content everywhere you post.",
      features: ["Multi-platform versions", "Feed, story & reel formats", "Branded intro/outro", "Caption & subtitle work", "Content calendar support", "Batch editing workflows"],
      faqs: [
        { q: "Can one video work for every platform?", a: "We edit platform-specific versions from shared source footage so each post feels native where it lands." },
        { q: "Do you handle content batching?", a: "Yes — batch editing workflows keep weeks of content flowing from single shoot days." },
      ],
    },
    {
      slug: "promotional-video-editing",
      title: "Promotional Video Editing",
      desc: "Promo edits that sell the moment — product launches, offers and brand promos.",
      features: ["Story-driven promo edits", "Music & sound design", "Text & callout graphics", "Logo & brand integration", "Multi-length versions", "Platform-optimized exports"],
      faqs: [
        { q: "What makes a promo video work?", a: "A clear message, strong opening and a single call to action — plus pacing that keeps energy up." },
        { q: "How many versions will we get?", a: "Typically a hero edit plus cutdowns for different placements and durations." },
      ],
    },
    {
      slug: "business-corporate-video-editing",
      title: "Business & Corporate Video Editing",
      desc: "Professional corporate edits — company profiles, updates, training and event recaps.",
      features: ["Corporate profile edits", "Internal communications", "Event highlight edits", "Training video editing", "Professional tone & pacing", "Brand compliance"],
      faqs: [
        { q: "Can you match our corporate brand guidelines?", a: "Yes — corporate edits follow your brand standards for colors, fonts, logo usage and tone." },
        { q: "Do you sign NDAs for internal footage?", a: "Yes — confidentiality for internal and unreleased content is standard practice for us." },
      ],
    },
    {
      slug: "podcast-video-editing",
      title: "Podcast Video Editing",
      desc: "Podcast video edits and clip packages — full episodes plus the short clips that grow shows.",
      features: ["Multi-cam sync & cuts", "Audio cleanup & leveling", "Full episode edits", "Highlight clip packages", "Lower thirds & branding", "Platform-optimized exports"],
      faqs: [
        { q: "Do you edit audio-only podcasts too?", a: "Yes — audio cleanup and mastering are available alongside video editing." },
        { q: "How many clips per episode?", a: "Typically 3–5 highlight clips sized for Shorts, Reels and TikTok." },
      ],
    },
    {
      slug: "talking-head-video-editing",
      title: "Talking Head Video Editing",
      desc: "Polished talking-head edits — clean cuts, strong audio and graphics that keep viewers engaged.",
      features: ["Jump cut & filler removal", "Audio repair & leveling", "B-roll overlay editing", "Captions & callouts", "Zoom & framing enhancement", "Consistent series styling"],
      faqs: [
        { q: "Can you fix imperfect audio?", a: "Yes — noise reduction, leveling and clarity improvements are part of every talking-head edit." },
        { q: "What if my delivery has lots of mistakes?", a: "That's normal — we cut mistakes, pauses and filler so the final delivery feels effortless." },
      ],
    },
    {
      slug: "basic-motion-graphics-transitions",
      title: "Basic Motion Graphics & Transitions",
      desc: "Simple motion graphics that add polish — animated text, logo stings and clean transitions.",
      features: ["Animated text & titles", "Logo stings & intros", "Lower thirds & callouts", "Smooth transitions", "Social motion templates", "Source files included"],
      faqs: [
        { q: "What counts as 'basic' motion graphics?", a: "Animated text, icons, simple infographics, logo animation and transitions — not complex 3D or character animation." },
        { q: "Can you create an animated logo intro?", a: "Yes — clean logo stings for intros, outros and social content are a core part of this service." },
      ],
    },
    {
      slug: "captions-subtitles",
      title: "Captions & Subtitles",
      desc: "Accurate captions and subtitles — accessible, engaging and ready for every platform.",
      features: ["Auto-accurate captioning", "Styled caption design", "SRT & burned-in options", "Multi-language subtitles", "Platform-specific formats", "Proofreading included"],
      faqs: [
        { q: "Why do captions matter?", a: "Most social video is watched without sound. Captions keep your message landing and improve accessibility." },
        { q: "Do you provide subtitle files?", a: "Yes — SRT/VTT files and burned-in caption styles, whichever your platform needs." },
      ],
    },
    {
      slug: "video-resizing-formatting",
      title: "Video Resizing & Formatting",
      desc: "One edit, every format — reframe and export your video for every platform and placement.",
      features: ["Aspect ratio conversions", "9:16, 1:1 & 16:9 exports", "Platform-specific compression", "Safe-zone framing", "Batch reformatting", "Fast turnaround"],
      faqs: [
        { q: "Can you reframe landscape video for vertical?", a: "Yes — smart reframing keeps the subject centered and the content watchable in every aspect ratio." },
        { q: "What export settings do you use?", a: "Platform-optimized settings for each destination so quality holds up everywhere." },
      ],
    },
  ],
};
