/* =========================================================================
   IRON FACTORY GYM — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "Iron Factory Gym",
    shortName: "IFG",
    tagline: "A Real 24/7 Gym in Brookfield",
  },

  contact: {
    venueName: "Iron Factory Gym",
    address: "195 Federal Road, Brookfield, CT 06804",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Iron+Factory+Gym+Brookfield+CT",
    phone: "(203) 740-7771",
    phoneHref: "tel:+12037407771",
    email: "info@ironfactorygym.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.iron-factory-gym.example/schedule",
      title: "Ask About Membership",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "info@ironfactorygym.com",
        subject: "Ask About Membership",
        body: "Hi Iron Factory Gym,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    power: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.iron-factory-gym.example/schedule",
      title: "The Gym",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "info@ironfactorygym.com",
        subject: "The Gym",
        body: "Hi,\n\nI'd like to register for The Gym.\n\nThank you!",
      },
    },

    bb: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.iron-factory-gym.example/schedule",
      title: "Equipment",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "info@ironfactorygym.com",
        subject: "Equipment",
        body: "Hi,\n\nI'd like to register for Equipment.\n\nThank you!",
      },
    },

    pricing: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.iron-factory-gym.example/schedule",
      title: "Pricing",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "info@ironfactorygym.com",
        subject: "Pricing",
        body: "Hi,\n\nI'd like to register for Pricing.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.iron-factory-gym.example/schedule",
      title: "Since 2015",
      subtitle: "Independently run on Federal Road, built as the alternative to the big box down the street.",
      services: [{"name": "Free day pass", "meta": "Come try it"}, {"name": "Tour the gym", "meta": "15 min \u00b7 walkthrough"}, {"name": "Personal training", "meta": "60 min \u00b7 1-on-1"}, {"name": "Membership", "meta": "Start today"}],
      fallbackEmail: {
        to: "info@ironfactorygym.com",
        subject: "Since 2015",
        body: "Hi Iron Factory Gym,\n\nI'm interested in Since 2015.\n\nThank you!",
      },
    },
  },
};
