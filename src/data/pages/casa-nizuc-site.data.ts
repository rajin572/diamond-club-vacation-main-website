import { AllImages } from "../../../public/images/AllImages";

/**
 * The year-round Casa Nizuc pages as designed in the client's six page mockups (the ChatGPT chat, 2026-11-29): Landing, Shabbat Experience,
 * GKDE, Experiences & Packages, The Resort and About. The text and the order are the mockups'; the photos and colours are the site's own.
 * Changes the client asked for in the Zoom call (2026-11-29) are applied on top: "Rooms & Suites" instead of "Hotel Accommodations",
 * GKDE is opened from Experiences & Packages (not a tab of its own), no dining-package button or airport line on the landing banner.
 * Headlines carry no trailing full stops and no dashes (client does not want them).
 *
 * Questions of the FAQs that the chat gives no answer to (children's menus, dining without GKDE) are left out until the client answers.
 */

export const CASA_NIZUC_LANDING = {
  intro: {
    title: "Discover Casa Nizuc",
    text: "A first-of-its-kind resort experience in the Mexican Caribbean, designed with the kosher traveler in mind. Offering multiple gourmet kosher dining options, dedicated Shabbat facilities and exceptional resort amenities, Casa Nizuc welcomes couples, families and friends year-round, just 10 minutes from Cancún International Airport.",
  },
  rooms: { title: "Rooms & Suites", image: AllImages.casaNizucRoomKingBalcony },
  dining: { title: "Kosher Dining", image: AllImages.casaNizucGkdeDining },
  shabbat: { title: "Shabbat", image: AllImages.casaNizucShabbat },
  beachClub: { title: "Beach Club", note: "Coming March 2027", image: AllImages.casaNizucBeachClubMap },
  laAldea: { title: "La Aldea", note: "Coming June 2027", image: AllImages.casaNizucGallery00 },
  events: { title: "Events", image: AllImages.casaNizucEventsChandeliers },
};

/** 02 Shabbat Experience */
/** Rooms & Suites page (/casa-nizuc/rooms): the paragraph under the heading (client 2026-12-07). */
export const CASA_NIZUC_ROOMS_PAGE = {
  intro:
    "The resort features 235 beautifully designed rooms and suites, each with a great view. Connecting rooms and family suites are available for families who’d like extra space to spread out.",
};

