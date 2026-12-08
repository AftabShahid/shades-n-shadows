/* =====================================================================
   SHADES N SHADOWS — WEBSITE CONTENT
   ---------------------------------------------------------------------
   This one file holds ALL the words, products, images and contact
   details used by the website. To change the site, edit this file only.

   Sources: Company Profile 2026 R01 (PDF), Corporate Presentation 2026
   (PPTX) and the SHADES / INTERIORS / EXTERIORS photo folders.

   How to edit
   - Text: change anything between quotes. Keep the quotes and commas.
   - Add a product: copy one product block { ... }, paste it in the
     same list, give it a new unique "id" (lowercase-with-dashes).
   - Photos live in /assets/<division>/. List them in "images"; the
     first image is the product's cover photo.
   - "inProfile: false" marks products that appear in the photo folders
     but NOT in the company profile. Confirm or remove them.
   - Look for "TODO" for things the company still needs to confirm.
   ===================================================================== */

window.SNS = {

  /* ------------------------------------------------------------------
     COMPANY
     ------------------------------------------------------------------ */
  company: {
    name: "Shades N Shadows",
    shortName: "SnS",
    tagline: "The Art of Light & Shades",
    positioning: "Integrated Architectural Solutions",
    location: "Ajman, United Arab Emirates",
    serviceArea: "United Arab Emirates",
    sectors: ["Residential", "Commercial", "Hospitality"],
    capabilities: ["Design", "Supply", "Installation", "After-Sales Service"],
    logo: "assets/brand/logo-mark.jpg",

    // One-paragraph intro (Profile, page 1)
    intro: "We deliver customized window coverings, interior finishes and outdoor shading solutions for residential, commercial and hospitality spaces. From technical design to installation, we bring comfort, functionality and distinctive design to every project.",

    // About Us (Presentation, slide 2)
    aboutHeadline: "Creating Functional & Inspiring Spaces",
    about: "Shades N Shadows is a specialized solutions provider offering customized window coverings, architectural interior finishes and outdoor shading systems for residential, commercial and hospitality spaces. From technical design and product selection to supply and installation, we deliver integrated solutions that combine functionality, comfort, aesthetics and distinctive design.",

    coreFocus: [
      "Customized architectural solutions",
      "Technical design and product expertise",
      "Quality materials and workmanship",
      "Competitive commercial solutions",
      "Professional installation and after-sales support"
    ],

    // Vision, mission, values (Presentation, slide 3)
    vision: "To become a trusted architectural solutions provider in the UAE, recognized for innovative products, quality workmanship and customer-focused service.",
    mission: "To deliver customized, functional and aesthetically refined shading, interior and exterior solutions through technical expertise, quality products and reliable project execution.",
    values: ["Quality", "Innovation", "Integrity", "Technical Excellence", "Customer Focus", "Commitment"]
  },

  /* ------------------------------------------------------------------
     CONTACT
     ------------------------------------------------------------------ */
  contact: {
    headline: "Let’s Create Exceptional Spaces Together",
    intro: "For projects & enquiries, please contact:",
    // TODO: confirm spelling of the email domain ("shadsnshadow.com" — the company name is "Shades N Shadows").
    email: "info@shadsnshadow.com",
    address: ["CWS-2V-196390, 26th Floor", "Amber Gem Tower", "Ajman, UAE"],
    mapQuery: "Amber Gem Tower, Ajman, UAE",
    // TODO: add WhatsApp number if the company uses one (digits only, e.g. "971556015639").
    whatsapp: "",
    // TODO: add office hours, landline, social links when available.
    hours: "",
    social: { instagram: "", linkedin: "", facebook: "" },
    team: [
      { name: "Syed Inamullah", role: "Manager – Technical Sales & Operations", phone: "055 601 5639", tel: "+971556015639" },
      // TODO: Engg. Mohammed and Engg. Junaid show the SAME number in both the profile and the presentation. Confirm each.
      { name: "Engg. Mohammed", role: "Manager – Technical & Commercial", phone: "055 729 6860", tel: "+971557296860" },
      { name: "Engg. Junaid", role: "Manager – Design & Engineering", phone: "055 729 6860", tel: "+971557296860" }
    ],
    // What a visitor can ask about in the enquiry form
    enquiryTypes: ["Shades", "Interior", "Exterior", "Full project (multiple divisions)", "After-sales service"]
  },

  /* ------------------------------------------------------------------
     PAGES — menu labels and the words on each page
     ------------------------------------------------------------------ */
  nav: [
    { id: "home",     label: "Home" },
    { id: "products", label: "Products" },
    { id: "about",    label: "About" },
    { id: "services", label: "Services" },
    { id: "contact",  label: "Contact" }
  ],

  pages: {
    home: {
      eyebrow: "Shades · Interior · Exterior",
      title: "The art of light & shades",
      lead: "Customized window coverings, interior finishes and outdoor shading for residential, commercial and hospitality spaces across the UAE.",
      // Full-width photo: needs to be at least ~1800px wide to stay sharp.
      heroImage: "assets/shades/curtains-ripplefold-main-sheer-02.jpg",
      primaryCta: "Explore products",
      secondaryCta: "Request a consultation",
      chooserTitle: "Choose a space. See what fits.",
      chooserLead: "Pick a division and browse the products we design, supply and install.",
      statement: "From technical design to installation, we bring comfort, functionality and distinctive design to every project.",
      ctaTitle: "Have a project in mind?",
      ctaLead: "Tell us about the space. Our team will assess your requirements and come back with a tailored proposal.",

      /* ---- HOME PAGE TOUR (index.html) ----------------------------------
         Scrolling flies down from the air, along the street and through a
         home. Each stop shows the products that suit that space.
         "products" lists product ids from the PRODUCTS section below.
         ------------------------------------------------------------------ */
      tour: {
        heroTitle: ["The art of", "light & shades"],
        heroCardEyebrow: "Integrated architectural solutions",
        heroCardText: "products across three divisions",
        enterLabel: "Enter the home",
        scrollHint: "Scroll to enter the home",
        walkLabel: "Walk to the house",
        shopHint: "Tap anything we make to see every collection for that spot",
        fitsLead: "Everything we make for this spot:",
        loading: "Loading the next room…",

        // SHOP THE ROOM — tapping an object lists its collection first, then these
        // other collections made for the same spot. Together they cover every product.
        fits: {
          "curtains-drapery":     ["roller-blinds", "vision-duplex-blinds", "roman-blinds", "venetian-blinds", "wooden-venetian-blinds", "honeycomb-blinds"],
          "gypsum-ceilings":      ["stretch-fabric-ceilings", "felt-ceilings", "panel-ceilings", "skylight-shading"],
          "glass-folding-doors":  ["glass-partitions", "polycarbonate-shutters"],
          "woodworks":            ["fabric-wall-panels", "painting-wallpaper"],
          "kitchen-cabinets":     ["office-cabinets", "woodworks"],
          "civil-works":          ["outdoor-architectural-elements", "swing-sliding-gates", "wooden-decking"],
          "wooden-decking":       ["wooden-cabanas", "civil-works"],
          "bioclimatic-pergolas": ["retractable-pergolas", "fixed-pergolas", "soft-fold-pergolas", "sail-shades", "fixed-fabric-shades", "awnings", "outdoor-mashrabiya", "wooden-cabanas"]
        },

        // Popup shown once per visit when the visitor reaches the street
        popup: {
          eyebrow: "Shades N Shadows",
          title: ["Find the right finish", "for your space"],   // second line is set in italic
          text: "Explore window treatments, wall panelling and outdoor shading for your home.",
          cta: "Explore SNS Collections", href: "pages.html#/products",
          dismiss: "Continue the tour"
        },

        // Panel beside the street while the visitor walks to the house
        intro: {
          eyebrow: "Who we are",
          title: ["One team,", "three divisions"],
          text: "We design, supply and install window coverings, interior finishes and outdoor shading for homes, offices and hotels across the UAE."
        },

        // Short design notes shown while the camera moves between rooms (no objects to click then)
        ideas: {
          path:    { eyebrow: "Idea · Privacy", title: "Privacy starts at the window",
                     text: "In bedrooms, pair a sheer with a privacy curtain: daylight when you want it, a closed room when you don’t." },
          living:  { eyebrow: "Idea · Curtains", title: "Sheers soften daylight",
                     text: "A sheer layer diffuses harsh sun and keeps the view, so a glazed room stays bright without the glare." },
          kitchen: { eyebrow: "Idea · Wall panelling", title: "Panelling adds texture",
                     text: "Timber panelling and joinery bring warmth and depth to a wall, and tie cabinetry into the rest of the room." },
          terrace: { eyebrow: "Idea · Outdoor shading", title: "Shade makes outdoor space liveable",
                     text: "Pergolas and fabric shades turn a sun-exposed terrace into a comfortable place to sit, from morning to evening." },
          pergola: { eyebrow: "Idea · Pergolas", title: "Shade you can adjust",
                     text: "Bioclimatic louvres rotate: open them to the breeze and winter sun, close them against summer heat and rain." }
        },

        // Footer at the end of the tour
        footer: {
          eyebrow: "Get in touch",
          title: ["Ready when", "you are"],
          text: "Browse the collections, or tell us about your space and our team will come back with a tailored proposal.",
          browse: "Browse collections", browseHref: "pages.html#/products",
          enquire: "Request a consultation", enquireHref: "pages.html#/contact",
          collections: [
            { label: "Window Treatments", href: "pages.html#/products/shades" },
            // TODO: confirm — no dedicated wall-panelling collection yet; Woodworks covers timber panelling.
            { label: "Wall Panelling",    href: "pages.html#/product/woodworks" },
            { label: "Outdoor Shading",   href: "pages.html#/products/exterior" }
          ],
          // TODO: add Privacy Policy / Terms pages when they exist, e.g. { label: "Privacy", href: "pages.html#/privacy" }
          legal: []
        },
        stops: [
          { id: "arrival", label: "Arrival" },
          { id: "approach", label: "Approach", division: "exterior",
            title: "The approach",
            text: "Gates, outdoor features and finishing works that set the tone before you reach the door.",
            products: ["swing-sliding-gates", "outdoor-architectural-elements", "civil-works", "fixed-pergolas"],
            next: "Step inside",
            // SHOP THE ROOM — clickable objects in this view, listed back to front.
            // points: polygon on an 800×450 grid laid over the photo (0,0 = top left).
            // product: opens that collection · sold:false = not something we sell (blocks clicks, opens nothing)
            hotspots: [
              { label: "Sheer curtains", product: "curtains-drapery", points: "427,256 470,256 470,334 427,334" },
              { label: "Sheer curtains", product: "curtains-drapery", points: "480,256 527,256 527,326 480,326" },
              { label: "Sheer curtains", product: "curtains-drapery", points: "606,262 633,262 633,322 606,322" },
              { label: "Stone garden wall", product: "civil-works", points: "391,317 538,314 543,352 540,372 522,398 470,394 398,386 389,350" },
              { label: "Stone garden wall", product: "civil-works", points: "604,331 700,326 800,330 800,392 760,398 612,393 604,360" },
              { label: "Stone path", product: "civil-works", points: "545,352 600,352 606,380 640,432 572,436 548,396" }
            ] },
          { id: "living", label: "Living room", division: "shades",
            title: "The living room",
            text: "Floor-to-ceiling glass needs light control that stays out of the way: tailored curtains, roller and vision blinds, finished with seamless ceilings and flooring.",
            products: ["curtains-drapery", "roller-blinds", "vision-duplex-blinds", "gypsum-ceilings", "flooring-works"],
            next: "See the kitchen",
            hotspots: [
              { label: "Ceiling", product: "gypsum-ceilings", points: "0,0 728,0 728,48 684,118 270,121 236,121 140,112 0,74", pin: "620,98" },
              { label: "Glass sliding doors", product: "glass-folding-doors", points: "270,122 655,120 655,262 270,268" },
              { label: "Glass sliding doors", product: "glass-folding-doors", points: "684,118 728,50 728,262 684,262" },
              { label: "Timber wall panelling", product: "woodworks", points: "60,84 140,112 236,122 236,232 60,228", pin: "200,150" },
              { label: "Sheer curtains", product: "curtains-drapery", points: "236,122 270,122 270,272 236,272" },
              { label: "Sheer curtains", product: "curtains-drapery", points: "655,120 684,118 684,262 655,262" },
              { label: "Timber floor", product: "flooring-works", points: "0,330 225,300 236,272 684,262 728,330 800,330 800,450 0,450", pin: "110,400" },
              { label: "Tall kitchen cabinets", product: "kitchen-cabinets", points: "0,74 60,84 60,228 0,228" },
              { label: "Kitchen island", product: "kitchen-cabinets", points: "0,228 232,228 232,330 0,330" },
              { label: "Stone feature wall", sold: false, points: "728,48 800,40 800,330 728,330" },
              { label: "Wall art", sold: false, points: "214,172 230,172 230,216 214,216" },
              { label: "Plant", sold: false, points: "150,176 192,176 192,226 150,226" },
              { label: "Plant", sold: false, points: "268,150 306,150 306,262 268,262" },
              { label: "Outdoor chair", sold: false, points: "548,236 594,236 594,276 548,276" },
              { label: "Rug", sold: false, points: "213,300 720,300 720,372 213,372" },
              { label: "Bar stools", sold: false, points: "135,245 215,245 215,320 135,320" },
              { label: "Sofa", sold: false, points: "240,240 560,240 560,355 240,355" },
              { label: "Coffee table", sold: false, points: "412,283 548,283 548,330 412,330" },
              { label: "Armchair", sold: false, points: "555,262 712,262 712,380 555,380" },
              { label: "Pendant light", sold: false, points: "78,112 118,112 118,154 78,154" },
              { label: "Pendant light", sold: false, points: "117,122 151,122 151,160 117,160" },
              { label: "Pendant light", sold: false, points: "428,93 492,93 492,158 428,158" }
            ] },
          { id: "kitchen", label: "Kitchen", division: "interior",
            title: "The kitchen",
            text: "Tailored cabinetry, timber joinery and refined ceilings and finishes, designed and installed by one team.",
            products: ["kitchen-cabinets", "woodworks", "panel-ceilings", "glass-partitions", "painting-wallpaper"],
            next: "Step onto the terrace",
            hotspots: [
              { label: "Ceiling", product: "gypsum-ceilings", points: "0,0 800,0 800,80 382,82 322,72 160,68 0,12", pin: "185,56" },
              { label: "Glass sliding doors", product: "glass-folding-doors", points: "384,82 800,80 800,292 384,292" },
              { label: "Timber wall panelling", product: "woodworks", points: "152,68 322,72 330,80 330,292 312,292 312,232 152,232", pin: "180,180" },
              { label: "Sheer curtains", product: "curtains-drapery", points: "330,80 384,82 384,294 330,294" },
              { label: "Timber floor", product: "flooring-works", points: "0,385 300,372 318,292 800,292 800,450 0,450", pin: "150,425" },
              { label: "Kitchen cabinets", product: "kitchen-cabinets", points: "0,12 152,68 152,232 0,232", pin: "40,90" },
              { label: "Kitchen island", product: "kitchen-cabinets", points: "0,228 314,232 300,372 0,385" },
              { label: "Wall art", sold: false, points: "300,150 322,150 322,220 300,220" },
              { label: "Plant", sold: false, points: "205,155 278,155 278,232 205,232" },
              { label: "Plant", sold: false, points: "384,122 442,122 442,280 384,280" },
              { label: "Rug", sold: false, points: "282,330 800,330 800,448 282,448" },
              { label: "Bar stools", sold: false, points: "175,255 288,255 288,362 175,362" },
              { label: "Sofa", sold: false, points: "335,250 800,250 800,422 335,422" },
              { label: "Coffee table", sold: false, points: "588,308 772,308 772,386 588,386" },
              { label: "Pendant light", sold: false, points: "102,68 160,68 160,124 102,124" },
              { label: "Pendant light", sold: false, points: "155,84 208,84 208,134 155,134" },
              { label: "Pendant light", sold: false, points: "610,36 710,36 710,132 610,132" }
            ] },
          { id: "terrace", label: "Terrace", division: "exterior",
            title: "The terrace",
            text: "Pergolas, sail shades and timber decking that turn sun-exposed outdoor space into somewhere to live.",
            products: ["bioclimatic-pergolas", "retractable-pergolas", "sail-shades", "wooden-decking", "outdoor-mashrabiya", "wooden-cabanas"],
            next: "See the pergola",
            hotspots: [
              { label: "Sheer curtains", product: "curtains-drapery", points: "482,110 500,100 500,335 482,335" },
              { label: "Sheer curtains", product: "curtains-drapery", points: "660,96 688,112 688,330 660,330" },
              { label: "Glass sliding doors", product: "glass-folding-doors", points: "500,100 584,48 660,96 660,324 500,324", pin: "584,200" },
              { label: "Timber deck", product: "wooden-decking", points: "398,322 712,322 730,345 640,362 600,392 568,450 430,450 404,400", pin: "520,400" },
              { label: "Stone retaining wall", product: "civil-works", points: "200,372 335,368 345,450 196,450" },
              { label: "Lounge chair", sold: false, points: "446,288 522,288 522,336 446,336" },
              { label: "Plants", sold: false, points: "380,352 470,345 520,402 500,450 380,450" },
              { label: "Plants", sold: false, points: "590,362 800,318 800,450 560,450" }
            ] },
          // photo scene (assets/exteriors/bioclimatic-pergola-01.jpg, cropped to 16:9)
          { id: "pergola", label: "Pergola", division: "exterior",
            title: "The pergola",
            text: "A bioclimatic pergola shades the outdoor living area. Tap the roof to compare every pergola and shade structure we build.",
            products: ["bioclimatic-pergolas", "retractable-pergolas", "fixed-pergolas", "soft-fold-pergolas", "sail-shades", "awnings"],
            next: "Talk to us",
            hotspots: [
              { label: "Louvred pergola roof", product: "bioclimatic-pergolas", points: "44,174 653,0 800,0 800,136 751,174 446,191 278,218 76,191", pin: "468,109" },
              { label: "Glass sliding doors", product: "glass-folding-doors", points: "76,218 136,218 136,343 76,343" },
              { label: "Glass sliding doors", product: "glass-folding-doors", points: "163,218 272,218 272,332 163,332" },
              { label: "Glass sliding doors", product: "glass-folding-doors", points: "285,218 430,218 430,338 285,338" },
              { label: "Glass sliding doors", product: "glass-folding-doors", points: "452,202 718,202 718,351 452,351", pin: "585,260" },
              { label: "Stone paving", product: "civil-works", points: "0,334 141,340 300,350 452,351 718,351 800,400 800,450 0,450", pin: "300,425" },
              { label: "Pergola columns", product: "bioclimatic-pergolas", points: "205,131 226,131 226,419 205,419" },
              { label: "Pergola columns", product: "bioclimatic-pergolas", points: "38,174 63,174 63,362 38,362" },
              { label: "Dining set", sold: false, points: "141,305 327,305 327,370 141,370" },
              { label: "Plant", sold: false, points: "65,277 114,277 114,353 65,353" },
              { label: "Planter", sold: false, points: "136,370 196,370 196,436 136,436" },
              { label: "Sun loungers", sold: false, points: "430,316 626,316 626,419 430,419" },
              { label: "Outdoor sofa", sold: false, points: "615,349 762,349 762,450 615,450" },
              { label: "Plant", sold: false, points: "751,370 800,370 800,450 751,450" }
            ] },
          { id: "contact", label: "Contact",
            image: "assets/exteriors/bioclimatic-pergola-01.jpg" }
        ]
      }
    },
    products: {
      eyebrow: "Products",
      title: "Three divisions. One integrated solution.",
      lead: "Every product is customized to the space, then supplied and installed by our own team."
    },
    about: {
      eyebrow: "About us",
      title: "Creating functional & inspiring spaces",
      image: "assets/exteriors/bioclimatic-pergola-01.jpg"
    },
    services: {
      eyebrow: "Services & capabilities",
      title: "From concept to completion",
      lead: "One team takes your project from the first site visit to after-sales care."
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Let’s create exceptional spaces together"
    }
  },

  /* ------------------------------------------------------------------
     SERVICES — the 8-step process (Presentation, slide 14)
     ------------------------------------------------------------------ */
  process: [
    { step: "01", title: "Consultation & Requirement Assessment" },
    { step: "02", title: "Technical Design & Engineering" },
    { step: "03", title: "Material & Product Selection" },
    { step: "04", title: "Estimation & Commercial Proposals" },
    { step: "05", title: "Procurement & Supply" },
    { step: "06", title: "Installation & Project Execution" },
    { step: "07", title: "Quality Checks & Handover" },
    { step: "08", title: "After-Sales Service" }
  ],

  /* ------------------------------------------------------------------
     DIVISIONS
     ------------------------------------------------------------------ */
  divisions: [
    {
      id: "shades",
      number: "01",
      name: "Shades",
      title: "Shades Division",
      subtitle: "Interior window coverings & solar shading solutions",
      summary: "Customized window coverings, daylight control and solar shading systems.",
      description: "Our Shades Division offers customized window covering systems designed to enhance daylight control, privacy, visual comfort and interior aesthetics. Our solutions are tailored to complement architectural designs and the functional requirements of each space.",
      cover: "assets/shades/curtains-ripplefold-main-sheer-02.jpg",
      groups: [
        { id: "window-coverings", name: "Window Covering Solutions", summary: "Customized solutions for daylight and privacy control." },
        { id: "specialized-shading", name: "Specialized Shading Solutions", summary: "Specialized solutions for comfort and overhead glazing." }
      ]
    },
    {
      id: "interior",
      number: "02",
      name: "Interior",
      title: "Interior Division",
      subtitle: "Customized interior & architectural finishing solutions",
      summary: "Architectural interiors, customized joinery and finishing solutions.",
      description: "Our Interior Division delivers functional and aesthetically refined interior solutions tailored to residential, commercial and hospitality projects. We combine customized joinery, architectural ceiling systems, partitions, flooring and decorative finishes to create coordinated interior environments.",
      cover: "assets/interiors/glass-partitions-03.jpg",
      groups: [
        { id: "architectural-interiors", name: "Architectural Interior Solutions", summary: "Architectural ceilings, partitions and doors." },
        { id: "finishes-joinery", name: "Interior Finishes & Joinery", summary: "Customized joinery and finishing works." }
      ]
    },
    {
      id: "exterior",
      number: "03",
      name: "Exterior",
      title: "Exterior Division",
      subtitle: "Outdoor shading & architectural solutions",
      summary: "Outdoor shading systems, architectural structures and exterior development.",
      description: "Our Exterior Division specializes in customized outdoor shading systems, architectural structures and exterior development solutions. Our products are designed to transform outdoor environments into comfortable, functional and visually appealing spaces that complement the surrounding architecture.",
      cover: "assets/exteriors/bioclimatic-pergola-01.jpg",
      groups: [
        { id: "outdoor-shading", name: "Outdoor Shading Solutions", summary: "Pergola systems and fabric shading." },
        { id: "exterior-architectural", name: "Exterior Architectural Solutions", summary: "Exterior architectural features and development." }
      ]
    }
  ],

  /* ------------------------------------------------------------------
     PRODUCTS
     short = one line (Profile);  description = fuller text (Presentation)
     ------------------------------------------------------------------ */
  products: [

    /* ---------- SHADES · Window Covering Solutions ---------- */
    { id: "roller-blinds", division: "shades", group: "window-coverings", inProfile: true,
      name: "Roller Blinds",
      short: "Streamlined light control with a choice of fabrics.",
      description: "Contemporary fabric shading systems providing effective light control, privacy and a clean architectural appearance.",
      images: ["assets/shades/roller-blinds.jpg", "assets/shades/roller-blinds-02.jpg"] },

    { id: "curtains-drapery", division: "shades", group: "window-coverings", inProfile: true,
      name: "Curtains & Drapery",
      short: "Tailored soft furnishings for privacy and elegance.",
      description: "Customized soft furnishings that enhance privacy, elegance and interior comfort.",
      styles: ["Ripplefold", "Pinch pleat", "Main & sheer", "Privacy curtains"],
      images: ["assets/shades/curtains-ripplefold-main-sheer-02.jpg", "assets/shades/curtains-ripplefold-main-sheer-01.jpg",
               "assets/shades/curtains-ripplefold-main-sheer-03.jpg", "assets/shades/curtains-ripplefold.jpg",
               "assets/shades/curtains-pinchpleat.jpg", "assets/shades/privacy-curtain.jpg"] },

    { id: "vision-duplex-blinds", division: "shades", group: "window-coverings", inProfile: true,
      name: "Vision / Duplex Blinds",
      short: "Alternating sheer and opaque bands for flexible light control.",
      description: "Alternating sheer and opaque fabric bands offering flexible daylight and privacy control.",
      images: [] /* TODO: add a photo */ },

    { id: "venetian-blinds", division: "shades", group: "window-coverings", inProfile: true,
      name: "Venetian Blinds",
      short: "Adjustable slats for precise daylight and privacy.",
      description: "Adjustable horizontal slat systems for precise daylight and privacy management.",
      styles: ["Aluminium"],
      images: ["assets/shades/venetian-blinds-aluminium-03.jpg", "assets/shades/venetian-blinds-aluminium-01.jpg", "assets/shades/venetian-blinds-aluminium-02.jpg"] },

    { id: "wooden-venetian-blinds", division: "shades", group: "window-coverings", inProfile: true,
      name: "Wooden Venetian Blinds",
      short: "Natural timber slats for a warm, refined finish.",
      description: "Natural timber slats providing warmth, sophistication and adjustable light control.",
      images: ["assets/shades/venetian-blinds-wood-01.jpg", "assets/shades/venetian-blinds-wood-02.jpg"] },

    { id: "roman-blinds", division: "shades", group: "window-coverings", inProfile: false /* TODO: in photos only — confirm */,
      name: "Roman Blinds",
      short: "Soft fabric folds for a tailored window finish.",
      description: "Fabric blinds that draw up into soft horizontal folds, combining the warmth of drapery with the neat profile of a blind.",
      images: ["assets/shades/roman-shades.jpg", "assets/shades/roman-blinds-02.jpg", "assets/shades/roman-blinds-03.jpg"] },

    /* ---------- SHADES · Specialized Shading Solutions ---------- */
    { id: "honeycomb-blinds", division: "shades", group: "specialized-shading", inProfile: true,
      name: "Honeycomb Blinds",
      short: "Cellular shades designed for comfort and insulation.",
      description: "Cellular fabric shading systems designed to improve thermal comfort, insulation and privacy while maintaining a refined interior appearance.",
      images: ["assets/shades/honeycomb-blinds.jpg"] },

    { id: "skylight-shading", division: "shades", group: "specialized-shading", inProfile: true,
      name: "Skylight Shading Systems",
      short: "Customized shading for overhead glazed openings.",
      description: "Customized shading solutions for overhead glazing, skylights and roof openings, designed to manage sunlight and enhance occupant comfort.",
      styles: ["Retractable skylight shades", "Skylight Roman shades"],
      images: ["assets/shades/retractable-skylight-shades.jpg", "assets/shades/skylight-shades.jpg", "assets/shades/skylights-superior-roman-shades.jpg"] },

    /* ---------- INTERIOR · Architectural Interior Solutions ---------- */
    { id: "gypsum-ceilings", division: "interior", group: "architectural-interiors", inProfile: true,
      name: "Gypsum Ceilings",
      short: "Versatile suspended ceilings with seamless finishes.",
      description: "Versatile suspended ceiling systems with smooth and seamless finishes.",
      images: ["assets/interiors/architectural-ceiling.jpg", "assets/interiors/gypsum-ceiling.jpg"] },

    { id: "stretch-fabric-ceilings", division: "interior", group: "architectural-interiors", inProfile: true,
      name: "Stretch Fabric Ceilings",
      short: "Tensioned fabric surfaces for contemporary interiors.",
      description: "Tensioned fabric ceiling systems for contemporary architectural spaces.",
      images: [] /* TODO: add a photo */ },

    { id: "felt-ceilings", division: "interior", group: "architectural-interiors", inProfile: true,
      name: "Felt Ceilings",
      short: "Decorative acoustic felt ceiling solutions.",
      description: "Decorative acoustic felt systems combining visual appeal and sound management.",
      styles: ["Baffle ceilings", "Ceiling pods"],
      images: ["assets/interiors/fabric-baffle-ceiling.jpg", "assets/interiors/fabric-ceiling-pods-02.jpg", "assets/interiors/fabric-ceiling-pods-01.jpg"] },

    { id: "panel-ceilings", division: "interior", group: "architectural-interiors", inProfile: true,
      name: "Panel Ceilings",
      short: "Modular ceiling panels for practical, refined spaces.",
      description: "Modular ceiling panel systems for practical and refined interiors.",
      images: ["assets/interiors/ceiling-works.jpg"] },

    { id: "glass-partitions", division: "interior", group: "architectural-interiors", inProfile: true,
      name: "Glass Partitions",
      short: "Transparent partitions for bright, flexible interiors.",
      description: "Transparent partition systems creating bright and flexible interior environments.",
      images: ["assets/interiors/glass-partitions-03.jpg", "assets/interiors/glass-partitions.jpg", "assets/interiors/glass-partitions-02.jpg"] },

    { id: "glass-folding-doors", division: "interior", group: "architectural-interiors", inProfile: true,
      name: "Glass & Folding Doors",
      short: "Space-efficient glazed and folding door systems.",
      description: "Space-efficient glazed and folding door systems for versatile interior layouts.",
      images: [] /* TODO: add a photo */ },

    /* ---------- INTERIOR · Interior Finishes & Joinery ---------- */
    { id: "woodworks", division: "interior", group: "finishes-joinery", inProfile: true,
      name: "Woodworks",
      short: "Bespoke joinery and architectural timber finishes.",
      description: "Customized joinery, timber features and architectural wood finishes.",
      styles: ["Vertical wood wall panels", "Shelving & built-ins"],
      images: ["assets/interiors/vertical-wood-wall-panels.jpg", "assets/interiors/shelves-and-cabinets.jpg"] },

    { id: "fabric-wall-panels", division: "interior", group: "finishes-joinery", inProfile: false /* TODO: in photos only — confirm */,
      name: "Fabric Wall Panels",
      short: "Upholstered vertical elements for colour and acoustics.",
      description: "Fabric-wrapped wall panels and vertical elements that add colour, texture and sound absorption to interiors.",
      images: ["assets/interiors/fabric-wall-panels-vertical-elements.jpg"] },

    { id: "office-cabinets", division: "interior", group: "finishes-joinery", inProfile: true,
      name: "Office Cabinets",
      short: "Customized storage for functional workplaces.",
      description: "Customized storage and cabinetry for functional workplaces.",
      styles: ["Cabinets", "Workstations"],
      images: ["assets/interiors/cabinet-works.jpg", "assets/interiors/office-work-stations.jpg"] },

    { id: "kitchen-cabinets", division: "interior", group: "finishes-joinery", inProfile: true,
      name: "Kitchen Cabinets",
      short: "Tailored cabinetry for practical kitchen storage.",
      description: "Tailored kitchen cabinetry combining practical storage and refined finishes.",
      images: [] /* TODO: add a photo */ },

    { id: "flooring-works", division: "interior", group: "finishes-joinery", inProfile: true,
      name: "Flooring Works",
      short: "Tile, timber, carpet and anti-static flooring solutions.",
      description: "Tile, timber, carpet and anti-static flooring solutions.",
      styles: ["Timber", "Carpet", "Carpet tile", "Tile", "Anti-static"],
      images: ["assets/interiors/wood-flooring.jpg", "assets/interiors/carpet-flooring.jpg", "assets/interiors/tile-carpet-flooring.jpg", "assets/interiors/tile-flooring.jpg"] },

    { id: "polycarbonate-shutters", division: "interior", group: "finishes-joinery", inProfile: true,
      name: "Polycarbonate Shutters",
      short: "Lightweight shutter systems for flexible enclosures.",
      description: "Lightweight shutter systems for flexible enclosures.",
      images: ["assets/exteriors/polycarbonate-rolling-shutters.jpg"] },

    { id: "painting-wallpaper", division: "interior", group: "finishes-joinery", inProfile: true,
      name: "Painting & Wallpaper Works",
      short: "All types of painting and wallpaper works for finished surfaces.",
      description: "All types of painting and wallpaper works for finished surfaces.",
      images: ["assets/interiors/wallpaper-works.jpg", "assets/interiors/wallpaper-works-02.jpg"] },

    /* ---------- EXTERIOR · Outdoor Shading Solutions ---------- */
    { id: "retractable-pergolas", division: "exterior", group: "outdoor-shading", inProfile: true,
      name: "Retractable Pergolas",
      short: "Adjustable overhead shade for outdoor living.",
      description: "Adjustable overhead shading systems for flexible outdoor living.",
      images: ["assets/exteriors/retractable-shade.jpg"] },

    { id: "fixed-pergolas", division: "exterior", group: "outdoor-shading", inProfile: true,
      name: "Fixed Pergolas",
      short: "Permanent architectural shade structures.",
      description: "Permanent architectural shading structures for residential and commercial spaces.",
      images: ["assets/exteriors/pergola-fixed.jpg"] },

    { id: "bioclimatic-pergolas", division: "exterior", group: "outdoor-shading", inProfile: true,
      name: "Bioclimatic Pergolas",
      short: "Adjustable louvers for light and ventilation control.",
      description: "Adjustable louver systems offering flexible sunlight and ventilation control.",
      images: ["assets/exteriors/bioclimatic-pergola-01.jpg", "assets/exteriors/bioclimatic-pergola-02.jpg"] },

    { id: "soft-fold-pergolas", division: "exterior", group: "outdoor-shading", inProfile: true,
      name: "Soft-Fold Pergolas",
      short: "Retractable folding fabric roof systems.",
      description: "Retractable folding fabric roof systems for versatile outdoor shading.",
      images: [] /* TODO: add a photo */ },

    { id: "sail-shades", division: "exterior", group: "outdoor-shading", inProfile: true,
      name: "Sail Shades",
      short: "Tensioned fabric sails for open-air shade.",
      description: "Tensioned fabric sail systems providing functional and decorative open-air shading.",
      images: ["assets/exteriors/sail-shade.jpg"] },

    { id: "fixed-fabric-shades", division: "exterior", group: "outdoor-shading", inProfile: true,
      name: "Specialized Fixed Fabric Shades",
      short: "Custom fixed fabric structures for outdoor spaces.",
      description: "Customized permanent fabric shading structures designed to suit project-specific requirements.",
      images: ["assets/exteriors/outdoor-fixed-fabric-architectural-element.jpg", "assets/shades/fixed-fabric-shade.jpg"] },

    { id: "awnings", division: "exterior", group: "outdoor-shading", inProfile: false /* TODO: in photos only — confirm */,
      name: "Awnings",
      short: "Wall-mounted shade for terraces and openings.",
      description: "Fabric awnings that shade terraces, windows and entrances, extending comfortable outdoor space.",
      images: ["assets/exteriors/awnings.jpg"] },

    /* ---------- EXTERIOR · Exterior Architectural Solutions ---------- */
    { id: "wooden-cabanas", division: "exterior", group: "exterior-architectural", inProfile: true,
      name: "Wooden Cabanas",
      short: "Timber shelters for relaxed outdoor settings.",
      description: "Customized timber shelters for comfortable outdoor environments.",
      images: [] /* TODO: add a photo */ },

    { id: "wooden-decking", division: "exterior", group: "exterior-architectural", inProfile: true,
      name: "Wooden Decking",
      short: "Warm, durable outdoor walking surfaces.",
      description: "Functional and aesthetically refined outdoor timber flooring solutions.",
      images: [] /* TODO: add a photo */ },

    { id: "outdoor-architectural-elements", division: "exterior", group: "exterior-architectural", inProfile: true,
      name: "Outdoor Architectural Elements",
      short: "Bespoke features for exterior environments.",
      description: "Bespoke architectural features designed to complement exterior environments.",
      images: ["assets/exteriors/architectural-specialized-shade-elements.jpg", "assets/exteriors/architectural-specialized-shade-elements-02.jpg"] },

    { id: "outdoor-mashrabiya", division: "exterior", group: "exterior-architectural", inProfile: true,
      name: "Outdoor Mashrabiya",
      short: "Decorative screens for privacy and filtered light.",
      description: "Decorative architectural screens providing privacy, filtered light and distinctive aesthetics.",
      images: ["assets/exteriors/mashrabiya-ceiling-and-wall.jpg"] },

    { id: "swing-sliding-gates", division: "exterior", group: "exterior-architectural", inProfile: true,
      name: "Swing & Sliding Gates",
      short: "Customized access gates for exterior entrances.",
      description: "Customized access gate systems for residential and commercial entrances.",
      images: [] /* TODO: add a photo */ },

    { id: "civil-works", division: "exterior", group: "exterior-architectural", inProfile: true,
      name: "Civil Works",
      short: "Minor masonry, tiling and associated finishing works.",
      description: "Minor masonry, tiling and associated exterior finishing works.",
      images: [] /* TODO: add a photo */ }
  ],

  /* ------------------------------------------------------------------
     SEO — what search engines and link previews show
     ------------------------------------------------------------------ */
  seo: {
    title: "Shades N Shadows · The Art of Light & Shades · UAE",
    description: "Customized blinds, curtains, interior finishes, pergolas and outdoor shading for residential, commercial and hospitality spaces in the UAE. Design, supply, installation and after-sales service."
  }
};
