import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Pet Arena · Pet shop in Paikpara, Kolkata (demo)" };

const config: DemoConfig = {
  "slug": "pet-arena-kolkata",
  "name": "Pet Arena",
  "logo": "Pet *Arena*",
  "area": "Paikpara, Kolkata",
  "theme": {
    "bg": "#fffaf0",
    "surface": "#ffffff",
    "ink": "#1d2433",
    "muted": "#5b6170",
    "line": "#f0e6d4",
    "accent": "#f2994a",
    "accentInk": "#1d2433",
    "accent2": "#2d9cdb",
    "band": "#1d3557",
    "bandInk": "#fffaf0",
    "display": "'Baloo 2', system-ui, sans-serif",
    "body": "'Nunito', system-ui, sans-serif",
    "radius": "20px",
    "fontsHref": "https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;600;700&display=swap"
  },
  "heroStyle": "split",
  "hero": {
    "kicker": "Pet shop · Paikpara, Kolkata",
    "title": "Everything your pet needs, *one stop*",
    "lead": "Dog and cat food, treats, grooming, toys and honest advice on feeding, vaccines and training. Open every day till 11 PM.",
    "photo": {
      "id": "1591946614720-90a587da4a36",
      "alt": "Happy dog holding a plush toy"
    },
    "primary": "Shop food and treats",
    "secondary": "Ask us on WhatsApp",
    "sticker": "Open till 11 PM"
  },
  "facts": [
    {
      "big": "11 PM",
      "small": "open late every day"
    },
    {
      "big": "Dogs & cats",
      "small": "food, treats and gear"
    },
    {
      "big": "Grooming",
      "small": "baths and trims"
    },
    {
      "big": "Advice",
      "small": "on feeding and vaccines"
    }
  ],
  "strip": [
    "Dog food",
    "Cat food",
    "Treats",
    "Collars",
    "Grooming",
    "Toys",
    "Training tips",
    "Vaccine reminders"
  ],
  "about": {
    "kicker": "The shop",
    "title": "Friendly help for *new pet parents*",
    "text": "Pet Arena on Raja Manindra Road stocks food, treats and accessories for dogs and cats. Our staff answer questions on feeding, medicines and vaccines, in the shop or on WhatsApp. This page lets you check what we stock and order before you come.",
    "points": [
      "Dry and wet food for dogs and cats",
      "Treats, biscuits, collars and chains",
      "Grooming and pet care help",
      "Guidance on feeding, vaccines and training"
    ],
    "photo": {
      "id": "1529472119196-cb724127a98e",
      "alt": "Dogs of many breeds by a pink wall"
    }
  },
  "features": {
    "kicker": "What we do",
    "title": "Happy pets, *calm owners*",
    "cards": [
      {
        "title": "Food and treats",
        "text": "The brands your vet suggests, in stock.",
        "photo": {
          "id": "1714068691210-073dc52c6c1d",
          "alt": "Dog eating from a bowl"
        }
      },
      {
        "title": "Grooming",
        "text": "Baths, trims and tick care for a fresh, clean pet.",
        "photo": {
          "id": "1597595735781-6a57fb8e3e3d",
          "alt": "Dog having a bath"
        }
      },
      {
        "title": "New pet advice",
        "text": "What to feed, when to vaccinate and how to train.",
        "photo": {
          "id": "1534361960057-19889db9621e",
          "alt": "Fluffy puppy running on grass"
        }
      }
    ]
  },
  "interactive": {
    "kind": "menu",
    "navLabel": "Shop",
    "kicker": "Shop",
    "title": "Order for *pickup*",
    "lead": "Tap Add, tell us your pet and a pickup time, and send the list on WhatsApp.",
    "tabs": [
      {
        "key": "food",
        "label": "Food",
        "photo": {
          "id": "1764249453874-46864677b10e",
          "alt": "Dry pet food kibble"
        },
        "items": [
          {
            "name": "Puppy dry food",
            "note": "3 kg pack",
            "price": 1450
          },
          {
            "name": "Adult dog dry food",
            "note": "3 kg pack",
            "price": 1250
          },
          {
            "name": "Cat dry food",
            "note": "1.2 kg pack",
            "price": 650
          },
          {
            "name": "Wet food pouches",
            "note": "Pack of 6",
            "price": 330
          }
        ]
      },
      {
        "key": "grooming",
        "label": "Grooming",
        "photo": {
          "id": "1611173622933-91942d394b04",
          "alt": "Small dog being combed"
        },
        "items": [
          {
            "name": "Bath and blow dry",
            "note": "Small dog",
            "price": 600
          },
          {
            "name": "Full grooming",
            "note": "Bath, trim, nails",
            "price": 1200
          },
          {
            "name": "Tick and flea bath",
            "note": "Medicated",
            "price": 800
          },
          {
            "name": "Nail clipping",
            "note": "Quick visit",
            "price": 200
          }
        ]
      },
      {
        "key": "treats",
        "label": "Treats & toys",
        "photo": {
          "id": "1568640347023-a616a30bc3bd",
          "alt": "Bone-shaped dog treats"
        },
        "items": [
          {
            "name": "Chicken jerky treats",
            "note": "100 g",
            "price": 199
          },
          {
            "name": "Dog biscuits",
            "note": "500 g",
            "price": 180
          },
          {
            "name": "Chew toy",
            "note": "Rubber bone",
            "price": 250
          },
          {
            "name": "Collar and leash set",
            "note": "Adjustable",
            "price": 450
          }
        ]
      }
    ],
    "cta": "Send on WhatsApp",
    "emptyTitle": "Nothing added yet",
    "emptyText": "Tap Add to start your list.",
    "noteLabel": "Your pet and pickup time",
    "notePlaceholder": "For example: Labrador puppy, pickup at 7 PM",
    "footnote": "Sample products and prices for this demo. Pet Arena's real stock and prices go here."
  },
  "gallery": {
    "kicker": "Our regulars",
    "title": "Waggy tails and *happy purrs*",
    "photos": [
      {
        "id": "1494947665470-20322015e3a8",
        "alt": "Dogs on leads in a park"
      },
      {
        "id": "1592194996308-7b43878e84a6",
        "alt": "Kitten reaching up a paw"
      },
      {
        "id": "1625316708582-7c38734be31d",
        "alt": "Grey and white miniature schnauzer"
      },
      {
        "id": "1616668983570-a971956d8928",
        "alt": "Russian blue cat on a table"
      },
      {
        "id": "1608408891486-f5cade977d19",
        "alt": "Small white dog on a wooden floor"
      }
    ]
  },
  "reviews": {
    "title": "Why pet parents *trust us*",
    "themes": [
      {
        "title": "Healthy pets",
        "text": "Owners say their pets settled in well and stayed healthy."
      },
      {
        "title": "Know their stuff",
        "text": "Polite staff who explain food, medicines and vaccines."
      },
      {
        "title": "Help after you leave",
        "text": "Questions answered on the phone and WhatsApp."
      }
    ],
    "note": "Review themes summarised from public reviews. Pet Arena's own reviews go here."
  },
  "visit": {
    "title": "Visit us in *Paikpara*",
    "hours": "10 AM to 11 PM, every day",
    "open": 600,
    "close": 1380,
    "address": "Raja Manindra Road, Gangulipara, Paikpara, Kolkata",
    "note": "Bring your pet's food packet and we will match it.",
    "buttons": [
      "Call",
      "WhatsApp",
      "Directions"
    ]
  },
  "bar": [
    "Call",
    "Shop",
    "WhatsApp"
  ]
};

export default function Page() {
  return <LocalDemo config={config} />;
}
