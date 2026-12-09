/**
 * ============================================================================
 * MODULAR AGENCY DATA CONFIGURATION
 * ============================================================================
 * How to add a new business category:
 * 1. Copy the "dental-clinics" object inside the CATEGORIES array below.
 * 2. Change the `id`, `name`, `tagline`, `description`, `aiDemo`, and `blogs`.
 * 3. Save this file — the Home Page, Category Showcase, AI Demo, and Blog
 *    section will automatically update and design themselves!
 * ============================================================================
 */

export const AGENCY_CONFIG = {
  brandName: "SlotFlow",
  ownerName: "Abdullah Bajwa",
  email: "abdullahbajwa4090@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/abdullah-bajwa-dev/",
  linkedinHandle: "linkedin.com/in/abdullah-bajwa-dev",
  supportSlaDays: 7,
  vapiPublicKey: "a7f6a5ed-aa3f-4cc0-bb2a-41c178c9f581",
};

export const PRICING_PLANS = [
  {
    id: "basic",
    name: "Basic",
    price: 40,
    period: "/month",
    badge: "Starter",
    popular: false,
    description: "Essential AI-powered website for small clinics getting started online.",
    features: [
      "Modern, mobile-responsive website",
      "Hosting & SSL certificate included",
      "Basic AI Chatbot (business info & FAQs)",
      "Lead capture form to your email",
      "Email support for critical issues",
    ],
    ctaText: "Start Basic (\$40/mo)",
  },
  {
    id: "standard",
    name: "Standard",
    price: 80,
    period: "/month",
    badge: "Most Popular",
    popular: true,
    description: "Smart AI appointment assistant & SEO blog setup to grow patient bookings.",
    features: [
      "Everything in Basic plan",
      "Smart AI Agent (appointment booking & lead capture)",
      "Dedicated Industry Blog Category & On-Page SEO",
      "Up to 2 small content/image updates per month",
      "Email & LinkedIn DM support (3–5 days)",
    ],
    ctaText: "Choose Standard (\$80/mo)",
  },
  {
    id: "overall",
    name: "Overall",
    price: 120,
    period: "/month",
    badge: "Full Maintenance",
    popular: false,
    description: "Complete hands-off AI website, automation, and full monthly maintenance.",
    features: [
      "Everything in Standard plan",
      "Advanced AI Agent (custom knowledge base & calendar flow)",
      "Full Monthly Maintenance (security, backups, speed & updates)",
      "Unlimited minor text, offer & service updates",
      "Priority Support via LinkedIn DM or Email — resolved within 7 days",
    ],
    ctaText: "Go Overall (\$120/mo)",
  },
];

