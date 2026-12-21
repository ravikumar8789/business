import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Dover Top Shop · Cafe and seafood in Dover, Tasmania (demo)" };

const config: DemoConfig = {
  "slug": "dover-top-shop",
  "name": "Dover Top Shop",
  "logo": "Dover *Top Shop*",
  "area": "Dover, Tasmania",
  "currency": "AUD",
  "timeZone": "Australia/Hobart",
  "theme": {
    "bg": "#f2f7f8",
    "surface": "#ffffff",
    "ink": "#0a2f44",
    "muted": "#526876",
    "line": "#dbe7eb",
    "accent": "#0b6e99",
    "accentInk": "#ffffff",
    "accent2": "#f2a541",
    "band": "#0a2f44",
    "bandInk": "#f2f7f8",
    "display": "'Oswald', Impact, sans-serif",
    "body": "'Inter', system-ui, sans-serif",
    "radius": "12px",
    "fontsHref": "https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;500;600&display=swap",
    "loud": true
  },
  "heroStyle": "split",
  "hero": {
    "kicker": "Cafe and takeaway · 6979 Huon Highway, Dover",
    "title": "Breakfast early. *Seafood* till late.",
    "lead": "Open early for breakfast and coffee and open till late to get you and the family fed, with fresh seafood and burgers at the bottom of the Huon Valley.",
    "photo": {
      "id": "1769611445765-9b6ca0d2e649",
      "alt": "Box of fish and chips with lemon"
    },
    "primary": "See the menu",
    "secondary": "Call to order",
    "sticker": "Open early"
  },
  "facts": [
    {
      "big": "Early",
      "small": "breakfast and coffee"
    },
    {
      "big": "Late",
      "small": "dinner for the family"
    },
    {
      "big": "Seafood",
      "small": "our speciality"
    },
    {
      "big": "Takeaway",
      "small": "or eat in"
    }
  ],
  "strip": [
    "Breakfast",
    "Coffee",
    "Fish and chips",
    "Scallop pies",
    "Burgers",
    "Takeaway",
    "Dover"
  ],
  "about": {
    "kicker": "The shop",
    "title": "The last good feed *heading south*",
    "text": "Dover Top Shop sits in the centre of Dover on the Huon Highway. Locals stop for coffee in the morning, travellers grab lunch on the way south, and families come back for seafood and burgers at night. This page puts the menu and hours where people can see them, and lets them order ahead.",
    "points": [
      "Breakfast and barista coffee from early",
      "Fresh seafood, fish and chips",
      "Burgers for big appetites",
      "Takeaway for the road"
    ],
    "photo": {
      "id": "1551887196-72e32bfc7bf3",
      "alt": "Cafe counter with plants"
    }
  },
  "features": {
    "kicker": "On the menu",
    "title": "Something for *every hour*",
    "cards": [
      {
        "title": "Breakfast",
        "text": "Eggs, bacon and coffee to start the day.",
        "photo": {
          "id": "1710533788728-800be38530a8",
          "alt": "Eggs, bacon, potatoes and toast"
        }
      },
      {
        "title": "Seafood",
        "text": "Fish, scallops and prawns from the coast.",
        "photo": {
          "id": "1655992829003-b1d5b4b35a73",
          "alt": "Seafood with crab and prawns"
        }
      },
      {
        "title": "Burgers",
        "text": "Big, juicy and made to order.",
        "photo": {
          "id": "1568901346375-23c9450c58cd",
          "alt": "Burger"
        }
      }
    ]
  },
  "interactive": {
    "kind": "menu",
    "navLabel": "Menu",
    "kicker": "Menu",
    "title": "Order *ahead*",
    "lead": "Tap Add, pick a pickup time, and it will be hot and ready when you arrive.",
    "tabs": [
      {
        "key": "breakfast",
        "label": "Breakfast",
        "photo": {
          "id": "1734770205674-d117e4ba7926",
          "alt": "Eggs, bacon, hash browns and toast"
        },
        "items": [
          {
            "name": "Big breakfast",
            "note": "Eggs, bacon, toast",
            "price": 24
          },
          {
            "name": "Bacon and egg roll",
            "note": "Takeaway",
            "price": 12
          },
          {
            "name": "Eggs on toast",
            "note": "Your way",
            "price": 15
          },
          {
            "name": "Flat white",
            "note": "Regular",
            "price": 5
          }
        ]
      },
      {
        "key": "seafood",
        "label": "Seafood",
        "photo": {
          "id": "1764397557799-258db31fe6a4",
          "alt": "Fish and chips with lemon"
        },
        "items": [
          {
            "name": "Fish and chips",
            "note": "Battered or grilled",
            "price": 22
          },
          {
            "name": "Scallop pie",
            "note": "Tassie classic",
            "price": 12
          },
          {
            "name": "Salt and pepper calamari",
            "note": "With chips",
            "price": 20
          },
          {
            "name": "Seafood basket",
            "note": "For one",
            "price": 30
          }
        ]
      },
      {
        "key": "burgers",
        "label": "Burgers",
        "photo": {
          "id": "1634539453238-564a0273266a",
          "alt": "Burger with fries"
        },
        "items": [
          {
            "name": "Beef burger",
            "note": "With chips",
            "price": 18
          },
          {
            "name": "The lot burger",
            "note": "Egg, bacon, beetroot",
            "price": 22
          },
          {
            "name": "Fish burger",
            "note": "With chips",
            "price": 19
          },
          {
            "name": "Kids burger",
            "note": "With chips",
            "price": 12
          }
        ]
      }
    ],
    "cta": "Order for pickup",
    "emptyTitle": "Nothing added yet",
    "emptyText": "Tap Add to start your order.",
    "noteLabel": "Pickup time and name",
    "notePlaceholder": "For example: 6:30 PM, Jordan",
    "footnote": "Sample menu and prices for this demo. Dover Top Shop's real menu and photos go here."
  },
  "gallery": {
    "kicker": "In Dover",
    "title": "Fresh, hot and *fast*",
    "photos": [
      {
        "id": "1772372043852-4a33ae5c8987",
        "alt": "Fish and chips with peas and tea"
      },
      {
        "id": "1697748836791-9ddf7e616ece",
        "alt": "Fried fish and fries"
      },
      {
        "id": "1611599538235-128e54f1250f",
        "alt": "Fried food on a checked plate"
      },
      {
        "id": "1634539453238-564a0273266a",
        "alt": "Burger and fries to take away"
      },
      {
        "id": "1576777647209-e8733d7b851d",
        "alt": "Hot chips"
      }
    ]
  },
  "reviews": {
    "title": "Why Dover *stops in*",
    "themes": [
      {
        "title": "Great burgers",
        "text": "Big burgers that hit the spot."
      },
      {
        "title": "Fresh seafood",
        "text": "Seafood done simply and well."
      },
      {
        "title": "Open when you need it",
        "text": "Early coffee and late dinners."
      }
    ],
    "note": "Sample review themes for this demo. Dover Top Shop's real reviews go here."
  },
  "visit": {
    "title": "Find us on the *Huon Highway*",
    "hours": "Open early till late, every day",
    "open": 420,
    "close": 1170,
    "address": "6979 Huon Highway, Dover, Tasmania",
    "note": "Sample hours for this demo (7 AM to 7:30 PM). The shop's real hours go here.",
    "buttons": [
      "Call",
      "Email us",
      "Directions"
    ]
  },
  "bar": [
    "Call",
    "Menu",
    "Order"
  ]
};

export default function Page() {
  return <LocalDemo config={config} />;
}
