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
  rooms: { title: "Rooms & Suites", image: AllImages.casaNizucRoomKingBalcony },
  dining: { title: "Kosher Dining", image: AllImages.casaNizucGkdeDining },
  shabbat: { title: "Shabbat", image: AllImages.casaNizucAshanRender },
  beachClub: { title: "Beach Club", note: "Coming March 2027", image: AllImages.casaNizucBeachClubMap },
  laAldea: { title: "La Aldea", note: "Coming April 2027", image: AllImages.casaNizucGallery00 },
  events: { title: "Events", image: AllImages.casaNizucEventsChandeliers },
  resort: {
    eyebrow: "More than a hotel",
    title: "Discover The Resort",
    text: "Three swimming pools, sports facilities, family entertainment and spaces designed for every generation.",
    cta: "Explore resort facilities",
    image: AllImages.casaNizucGallery30,
  },
  kashrut: {
    title: "Exceptional Hospitality, Exceptional Kashrut",
    line: "Glatt Kosher Beit Yosef · Chalav Yisrael",
  },
  brand: "Kosher Hospitality by Diamond Club Vacations",
};

/** 02 Shabbat Experience */
export const CASA_NIZUC_SHABBAT_PAGE = {
  eyebrow: "Every Shabbat · Year-round",
  title: "The Shabbat Experience",
  lead: "Meaningful traditions, exceptional kosher cuisine and the warmth of Shabbat in the Mexican Caribbean.",
  cta: "Book Your Shabbat Experience",
  note: "Advance reservations are required.",
  mealsTitle: "Your Shabbat Dining Experience",
  meals: [
    { when: "Friday evening", title: "Friday Night Dinner", text: "A beautifully prepared Shabbat dinner in a warm and welcoming setting.", image: AllImages.casaNizucDiningAshan },
    { when: "Shabbat morning", title: "Shabbat Breakfast", text: "A selection of cold breakfast offerings to begin your Shabbat morning.", image: AllImages.casaNizucMayimBuffet },
    { when: "Shabbat morning", title: "Kiddush", text: "Gather together following Shabbat morning services.", image: AllImages.casaNizucGkdeDining },
    { when: "Shabbat morning", title: "Shabbat Lunch", text: "Enjoy a complete Shabbat lunch with family and friends.", image: AllImages.casaNizucDiningMayim },
    {
      when: "Shabbat afternoon",
      title: "Seudah Shlishit",
      text: "An individually prepared Grab & Go box, available for pickup at Noam Coffee Shop and to be enjoyed at your leisure.",
      image: AllImages.casaNizucDiningNoam,
    },
  ],
  noamLink: "Discover Noam Coffee Shop",
  timelineEyebrow: "Friday through Motzei Shabbat",
  timelineTitle: "Your Shabbat at Casa Nizuc",
  timeline: [
    { when: "Friday · From 2:00 PM", title: "Physical Room Keys", text: "Available at the front desk. $100 deposit required.", icon: "key" },
    { when: "Before Shabbat", title: "Prepare", text: "Candle lighting, preparation and collection of additional cold Grab & Go items from Noam.", icon: "flame" },
    { when: "Friday evening", title: "Welcome Shabbat", text: "Kabbalat Shabbat, Maariv and Friday night dinner.", icon: "moon" },
    { when: "Shabbat morning", title: "Morning", text: "Cold breakfast, Shacharit, Torah reading and Kiddush.", icon: "sunrise" },
    { when: "Shabbat afternoon", title: "Afternoon", text: "Shabbat lunch, Mincha and Seudah Shlishit Grab & Go.", icon: "sun" },
    { when: "Motzei Shabbat", title: "Havdalah", text: "Maariv, Havdalah and the reopening of Mayim Dairy Restaurant.", icon: "star" },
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
    { label: "Adults", price: "$250", unit: "Per package" },
    { label: "Children", price: "$125", unit: "Per package" },
    { label: "Infants", price: "$35", unit: "Per package" },
  ],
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
    { q: "Are physical room keys available?", a: "Yes, from 2:00 PM on Friday at the front desk. A $100 deposit is required." },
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
    { label: "Adults", price: "$200", unit: "Ages 13+ · Per day" },
    { label: "Children", price: "$100", unit: "Ages 3 to 12 · Per day" },
    { label: "Infants", price: "$35", unit: "Ages 0 to 2 · Per day" },
  ],
  pricingCta: "Reserve Your GKDE Package",
  pricingNote: "Hotel accommodations are reserved separately through Marriott.",
  bookEyebrow: "How to book",
  bookTitle: "How to Book",
  steps: [
    { n: "Step 01", title: "Reserve Your Stay", text: "Book your preferred accommodations through Marriott.", cta: "Book Your Stay" },
    { n: "Step 02", title: "Reserve Your GKDE", text: "Complete your vacation by reserving your dining package directly with Casa Nizuc.", cta: "Book Your Dining Package" },
  ],
  kashrut: { title: "Exceptional Cuisine, Exceptional Kashrut", line: "Glatt Kosher Beit Yosef · Chalav Yisrael" },
  faq: [
    { q: "What does GKDE stand for?", a: "Gourmet Kosher Dining Experience, our signature kosher dining package." },
    { q: "Is GKDE included in my Marriott reservation?", a: "No. Hotel accommodations are reserved separately through Marriott. GKDE is reserved directly with Casa Nizuc." },
    { q: "Does GKDE include Shabbat?", a: "Yes. The complete Shabbat package is included when your GKDE reservation covers Shabbat." },
    { q: "Do I need a separate Shabbat reservation?", a: "No, not when your GKDE reservation covers Shabbat." },
    { q: "Can I book Shabbat without GKDE?", a: "Yes, through the standalone Shabbat package. Hotel accommodations and Motzei Shabbat dining are not included in it." },
  ],
};