export const CATEGORIES = [
  {
    id: "dental-clinics",
    name: "Dental Clinics & Medical Centers",
    shortName: "Dental Clinics",
    icon: "🦷",
    accentColor: "#0ea5e9",
    badge: "Active Category",
    tagline: "24/7 AI Receptionist & Appointment Booking for Dental Clinics",
    description:
      "Stop losing patients to missed calls and slow replies. Our AI-integrated dental websites answer patient questions instantly, explain treatments, and book appointments automatically — all for a predictable monthly plan.",
    stats: [
      { label: "Patient Inquiries Answered", value: "24/7" },
      { label: "Setup Time", value: "7 Days" },
      { label: "Starting Price", value: "$40/mo" },
    ],
    highlights: [
      "Answers FAQs on teeth cleaning, braces, root canals & clinic hours",
      "Collects patient name, phone number & preferred slot automatically",
      "Captures after-hours emergency dental requests",
      "SEO-ready dental blog category to attract local patients",
    ],
    aiDemo: {
      assistantId: "92346bde-9e0f-4123-b625-bf54ae385517",
      assistantName: "SlotFlow AI Receptionist",
      clinicName: "SlotFlow Dental Care",
      welcomeMessage:
        "Hello! Welcome to SlotFlow Dental Care. Ask me about our prices, clinic hours, service information, booking hours, or click 'Book appointment' to schedule your visit!",
      quickPrompts: [
        "Book appointment",
        "Prices",
        "Clinic hours",
        "Service information",
        "Booking hours",
      ],
      knowledgeBase: [
        {
          keywords: ["booking hour", "booking time", "available slot", "appointment hour", "slot time"],
          reply:
            "Booking Hours: You can book appointments 24/7 through SlotFlow AI! Visit slots run Mon–Fri (9:00 AM – 6:30 PM) and Saturday (10:00 AM – 4:30 PM). Same-day emergency slots are reserved at 11:00 AM & 4:00 PM. Please arrive 15 minutes early.",
        },
        {
          keywords: ["clinic hour", "hours", "hour", "time", "timing", "open", "location", "address", "where"],
          reply:
            "Clinic Hours: Monday to Friday 9:00 AM – 7:00 PM, Saturday 10:00 AM – 5:00 PM (Sunday closed, emergency support only). Would you like to book a visit?",
        },
        {
          keywords: ["price", "pricing", "prices", "cost", "fee", "rate", "charge", "plan", "package"],
          reply:
            "Dental Prices: Checkup ($40) | Teeth Cleaning (from $75) | Whitening (from $199) | Root Canal (from $250) | Braces & Aligners (Free 15-min assessment). Looking for SlotFlow Website Plans? Basic ($40/mo), Standard ($80/mo), Overall ($120/mo). Want to book a slot?",
        },
        {
          keywords: ["service", "services", "treatment", "offer", "clean", "scaling", "polish", "whitening", "braces", "aligner", "root canal", "implant", "pain", "toothache", "emergency"],
          reply:
            "Our Services: Routine Checkups & Digital X-Rays, Teeth Cleaning & Scaling, Whitening, Fillings & Root Canals, Braces & Clear Aligners, Dental Implants, and Same-Day Emergency Care. Type 'Book appointment' to schedule any service!",
        },
        {
          keywords: ["clinic", "dental", "about", "info", "details"],
          reply:
            "SlotFlow Dental Care offers full dental services Mon–Fri (9 AM – 7 PM) and Sat (10 AM – 5 PM), with 24/7 AI appointment booking starting from $40 checkups. Ask about 'prices', 'hours', 'services', or type 'Book appointment'!",
        },
      ],
    },
    blogs: [
      {
        id: "dental-missed-calls",
        title: "How Dental Clinics Lose 30% of New Patients (And How AI Fixes It)",
        readTime: "4 min read",
        date: "Dec 2026",
        summary:
          "When front-desk staff are busy with patients, incoming website visitors leave within seconds. An AI receptionist captures and books them 24/7.",
        content: [
          "Most dental clinics invest heavily in Google Ads and local SEO, only to lose potential patients because nobody answered their question at 8:30 PM.",
          "An AI-integrated website acts as a trained front-desk assistant that never sleeps. It answers common questions about scaling, root canals, and insurance, then guides the patient straight into booking an appointment.",
          "With our $80 Standard or $120 Overall monthly plan, your clinic gets a complete website, an AI booking agent, and ongoing maintenance—without hiring extra staff.",
        ],
      },
      {
        id: "dental-ai-seo",
        title: "Why Every Modern Dental Website Needs an Industry Blog Category",
        readTime: "3 min read",
        date: "Dec 2026",
        summary:
          "Targeted dental articles help your clinic rank on Google for high-intent local searches like 'emergency dentist near me'.",
        content: [
          "Google rewards websites that publish focused, helpful content for a specific niche. Instead of generic pages, having dedicated articles for dental implants, pediatric dentistry, and teeth whitening builds topical authority.",
          "Each blog post on your site acts as a 24/7 salesperson—educating the patient and inviting them to chat with your AI assistant to book immediately.",
        ],
      },
      {
        id: "dental-maintenance-roi",
        title: "Why Monthly Website Maintenance Matters for Medical & Dental Practices",
        readTime: "3 min read",
        date: "Dec 2026",
        summary:
          "Broken forms, outdated clinic hours, and slow pages cost trust. Here is how a $120/mo fully managed plan protects your clinic's reputation.",
        content: [
          "Patients judge the hygiene and professionalism of a dental clinic by its website before they ever step through the door.",
          "With our $120/month Overall plan, you never have to chase freelancers. Need to update holiday hours, add a new dentist, or fix an issue? Just send a LinkedIn DM or Email and it's handled within 7 days.",
        ],
      },
    ],
  },
];