export const CASA_NIZUC_SHABBAT_PAGE = {
  eyebrow: "Every Shabbat · Year-round",
  title: "The Shabbat Experience",
  lead: "Meaningful traditions, exceptional kosher cuisine and the warmth of Shabbat in the Mexican Caribbean.",
  cta: "Book Your Shabbat Experience",
  note: "Advance reservations are required.",
  // Introduction above the meals (client 2026-12-07), word for word.
  intro: {
    title: "A Full Shabbat Experience at Casa Nizuc",
    text: "From Friday evening candle lighting through Seudah Shlishit on Shabbat afternoon, settle in and enjoy Shabbat with your family. Your experience includes a traditional Friday night dinner, a light Shabbat morning breakfast, a full Shabbat lunch, and a grab-and-go Seudah Shlishit box available for pickup at Noam Coffee Shop. With an on-site synagogue, an eruv, and a kids’ menu, Casa Nizuc makes it easy for the whole family to spend Shabbat at the resort.",
    closing: ["Glatt Kosher • Chalav Yisroel", "Under the strict kosher supervision of the Orthodox Union (OU)"],
  },
  mealsTitle: "Your Shabbat Dining Experience",
  meals: [
    { when: "Friday evening", title: "Friday Night Dinner", text: "A beautifully prepared Shabbat dinner in a warm and welcoming setting.", image: AllImages.casaNizucShabbat },
    { when: "Shabbat morning", title: "Shabbat Breakfast", text: "A selection of cold breakfast offerings to begin your Shabbat morning.", image: AllImages.casaNizucMayimBuffet },
    // Kiddush card removed at the client's request (2026-12-07): { when: "Shabbat morning", title: "Kiddush", text: "Gather together following Shabbat morning services.", image: AllImages.casaNizucGkdeDining },
    { when: "Shabbat morning", title: "Shabbat Lunch", text: "Enjoy a complete Shabbat lunch with family and friends.", image: AllImages.casaNizucDiningMayim },
    {
      when: "Shabbat afternoon",
      title: "Seudah Shlishit",
      text: "An individually prepared Grab & Go box, available for pickup at Noam Coffee Shop and to be enjoyed at your leisure.",
      image: AllImages.casaNizucDiningNoam,
      link: "noam",
    },
  ],
  noamLink: "Discover Noam Coffee Shop",
  timelineTitle: "Your Shabbat at Casa Nizuc",
  timeline: [
    { when: "Friday · From 2:00 PM", title: "Physical Room Keys", text: "Available at the front desk. $200 deposit required.", icon: "key" },
    { when: "Before Shabbat", title: "Candle Lighting & Davening", text: "Candle lighting in the lobby, Mincha and Maariv.", icon: "candlesticks" },
    { when: "Friday evening", title: "Friday Night Dinner", text: "Enjoy a beautifully served traditional Shabbat dinner.", icon: "challah" },
    { when: "Shabbat morning", title: "Shabbat Morning", text: "Light breakfast and morning Davening.", icon: "daybreak" },
    { when: "Shabbat afternoon", title: "Shabbat Lunch", text: "A festive Shabbat lunch served in our designated restaurant.", icon: "plate" },
    { when: "As Shabbat draws to a close", title: "Seudah Shlishit", text: "Grab & Go boxes available at Noam Coffee Shop. Mincha, Maariv and Havdalah.", icon: "havdalah" },
  ],
  readyEyebrow: "Built for Shabbat",
  readyTitle: "Shabbat-Ready by Design",
  ready: [
    { title: "Physical Room Keys", icon: "key" },
    { title: "Shabbat Elevators", icon: "elevator" },
    { title: "Shabbat-Friendly Rooms", icon: "bed" },
    { title: "Shabbat Night Lights", icon: "lamp" },
    { title: "Handwashing Stations", icon: "droplets" },
    { title: "Candle Lighting", icon: "flame" },
    { title: "Resort Eruv", icon: "pin" },
    { title: "Cold Grab & Go", icon: "bag" },
  ],
  synagogue: {
    eyebrow: "On site",
    title: "Our On-Site Synagogue",
    text: "A dedicated synagogue equipped with sefarim, providing a welcoming space for daily and Shabbat services.",
    text2: "Weekly prayer times are available at the front desk and through our hospitality team.",
    image: AllImages.casaNizucGallery38,
  },
  pricingEyebrow: "Shabbat package",
  pricingTitle: "Shabbat Package Pricing",
  prices: [
    { label: "Adults", price: "$250", was: "$287.50", unit: "Per package" },
    { label: "Children", price: "$125", was: "$143.75", unit: "Ages 4 to 12 · Per package" },
    { label: "Infants", price: "$35", was: "$40.25", unit: "Ages 1 to 3 · Per package" },
  ],
  // Soft opening offer on the Shabbat packages only (client 2026-12-08). The banner and the struck-through `was` prices above show together.
  softOpening: {
    eyebrow: "Soft Opening Special",
    title: "Enjoy 15% off",
    note: "Valid through January 25, 2027 · Shabbat packages",
    badge: "15%",
    badgeLabel: "Off",
  },
  pricingCta: "Reserve Your Shabbat Experience",
  pricingNotes: [
    "The full Shabbat Experience is included in GKDE when your reservation covers Shabbat.",
    "Hotel accommodations and Motzei Shabbat dining are not included in the standalone Shabbat package.",
  ],
  motzei: {
    eyebrow: "After Havdalah",
    title: "Motzei Shabbat",
    text: "Mayim Dairy Restaurant is open every Motzei Shabbat. Additional restaurants will open depending on the season.",
    cta: "Explore Mayim & Reserve a Table",
    note: "Not included in the standalone Shabbat package.",
    image: AllImages.casaNizucDiningMayim,
  },
  faq: [
    {
      q: "What is included in the Shabbat Experience?",
      a: "Friday night dinner, Shabbat breakfast, Kiddush, Shabbat lunch and Seudah Shlishit (Grab & Go), together with the Shabbat-ready services of the resort. Hotel accommodations and Motzei Shabbat dining are not included.",
    },
    { q: "Is the full Shabbat Experience included in GKDE?", a: "Yes, when your GKDE reservation covers Shabbat." },
    {
      q: "Can I book Shabbat separately?",
      a: "Yes. The standalone Shabbat package is $250 per adult, $125 per child and $35 per infant. Advance reservations are required.",
    },
    { q: "Is there an Eruv?", a: "Yes, Casa Nizuc has a resort eruv." },
    { q: "Where do I collect Seudah Shlishit?", a: "At Noam Coffee Shop, as an individually prepared Grab & Go box." },
    { q: "Can I purchase additional food for my room?", a: "Additional cold Grab & Go items can be collected from Noam before Shabbat." },
    { q: "Are physical room keys available?", a: "Yes, from 2:00 PM on Friday at the front desk. A $200 deposit is required." },
    { q: "Is Motzei Shabbat included in the Shabbat package?", a: "No. Motzei Shabbat dining is not included in the standalone Shabbat package." },
    {
      q: "Which restaurants are open on Motzei Shabbat?",
      a: "Mayim Dairy Restaurant is open every Motzei Shabbat. Additional restaurants will open depending on the season.",
    },
    {
      q: "Where can I find the weekly Shabbat schedule?",
      a: "Weekly prayer times are available at the front desk and through our hospitality team. Exact service and meal times vary according to the weekly Shabbat schedule.",
    },
  ],
};

