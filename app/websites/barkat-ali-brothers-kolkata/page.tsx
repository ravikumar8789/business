import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Barkat Ali And Brothers · Bespoke tailors in Kolkata (demo)" };

const config: DemoConfig = {
  "slug": "barkat-ali-brothers-kolkata",
  "name": "Barkat Ali And Brothers",
  "logo": "Barkat Ali *&* Brothers",
  "area": "Chowringhee, Kolkata",
  "theme": {
    "bg": "#f5f1ea",
    "surface": "#ffffff",
    "ink": "#1b1d24",
    "muted": "#5d5a55",
    "line": "#e4ddd1",
    "accent": "#8c6a2e",
    "accentInk": "#ffffff",
    "accent2": "#c9a45c",
    "band": "#1f2a44",
    "bandInk": "#f5f1ea",
    "display": "'Playfair Display', Georgia, serif",
    "body": "'Inter', system-ui, sans-serif",
    "radius": "6px",
    "fontsHref": "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap"
  },
  "heroStyle": "split",
  "hero": {
    "kicker": "Bespoke tailors · Chowringhee Place, near The Oberoi Grand",
    "title": "Suits cut by hand *since 1910*",
    "lead": "Three generations of bespoke tailoring in the heart of Kolkata. Two-piece and three-piece suits, sherwanis, kurtas and shirts, made to your measure.",
    "photo": {
      "id": "1788026661669-18946e6260d4",
      "alt": "Tailor shop with hanging suits, fabric rolls and a workbench"
    },
    "primary": "See stitching prices",
    "secondary": "Book a fitting",
    "sticker": "Since 1910"
  },
  "facts": [
    {
      "big": "1910",
      "small": "the year the shop opened"
    },
    {
      "big": "3rd",
      "small": "generation of the family"
    },
    {
      "big": "Made",
      "small": "to your measure"
    },
    {
      "big": "Own fabric",
      "small": "or pick from ours"
    }
  ],
  "strip": [
    "Two-piece suits",
    "Three-piece suits",
    "Tuxedos",
    "Sherwanis",
    "Kurtas",
    "Pathanis",
    "Shirts",
    "Trousers"
  ],
  "about": {
    "kicker": "The shop",
    "title": "A Kolkata name for *over a century*",
    "text": "Barkat Ali and his brothers opened the shop in 1910, next to The Grand Hotel on Chowringhee. The family still measures, cuts and fits every garment by hand. This page lets customers see what you make, check rough prices and book a fitting before they walk in.",
    "points": [
      "Bespoke men's suits, tuxedos and safari suits",
      "Sherwanis, kurtas, Pathanis and waistcoats",
      "Bring your own fabric or choose from the shop's range",
      "Trials until the fit is right"
    ],
    "photo": {
      "id": "1633655442356-ab2dbc69c772",
      "alt": "Tailor working on a piece of cloth"
    }
  },
  "features": {
    "kicker": "What we make",
    "title": "Made for *you*, not for a rack",
    "cards": [
      {
        "title": "Suits and tuxedos",
        "text": "Two-piece, three-piece and evening wear, cut to your shape.",
        "photo": {
          "id": "1593030103066-0093718efeb9",
          "alt": "Man in a tailored blue suit"
        }
      },
      {
        "title": "Cut by hand",
        "text": "Every pattern is drawn and cut in the shop, not in a factory.",
        "photo": {
          "id": "1718184021018-d2158af6b321",
          "alt": "Fabric being cut with tailor's scissors"
        }
      },
      {
        "title": "Measured properly",
        "text": "A full measure and trial fittings until it sits right.",
        "photo": {
          "id": "1536867520774-5b4f2628a69b",
          "alt": "Tape measure and tailor's scissors"
        }
      }
    ]
  },
  "interactive": {
    "kind": "menu",
    "navLabel": "Prices",
    "kicker": "Stitching price guide",
    "title": "Plan your *order*",
    "lead": "Tap Add on what you want made. Add your fabric and occasion, and send it to book a fitting.",
    "tabs": [
      {
        "key": "suits",
        "label": "Suits",
        "photo": {
          "id": "1594938298603-c8148c4dae35",
          "alt": "Man in a blue suit jacket"
        },
        "items": [
          {
            "name": "Two-piece suit",
            "note": "Stitching only",
            "price": 6500
          },
          {
            "name": "Three-piece suit",
            "note": "Stitching only",
            "price": 8500
          },
          {
            "name": "Tuxedo",
            "note": "Satin lapels",
            "price": 9500
          },
          {
            "name": "Safari suit",
            "note": "Two pieces",
            "price": 4000
          }
        ]
      },
      {
        "key": "ethnic",
        "label": "Occasion wear",
        "photo": {
          "id": "1585412459212-8def26f7e84c",
          "alt": "Black suit jacket laid on a table"
        },
        "items": [
          {
            "name": "Sherwani",
            "note": "Wedding and occasion",
            "price": 9000
          },
          {
            "name": "Kurta pyjama",
            "note": "Cotton or silk",
            "price": 2200
          },
          {
            "name": "Pathani suit",
            "note": "Two pieces",
            "price": 2000
          },
          {
            "name": "Waistcoat",
            "note": "Nehru or classic",
            "price": 2500
          }
        ]
      },
      {
        "key": "everyday",
        "label": "Shirts & trousers",
        "photo": {
          "id": "1633655442432-620aa55d7ac1",
          "alt": "Rack of tailored clothes"
        },
        "items": [
          {
            "name": "Shirt",
            "note": "Formal or casual",
            "price": 900
          },
          {
            "name": "Trousers",
            "note": "Pleated or flat front",
            "price": 1100
          },
          {
            "name": "Coat",
            "note": "Single or double breasted",
            "price": 5500
          },
          {
            "name": "Alteration",
            "note": "Per piece",
            "price": 300
          }
        ]
      }
    ],
    "cta": "Book a fitting",
    "emptyTitle": "Nothing picked yet",
    "emptyText": "Tap Add on what you want made.",
    "noteLabel": "Fabric and occasion",
    "notePlaceholder": "For example: own fabric, wedding in February",
    "footnote": "Sample stitching prices for this demo. The shop's real prices and fabrics go here."
  },
  "gallery": {
    "kicker": "In the shop",
    "title": "Cloth, chalk and *patience*",
    "photos": [
      {
        "id": "1617137968427-85924c800a22",
        "alt": "Man in a blue suit on the street"
      },
      {
        "id": "1497997092403-f091fcf5b6c4",
        "alt": "Sewing machine foot with thread on dark cloth"
      },
      {
        "id": "1603394151492-5e9b974b090b",
        "alt": "Blue suit jacket with a white shirt"
      },
      {
        "id": "1502217625004-89c03571bcca",
        "alt": "Close-up of a sewing needle"
      },
      {
        "id": "1788026661669-18946e6260d4",
        "alt": "Suits and fabric in a tailor shop"
      }
    ]
  },
  "reviews": {
    "title": "Why Kolkata *comes back*",
    "themes": [
      {
        "title": "The fit",
        "text": "Shirts and trousers that fit the first time."
      },
      {
        "title": "Real craft",
        "text": "A long reputation for skilled, careful work."
      },
      {
        "title": "Personal service",
        "text": "The family looks after every order themselves."
      }
    ],
    "note": "Review themes summarised from public reviews. The shop's own reviews go here."
  },
  "visit": {
    "title": "Visit us on *Chowringhee Place*",
    "hours": "11:30 AM to 9 PM, Monday to Saturday. Closed Sunday.",
    "open": 690,
    "close": 1260,
    "closedDay": 0,
    "address": "Chowringhee Place, near The Oberoi Grand, New Market area, Kolkata",
    "note": "Bring a garment that fits you well to your first fitting.",
    "buttons": [
      "Call",
      "WhatsApp",
      "Directions"
    ]
  },
  "bar": [
    "Call",
    "Prices",
    "Book fitting"
  ]
};

export default function Page() {
  return <LocalDemo config={config} />;
}
