import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Poolish & Co. · Sourdough bakery in Cygnet (demo)" };

const config: DemoConfig = {
  "slug": "poolish-and-co-cygnet",
  "name": "Poolish & Co.",
  "logo": "Poolish *&* Co.",
  "area": "Cygnet, Tasmania",
  "currency": "AUD",
  "timeZone": "Australia/Hobart",
  "theme": {
    "bg": "#f6f1e7",
    "surface": "#ffffff",
    "ink": "#1e2a4a",
    "muted": "#5f6475",
    "line": "#e6dccb",
    "accent": "#b4712f",
    "accentInk": "#ffffff",
    "accent2": "#1e2a4a",
    "band": "#1e2a4a",
    "bandInk": "#f6f1e7",
    "display": "'Cormorant Garamond', Georgia, serif",
    "body": "'Inter', system-ui, sans-serif",
    "radius": "8px",
    "fontsHref": "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;500;600&display=swap"
  },
  "heroStyle": "split",
  "hero": {
    "kicker": "Bakery · 26A Mary Street, Cygnet",
    "title": "Sourdough and pastry, *baked with care*",
    "lead": "Artisanal sourdough, contemporary and classic French pastries and savoury treats in the heart of Cygnet. Pre-order your loaves so they are waiting for you.",
    "photo": {
      "id": "1767065887348-6e76f3338c80",
      "alt": "Hands holding a fresh sourdough loaf"
    },
    "primary": "Pre-order loaves",
    "secondary": "Opening hours",
    "sticker": "Thu to Sun"
  },
  "facts": [
    {
      "big": "Thu–Sun",
      "small": "open 8:30 AM to 2 PM"
    },
    {
      "big": "Sourdough",
      "small": "long-fermented loaves"
    },
    {
      "big": "French",
      "small": "classic and new pastries"
    },
    {
      "big": "Pre-order",
      "small": "so you never miss out"
    }
  ],
  "strip": [
    "Sourdough",
    "Croissants",
    "Pain au chocolat",
    "Danishes",
    "Savoury pastries",
    "Mary Street",
    "Cygnet"
  ],
  "about": {
    "kicker": "The bakery",
    "title": "Small batches, *big flavour*",
    "text": "Poolish & Co. bakes sourdough and French pastries on Mary Street. The cabinet sells out on busy days, so this page lets locals pre-order loaves and pastries online, like Christmas Eve orders, and pick them up without the wait.",
    "points": [
      "Naturally leavened sourdough",
      "Contemporary and classic French pastries",
      "Savoury bakes for lunch",
      "Pre-orders for busy days and holidays"
    ],
    "photo": {
      "id": "1763297014734-e2ac58a6f3c0",
      "alt": "Loaves of artisan bread on a rack"
    }
  },
  "features": {
    "kicker": "From the oven",
    "title": "Worth getting up *early* for",
    "cards": [
      {
        "title": "Sourdough",
        "text": "Crusty loaves with an open, chewy crumb.",
        "photo": {
          "id": "1767065888377-e5ffb4e39645",
          "alt": "Rustic sourdough loaf on a board"
        }
      },
      {
        "title": "French pastries",
        "text": "Butter-layered croissants and seasonal pastries.",
        "photo": {
          "id": "1555507036-ab1f4038808a",
          "alt": "Golden croissants"
        }
      },
      {
        "title": "Savoury treats",
        "text": "Something hearty to go with your coffee.",
        "photo": {
          "id": "1517433670267-08bbd4be890f",
          "alt": "Bakery counter with bread and rolls"
        }
      }
    ]
  },
  "interactive": {
    "kind": "menu",
    "navLabel": "Pre-order",
    "kicker": "Pre-order",
    "title": "Reserve your *bake*",
    "lead": "Tap Add, pick a pickup day, and your order is set aside before the cabinet opens.",
    "tabs": [
      {
        "key": "bread",
        "label": "Sourdough",
        "photo": {
          "id": "1590301157172-7ba48dd1c2b2",
          "alt": "Sourdough loaf cut in half"
        },
        "items": [
          {
            "name": "White sourdough",
            "note": "Large loaf",
            "price": 12
          },
          {
            "name": "Wholemeal sourdough",
            "note": "Large loaf",
            "price": 13
          },
          {
            "name": "Seeded sourdough",
            "note": "Large loaf",
            "price": 14
          },
          {
            "name": "Baguette",
            "note": "Each",
            "price": 6
          }
        ]
      },
      {
        "key": "pastry",
        "label": "Pastries",
        "photo": {
          "id": "1555507036-ab1f4038808a",
          "alt": "Croissants"
        },
        "items": [
          {
            "name": "Croissant",
            "note": "Butter",
            "price": 6
          },
          {
            "name": "Pain au chocolat",
            "note": "Dark chocolate",
            "price": 7
          },
          {
            "name": "Seasonal danish",
            "note": "Changes weekly",
            "price": 7.5
          },
          {
            "name": "Almond croissant",
            "note": "Twice baked",
            "price": 8
          }
        ]
      },
      {
        "key": "savoury",
        "label": "Savoury",
        "photo": {
          "id": "1517433670267-08bbd4be890f",
          "alt": "Bakery counter with rolls"
        },
        "items": [
          {
            "name": "Ham and cheese croissant",
            "note": "Warmed",
            "price": 9
          },
          {
            "name": "Savoury danish",
            "note": "Changes weekly",
            "price": 9
          },
          {
            "name": "Sausage roll",
            "note": "Pork and fennel",
            "price": 8
          }
        ]
      }
    ],
    "cta": "Pre-order for pickup",
    "emptyTitle": "Nothing added yet",
    "emptyText": "Tap Add to start your pre-order.",
    "noteLabel": "Pickup day and name",
    "notePlaceholder": "For example: Thursday 24 Dec, Sam",
    "footnote": "Sample products and prices for this demo. Poolish & Co.'s own menu and photos go here."
  },
  "gallery": {
    "kicker": "On Mary Street",
    "title": "Flour, water, *time*",
    "photos": [
      {
        "id": "1778472459221-0df20e520241",
        "alt": "Rustic sourdough loaf on a dark background"
      },
      {
        "id": "1509440159596-0249088772ff",
        "alt": "Seeded and rye loaves with wheat"
      },
      {
        "id": "1613396874083-2d5fbe59ae79",
        "alt": "Hands holding a loaf on a board"
      },
      {
        "id": "1597604391235-a7429b4b350c",
        "alt": "Bread on a chopping board"
      },
      {
        "id": "1620921592619-652411a0d01a",
        "alt": "Bread on a round wooden tray"
      }
    ]
  },
  "reviews": {
    "title": "Why Cygnet *lines up*",
    "themes": [
      {
        "title": "Real sourdough",
        "text": "Proper crust and flavour, every bake."
      },
      {
        "title": "Beautiful pastry",
        "text": "Flaky, buttery and worth the drive."
      },
      {
        "title": "Friendly bakers",
        "text": "A warm welcome at the counter."
      }
    ],
    "note": "Sample review themes for this demo. Poolish & Co.'s real reviews go here."
  },
  "visit": {
    "title": "Find us on *Mary Street*",
    "hours": "8:30 AM to 2 PM, Thursday to Sunday. Closed Monday to Wednesday.",
    "open": 510,
    "close": 840,
    "closedDay": [
      1,
      2,
      3
    ],
    "address": "26A Mary Street, Cygnet, Tasmania",
    "note": "Hours from the Huon Valley Council directory.",
    "buttons": [
      "Pre-order",
      "Email us",
      "Directions"
    ]
  },
  "bar": [
    "Hours",
    "Pre-order",
    "Visit"
  ]
};

export default function Page() {
  return <LocalDemo config={config} />;
}