/** 03 Gourmet Kosher Dining Experience */
export const CASA_NIZUC_GKDE_PAGE = {
  eyebrow: "Our signature dining package",
  title: "Gourmet Kosher Dining Experience",
  lead: "One package. Exceptional cuisine. A complete kosher dining experience throughout your stay.",
  priceNote: "Starting price per adult, per day",
  cta: "Book Your Dining Package",
  includedEyebrow: "What's included",
  includedTitle: "What's Included",
  included: [
    { title: "Breakfast", text: "Begin your morning with exceptional breakfast selections.", image: AllImages.casaNizucMayimBuffet },
    { title: "Lunch", text: "Enjoy a variety of culinary offerings throughout your stay.", image: AllImages.casaNizucDiningZait },
    { title: "Dinner", text: "Discover the flavors of our signature restaurants.", image: AllImages.casaNizucAshanRender },
    {
      title: "Full Shabbat Experience",
      text: "The complete Shabbat package is included when your GKDE reservation covers Shabbat.",
      image: AllImages.casaNizucGkdeDining,
      link: "Explore the Shabbat Experience",
    },
  ],
  collectionTitle: "Discover Our Culinary Collection",
  collection: [
    { name: "Ashan", kind: "Steakhouse", image: AllImages.casaNizucAshanRender },
    { name: "Zait", kind: "Mediterranean Dining", image: AllImages.casaNizucDiningZait },
    { name: "Mayim", kind: "Dairy Restaurant", image: AllImages.casaNizucDiningMayim },
  ],
  collectionNote: "Dining arrangements are subject to the applicable GKDE menu and participating restaurant schedule.",
  pricingEyebrow: "Daily package",
  pricingTitle: "Daily Package Pricing",
  prices: [
    { label: "Adults", price: "$200", was: "$230", unit: "Ages 13+ · Per day" },
    { label: "Children", price: "$100", was: "$115", unit: "Ages 4 to 12 · Per day" },
    { label: "Infants", price: "$35", was: "$40.25", unit: "Ages 1 to 3 · Per day" },
  ],
  // Same soft opening offer as the Shabbat packages (client 2026-12-09): the current price stays, the `was` prices above are it plus 15%.
  softOpening: {
    eyebrow: "Soft Opening Special",
    title: "Enjoy 15% off",
    note: "Valid through January 25, 2027 · GKDE packages",
    badge: "15%",
    badgeLabel: "Off",
  },
  pricingCta: "Reserve Your GKDE Package",
  pricingNote: "Hotel accommodations are reserved separately through Marriott.",
  bookEyebrow: "How to book",
  bookTitle: "How to Book",
  steps: [
    { n: "Step 01", title: "Reserve Your Stay", text: "Book your preferred accommodations through Marriott.", cta: "Book Your Stay" },
    { n: "Step 02", title: "Reserve Your GKDE", text: "Complete your vacation by reserving your dining package directly with Casa Nizuc.", cta: "Book Your Dining Package" },
  ],
  faq: [
    { q: "What does GKDE stand for?", a: "Gourmet Kosher Dining Experience, our signature kosher dining package." },
    { q: "Is GKDE included in my Marriott reservation?", a: "No. Hotel accommodations are reserved separately through Marriott. GKDE is reserved directly with Casa Nizuc." },
    { q: "Does GKDE include Shabbat?", a: "Yes. The complete Shabbat package is included when your GKDE reservation covers Shabbat." },
    { q: "Do I need a separate Shabbat reservation?", a: "No, not when your GKDE reservation covers Shabbat." },
    { q: "Can I book Shabbat without GKDE?", a: "Yes, through the standalone Shabbat package. Hotel accommodations and Motzei Shabbat dining are not included in it." },
    { q: "Which dining options are included in GKDE?", a: "GKDE includes dining at Mayim, Ashan, and Zait, plus the poolside lunch menu." },
    { q: "How far in advance should I book GKDE?", a: "Please book at least 48 hours before the start of your dining experience. Reservations made less than 48 hours in advance incur a 15% late-booking fee." },
  ],
};

