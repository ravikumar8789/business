import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Floral World · Florist in Bhowanipore, Kolkata (demo)" };

const config: DemoConfig = {
  "slug": "floral-world-kolkata",
  "name": "Floral World",
  "logo": "Floral *World*",
  "area": "Bhowanipore, Kolkata",
  "theme": {
    "bg": "#fff6f6",
    "surface": "#ffffff",
    "ink": "#2a1b1f",
    "muted": "#6e5a5f",
    "line": "#f1dfe2",
    "accent": "#c2185b",
    "accentInk": "#ffffff",
    "accent2": "#4c8c4a",
    "band": "#3b1d27",
    "bandInk": "#fff6f6",
    "display": "'Fraunces', Georgia, serif",
    "body": "'DM Sans', system-ui, sans-serif",
    "radius": "18px",
    "fontsHref": "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=DM+Sans:wght@400;500;700&display=swap"
  },
  "heroStyle": "split",
  "hero": {
    "kicker": "Florist · Bhowanipore, Kolkata",
    "title": "Flowers at the door, *same day*",
    "lead": "Roses, orchids, baskets and flower-and-cake combos, made up fresh in Bhowanipore and delivered the same day. Open early till late, every day.",
    "photo": {
      "id": "1487070183336-b863922373d4",
      "alt": "Bouquets outside a flower shop"
    },
    "primary": "Pick a bouquet",
    "secondary": "Order on WhatsApp",
    "sticker": "Same-day delivery"
  },
  "facts": [
    {
      "big": "2013",
      "small": "arranging flowers since"
    },
    {
      "big": "7 AM",
      "small": "open every day till 10 PM"
    },
    {
      "big": "Same day",
      "small": "delivery across Kolkata"
    },
    {
      "big": "Eggless",
      "small": "cakes in our combos"
    }
  ],
  "strip": [
    "Roses",
    "Orchids",
    "Baskets",
    "Flowers + cake",
    "Teddy combos",
    "Car and room decor",
    "Garlands"
  ],
  "about": {
    "kicker": "The shop",
    "title": "For every *last-minute* moment",
    "text": "Floral World has made up bouquets in Bhowanipore since 2013. Birthdays, anniversaries, a sorry or a well done: pick the flowers here, add a card message, and we deliver them the same day.",
    "points": [
      "Imported and local flowers",
      "Flower and eggless cake combos",
      "Room, tray and car decoration",
      "Garlands for pujas and weddings"
    ],
    "photo": {
      "id": "1639696194673-67b86204b885",
      "alt": "A flower shop full of fresh flowers"
    }
  },
  "features": {
    "kicker": "Most ordered",
    "title": "Say it with *flowers*",
    "cards": [
      {
        "title": "Roses",
        "text": "Bunches and baskets in red, pink, yellow and mixed.",
        "photo": {
          "id": "1564046710162-5959a502ffe6",
          "alt": "Roses in many colours"
        }
      },
      {
        "title": "Baskets and bouquets",
        "text": "Made up fresh for the person and the moment.",
        "photo": {
          "id": "1600104197373-c07cc35e4f61",
          "alt": "Flowers in a woven basket"
        }
      },
      {
        "title": "Flowers with cake",
        "text": "Roses with a half-kilo eggless cake, delivered together.",
        "photo": {
          "id": "1606890737304-57a1ca8a5b62",
          "alt": "Black forest cake"
        }
      }
    ]
  },
  "interactive": {
    "kind": "menu",
    "navLabel": "Bouquets",
    "kicker": "Bouquets",
    "title": "Build your *order*",
    "lead": "Tap Add, write your card message and delivery time, and send it on WhatsApp.",
    "tabs": [
      {
        "key": "roses",
        "label": "Roses",
        "photo": {
          "id": "1564046710162-5959a502ffe6",
          "alt": "Bunches of roses"
        },
        "items": [
          {
            "name": "Enchanting Red",
            "note": "Red roses bunch",
            "price": 779
          },
          {
            "name": "15 Pink Roses Bunch",
            "note": "Pink roses",
            "price": 780
          },
          {
            "name": "Round Basket of 20 Red Roses",
            "note": "Basket",
            "price": 1299
          },
          {
            "name": "Rapturous Red",
            "note": "Red roses",
            "price": 1299
          }
        ]
      },
      {
        "key": "mixed",
        "label": "Orchids & mixed",
        "photo": {
          "id": "1565695951564-007d8f297e48",
          "alt": "Mixed flower bouquets"
        },
        "items": [
          {
            "name": "6 Purple Orchids Pink Paper Bunch",
            "note": "Orchids",
            "price": 714
          },
          {
            "name": "Brilliant Hues",
            "note": "Mixed flowers",
            "price": 909
          },
          {
            "name": "Exotic Orchids",
            "note": "Orchid arrangement",
            "price": 1689
          },
          {
            "name": "Hearty Congratulations",
            "note": "Large arrangement",
            "price": 2859
          }
        ]
      },
      {
        "key": "combos",
        "label": "Flowers + cake",
        "photo": {
          "id": "1688153009623-0d9a3ba1b105",
          "alt": "Slice of red velvet cake"
        },
        "items": [
          {
            "name": "10 Red Roses & ½ kg Black Forest Cake",
            "note": "Eggless cake",
            "price": 1039
          },
          {
            "name": "12 Pink Roses with ½ kg Pineapple Cake",
            "note": "Eggless cake",
            "price": 1039
          },
          {
            "name": "8 Red Roses with 6 Chocolates",
            "note": "Roses and chocolates",
            "price": 1169
          },
          {
            "name": "Red Velvet Cake with 15 Red Roses",
            "note": "Eggless cake",
            "price": 1429
          }
        ]
      }
    ],
    "cta": "Order on WhatsApp",
    "emptyTitle": "Nothing added yet",
    "emptyText": "Tap Add on a bouquet to start.",
    "noteLabel": "Card message and delivery time",
    "notePlaceholder": "For example: Happy birthday Mou, deliver by 6 PM",
    "footnote": "Bouquet names and prices as listed for the shop online. Photos are stock pictures; Floral World's own photos go here."
  },
  "gallery": {
    "kicker": "Fresh today",
    "title": "Straight from the *flower market*",
    "photos": [
      {
        "id": "1589244159943-460088ed5c92",
        "alt": "Pink flowers in a steel bucket"
      },
      {
        "id": "1586704235550-c4267ca3e6e9",
        "alt": "Red and white flowers on a rack"
      },
      {
        "id": "1619707046314-e76ae25d5ab3",
        "alt": "Mixed bouquet"
      },
      {
        "id": "1589243853654-393fcf7c870b",
        "alt": "Pink roses and peony buds"
      },
      {
        "id": "1558861122-40aa75d3a841",
        "alt": "Flowers by a wooden ladder"
      }
    ]
  },
  "reviews": {
    "title": "Why Kolkata *orders here*",
    "themes": [
      {
        "title": "Fresh roses",
        "text": "Flowers that arrive fresh and last."
      },
      {
        "title": "On time",
        "text": "Deliveries that arrive when promised."
      },
      {
        "title": "Helpful staff",
        "text": "Help choosing the right bouquet and price."
      }
    ],
    "note": "Review themes summarised from public reviews. Floral World's own reviews go here."
  },
  "visit": {
    "title": "Visit us in *Bhowanipore*",
    "hours": "7 AM to 10 PM, every day",
    "open": 420,
    "close": 1320,
    "address": "Justice Chandra Madhab Road, Bhowanipore, Kolkata",
    "note": "Order by afternoon for same-day delivery.",
    "buttons": [
      "Call",
      "WhatsApp",
      "Directions"
    ]
  },
  "bar": [
    "Call",
    "Bouquets",
    "Order"
  ]
};

export default function Page() {
  return <LocalDemo config={config} />;
}