/** 04 Experiences & Packages: the three experiences of the mockup, with the GKDE package first (Zoom call 2026-11-29). */
export const CASA_NIZUC_EXPERIENCES_PAGE = {
  eyebrow: "Beyond your stay",
  title: "Experiences & Packages",
  lead: "Discover unforgettable moments in the Mexican Caribbean.",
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
      image: AllImages.casaNizucDiningGrandBallroom,
    },
  ],
};

/** 05 The Resort */
export const CASA_NIZUC_RESORT_PAGE = {
  eyebrow: "Discover Casa Nizuc",
  title: "The Resort",
  lead: "Something for every generation. From tranquil rooftop escapes to family adventures, sports and recreation, discover a resort designed around the way you love to vacation.",
  poolsTitle: "Pools & Beach",
  pools: [
    { title: "Rooftop Pool", text: "An elevated retreat with breathtaking panoramic views.", tag: "Adults only", image: AllImages.casaNizucGallery28 },
    { title: "Main Family Pool", text: "Relax, swim and spend quality time together.", image: AllImages.casaNizucGallery30 },
    { title: "Kids' Pool", text: "A dedicated swimming area for our youngest guests.", image: AllImages.casaNizucWaterSlidePool },
    { title: "Beach Club", text: "An exclusive beachside retreat across the street.", tag: "Coming March 2027", image: AllImages.casaNizucBeachClubMap, link: "Discover the Beach Club" },
  ],
  sportsTitle: "Sports & Fitness",
  // The photos are the mockup's own (cropped from the client's design), as the client asked.
  sports: [
    { title: "Fitness Center", text: "Maintain your daily fitness routine.", image: AllImages.casaNizucSportsFitness },
    { title: "Tennis", text: "Enjoy a match in a beautiful tropical setting.", image: AllImages.casaNizucSportsTennis },
    { title: "Pickleball", text: "Active and social recreation for all skill levels.", image: AllImages.casaNizucSportsPickleball },
    { title: "Basketball", text: "Get together for a friendly game.", image: AllImages.casaNizucSportsBasketball },
  ],
  familyTitle: "Family & Entertainment",
  family: [
    { title: "Kids' Club", text: "A dedicated space for play, creativity and childhood adventures.", image: AllImages.casaNizucGallery33 },
    { title: "The Cave Game Room", text: "Gaming, entertainment and friendly competition.", image: AllImages.casaNizucGallery32 },
  ],
  laAldea: {
    eyebrow: "Coming April 2027",
    title: "La Aldea Village",
    text: "A vibrant lifestyle destination bringing together shopping, dining, entertainment and social spaces, just across the street from Casa Nizuc.",
    cta: "Discover La Aldea",
    image: AllImages.casaNizucGallery00,
  },
  soonEyebrow: "Looking ahead",
  soonTitle: "Coming Soon",
  soon: [
    { title: "Full-Service Spa", text: "A dedicated sanctuary for relaxation and personal wellness.", image: AllImages.casaNizucSpaWellnessCenter },
    { title: "Mikvah", text: "A thoughtfully designed dedicated Mikvah facility." },
  ],
};

/** 06 About Casa Nizuc: purely informational, no booking buttons. */
export const CASA_NIZUC_ABOUT_PAGE = {
  eyebrow: "Welcome to Casa Nizuc",
  title: "About Casa Nizuc",
  subtitle: "A Tribute Portfolio Resort by Marriott",
  intro: [
    "Nestled between the turquoise waters of the Caribbean and the tranquil Nichupté Lagoon, Casa Nizuc brings together contemporary resort living and authentic kosher hospitality in one extraordinary destination.",
    "Conveniently located just 10 minutes from Cancún International Airport, Casa Nizuc offers a welcoming Caribbean retreat for couples, families and friends throughout the year.",
  ],
  concept: {
    eyebrow: "Our concept",
    title: "Designed Around Your Lifestyle",
    paragraphs: [
      "Casa Nizuc was conceived with a simple vision: to create a year-round destination where kosher travelers can enjoy an exceptional resort vacation with comfort, convenience and peace of mind.",
      "Every detail reflects our commitment to providing authentic kosher hospitality without compromising the quality of the resort experience.",
    ],
    image: AllImages.casaNizucTowerNight,
  },
  vision: {
    eyebrow: "The vision behind the experience",
    title: "Kosher Hospitality by DCV",
    paragraphs: [
      "For years, Diamond Club Vacations has brought together exceptional destinations, gourmet kosher cuisine and personalized hospitality to create memorable vacation experiences.",
      "Casa Nizuc represents the next chapter in that vision, bringing the signature Diamond Club experience to a permanent, year-round resort destination in the Mexican Caribbean.",
    ],
    image: AllImages.casaNizucGkdeDining,
  },
  closingImage: AllImages.casaNizucHeroWide,
};