/** 04 Experiences & Packages: the three experiences of the mockup, with the GKDE package first (Zoom call 2026-11-29). */
export const CASA_NIZUC_EXPERIENCES_PAGE = {
  eyebrow: "Beyond your stay",
  title: "Experiences & Packages",
  lead: "Discover unforgettable moments in the Mexican Caribbean.",
  // Introduction above the first experience (client 2026-12-07), word for word.
  intro: {
    title: "Experiences & Packages",
    text: "Plan your stay around what you enjoy most. Book a full Shabbat experience or explore our Gourmet Kosher Dining Experience. Spend the day at the Beach Club, head to Ofek Rooftop for sushi and tapas, or see what’s on the calendar during your stay",
  },
  items: [
    {
      id: "gkde",
      eyebrow: "Dining package",
      title: "Gourmet Kosher Dining Experience",
      text: "One package. Exceptional cuisine. A complete kosher dining experience throughout your stay, from $200 per adult, per day.",
      cta: "Explore the GKDE package",
      image: AllImages.casaNizucGkdeDining,
    },
    {
      id: "beach-club",
      eyebrow: "Coming March 2027",
      title: "Casa Nizuc Beach Club",
      text: "Your private Caribbean escape. An exclusive beachside destination for Casa Nizuc guests, conveniently located across the street from the resort.",
      cta: "Discover the Beach Club",
      image: AllImages.casaNizucBeachClubMap,
    },
    {
      id: "ofek",
      eyebrow: "Above it all",
      title: "Ofek Rooftop",
      text: "Signature rooftop experiences, sushi, tapas and spectacular panoramic views of the Caribbean and lagoon.",
      cta: "Book an Experience",
      image: AllImages.casaNizucOfekRooftop,
    },
    {
      id: "calendar",
      eyebrow: "Throughout the year",
      title: "Calendar of Events",
      text: "Discover upcoming holiday programs, seasonal celebrations, entertainment and special events at Casa Nizuc.",
      cta: "View Calendar of Events",
      image: AllImages.casaNizucCalendarBallroom,
    },
  ],
};

/** 05 The Resort */
export const CASA_NIZUC_RESORT_PAGE = {
  eyebrow: "Discover Casa Nizuc",
  title: "The Resort",
  /** The lines above Pools & Beach (client 2026-11-30; the heading without the full stop, the client does not want them). */
  introTitle: "Something for Every Generation",
  intro: "From tranquil rooftop escapes to family adventures, sports and recreation, discover a resort designed around the way you love to vacation.",
  /** Search-engine description. */
  description:
    "Something for every generation. From tranquil rooftop escapes to family adventures, sports and recreation, discover a resort designed around the way you love to vacation.",
  poolsTitle: "Pools & Beach",
  pools: [
    { title: "Rooftop Pool", text: "Take a dip above the resort or settle into a shaded lounger with panoramic views of the lagoon and the Caribbean Sea.", tag: "Adults only", image: AllImages.casaNizucGallery28 },
    { title: "Main Family Pool", text: "Spend the afternoon swimming with the kids or relaxing on a lounger by our spacious, palm-lined pool.", image: AllImages.casaNizucGallery30 },
    { title: "Kids’ Pool", text: "Little ones have a pool of their own, with a waterslide and room to splash and play.", image: AllImages.casaNizucWaterSlidePool },
    { title: "Casa Nizuc Beach Club", text: "Just across the street from the resort, our private beach club gives Casa Nizuc guests a place to unwind by the Caribbean Sea.", tag: "Coming March 2027", image: AllImages.casaNizucBeachClubMap, link: "Discover the Beach Club" },
  ],
  sportsTitle: "Sports & Fitness",
  // The photos are the mockup's own (cropped from the client's design), as the client asked.
  sports: [
    { title: "Fitness Center", text: "Keep up with your workout routine with cardio and strength-training equipment.", image: AllImages.casaNizucFitnessCenter },
    // Two boxes only (client 2026-11-30): the Sky Court is the tennis, pickleball and basketball courts in one. Their photos stay registered in AllImages.
    { title: "Sky Court", text: "Play a match on the tennis court, pick up a game of pickleball, or shoot hoops on the basketball court.", image: AllImages.casaNizucSkyCourt },
  ],
  familyTitle: "Family & Entertainment",
  family: [
    { title: "Dribblers Kids’ Club", text: "A bright, playful space for toddlers to explore, play pretend, and get creative. Activities are offered daily, and babysitting is available.", image: AllImages.casaNizucGallery33 },
    { title: "Game Room", text: "A game lounge for older kids and teens to play video games, challenge friends, or kick back in a beanbag and hang out.", image: AllImages.casaNizucGallery32 },
  ],
  shul: {
    title: "Our On Site Shul",
    text: "A dedicated Shul equipped with sefarim, providing a welcoming space for daily and Shabbat services",
    image: AllImages.casaNizucShul,
  },
  laAldea: {
    eyebrow: "Coming June 2027",
    title: "La Aldea Village",
    text: "An award winning lifestyle destination within the Aldea Nizuc complex bringing together dining shopping entertainment and lively gathering spaces",
    award: "Winner in three categories at the 2026–2027 Americas Property Awards",
    cta: "Discover La Aldea",
    image: AllImages.casaNizucLaAldea,
  },
  soonEyebrow: "Looking ahead",
  soonTitle: "Coming Soon",
  soon: [
    { title: "Full-Service Spa", text: "A dedicated sanctuary for relaxation and personal wellness.", image: AllImages.casaNizucSpa },
    { title: "Mikvah", text: "A thoughtfully designed dedicated Mikvah facility." },
  ],
};

/**
 * 06 About Casa Nizuc. The words are the client's three About pieces (2026-11-30: the introduction, "Our vision", "The people behind the
 * experience" and the closing line); the design and the photos are the site's own. No full stops after headings, no dashes (client).
 */
export const CASA_NIZUC_ABOUT_PAGE = {
  eyebrow: "Welcome to Casa Nizuc",
  title: "About Casa Nizuc",
  subtitle: "A Tribute Portfolio Resort by Marriott",
  introTitle: "A New Standard in Kosher Hospitality",
  intro: [
    "Casa Nizuc brings together the comfort of an upscale Marriott resort and the warmth of authentic kosher hospitality in the heart of the Mexican Caribbean.",
    "Located just 10 minutes from Cancún International Airport, with breathtaking views of the lagoon and the Caribbean, Casa Nizuc offers a distinctive year-round destination for couples, families and friends.",
  ],
  vision: {
    eyebrow: "Our vision",
    title: "Kosher Hospitality, Without Compromise",
    paragraphs: [
      "Our vision is simple: to create a destination where kosher travelers can enjoy an exceptional resort vacation without compromising their traditions, lifestyle or expectations.",
      "From exceptional kosher gastronomy to thoughtfully designed Shabbat facilities, every detail is considered with the kosher traveler in mind.",
    ],
    line: "Glatt Kosher Beit Yosef · Chalav Yisrael",
    image: AllImages.casaNizucGkdeDining,
  },
  people: {
    eyebrow: "The people behind the experience",
    title: "Kosher Hospitality by DCV",
    subtitle: "Diamond Club Vacations",
    paragraphs: [
      "With years of experience creating exceptional kosher vacations and destination programs, Diamond Club Vacations brings its signature approach to hospitality to Casa Nizuc.",
      "Casa Nizuc represents the next chapter in our journey, bringing the Diamond Club experience to a permanent, year-round destination in Cancún.",
    ],
  },
  // The client's words (2026-12-13), for the year-round About page only; the Passover pages keep their own chef text.
  chef: {
    title: "Executive Chef Donny Rogoff",
    subtitle: "Executive Chef & Director of Food and Beverage | Diamond Club Vacations",
    paragraphs: [
      "Redefining luxury kosher hospitality, Chef Donny Rogoff combines culinary artistry, innovation, and international expertise to create extraordinary dining experiences at prestigious luxury destinations worldwide.",
      "At Aldea Nizuc in Cancún, Chef Rogoff leads the development of distinctive restaurant concepts, creative menus, and the resort’s kosher culinary infrastructure, including back-of-house design, kitchen workflows, and kosher operating procedures.",
      "With a distinguished background in fine dining, restaurant ownership, and international hospitality, his expertise extends far beyond the kitchen, encompassing culinary development, international logistics, staffing, and large-scale food and beverage operations.",
      "Driven by passion, precision, and an uncompromising commitment to excellence, Chef Rogoff continues to set new standards in luxury kosher hospitality.",
    ],
    image: AllImages.chefDonnyRogoffCard,
  },
  closing: {
    title: "Your Caribbean Home Away From Home",
    book: "Book Your Stay",
    gkde: "Discover GKDE",
    image: AllImages.casaNizucHeroWide,
  },
};
