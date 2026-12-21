import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Cinnamon and Cherry · Turkish-inspired cafe in Franklin (demo)" };

const config: DemoConfig = {
  "slug": "cinnamon-and-cherry-franklin",
  "name": "Cinnamon and Cherry",
  "logo": "Cinnamon *&* Cherry",
  "area": "Franklin, Tasmania",
  "currency": "AUD",
  "timeZone": "Australia/Hobart",
  "theme": {
    "bg": "#fbf3ea",
    "surface": "#ffffff",
    "ink": "#2e1a16",
    "muted": "#6f5a52",
    "line": "#eddccb",
    "accent": "#9b2335",
    "accentInk": "#ffffff",
    "accent2": "#c47a2c",
    "band": "#3a1f1a",
    "bandInk": "#fbf3ea",
    "display": "'Fraunces', Georgia, serif",
    "body": "'Outfit', system-ui, sans-serif",
    "radius": "18px",
    "fontsHref": "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Outfit:wght@400;500;600&display=swap"
  },
  "heroStyle": "split",
  "hero": {
    "kicker": "Turkish-inspired cafe and bakery · Franklin",
    "title": "Local produce, a *Turkish twist*",
    "lead": "Fresh bread and pastries, Turkish breakfasts and dips made from fruit, nuts and herbs we grow ourselves, across the road from the Huon River.",
    "photo": {
      "id": "1768236067917-8d7e2bdc9dd8",
      "alt": "Turkish breakfast spread on a checked tablecloth"
    },
    "primary": "See this week's menus",
    "secondary": "Opening hours",
    "sticker": "Wed to Sun"
  },
  "facts": [
    {
      "big": "Wed–Fri",
      "small": "bakery menu, 9 to 3"
    },
    {
      "big": "Sat–Sun",
      "small": "brunch menu, 9 to 3"
    },
    {
      "big": "Home grown",
      "small": "fruit, nuts and herbs"
    },
    {
      "big": "Vegan & GF",
      "small": "plenty of options"
    }
  ],
  "strip": [
    "Simit",
    "Pide",
    "Meze",
    "Turkish eggs",
    "Brioche",
    "Kahve",
    "Sahlep",
    "Huon River"
  ],
  "about": {
    "kicker": "The cafe",
    "title": "From our garden to *your table*",
    "text": "Cinnamon and Cherry bakes bread and pastries, sweet and savoury, in the centre of Franklin. Many of the fruits, nuts, vegetables and herbs in our dips, salads, pickles and preserves come from our own garden. Eat in, sit outside, or take it down to the river.",
    "points": [
      "Bakery menu Wednesday to Friday",
      "Turkish-inspired brunch on weekends",
      "Plenty of vegan and gluten-free choices",
      "Outdoor seating and takeaway"
    ],
    "photo": {
      "id": "1501339847302-ac426a4a7cbb",
      "alt": "Cosy cafe corner in warm light"
    }
  },
  "features": {
    "kicker": "On the table",
    "title": "Bakery days and *brunch days*",
    "cards": [
      {
        "title": "Bakery",
        "text": "Simit, brioche and pastries, sweet and savoury.",
        "photo": {
          "id": "1785398606165-4b8f011d70d0",
          "alt": "Freshly baked sesame simit"
        }
      },
      {
        "title": "Weekend brunch",
        "text": "Turkish eggs, meze and pide on Saturday and Sunday.",
        "photo": {
          "id": "1780704664094-1595bf7c9a46",
          "alt": "Eggs cooking with herbs and red sauce"
        }
      },
      {
        "title": "Turkish drinks",
        "text": "Kahve, sahlep, ihlamur and fruity gazoz.",
        "photo": {
          "id": "1517487881594-2787fef5ebf7",
          "alt": "Cup of coffee"
        }
      }
    ]
  },
  "interactive": {
    "kind": "menu",
    "navLabel": "Menus",
    "kicker": "This week's menus",
    "title": "Order for *pickup*",
    "lead": "Tap Add, pick a pickup time, and take it down to the river.",
    "tabs": [
      {
        "key": "bakery",
        "label": "Bakery (Wed–Fri)",
        "photo": {
          "id": "1785398607169-459bf5342afb",
          "alt": "Hand picking a simit from a pile"
        },
        "items": [
          {
            "name": "Simit",
            "note": "Sesame bread ring",
            "price": 5
          },
          {
            "name": "Brioche",
            "note": "Sweet or savoury",
            "price": 7
          },
          {
            "name": "Börek",
            "note": "Spinach and cheese",
            "price": 9
          },
          {
            "name": "Pastry of the day",
            "note": "Ask what's on",
            "price": 7
          }
        ]
      },
      {
        "key": "brunch",
        "label": "Brunch (Sat–Sun)",
        "photo": {
          "id": "1780704664094-1595bf7c9a46",
          "alt": "Turkish eggs in a pan"
        },
        "items": [
          {
            "name": "Turkish eggs",
            "note": "Poached, scrambled or baked",
            "price": 22
          },
          {
            "name": "Meze plate",
            "note": "Dips, pickles, bread",
            "price": 24
          },
          {
            "name": "Pide",
            "note": "Changes weekly",
            "price": 20
          },
          {
            "name": "Turkish breakfast",
            "note": "For one",
            "price": 26
          }
        ]
      },
      {
        "key": "drinks",
        "label": "Drinks",
        "photo": {
          "id": "1517487881594-2787fef5ebf7",
          "alt": "Coffee cup"
        },
        "items": [
          {
            "name": "Turkish kahve",
            "note": "Traditional coffee",
            "price": 5.5
          },
          {
            "name": "Sahlep",
            "note": "Orchid root latte",
            "price": 6.5
          },
          {
            "name": "Ihlamur",
            "note": "Linden and cinnamon tea",
            "price": 5
          },
          {
            "name": "Gazoz",
            "note": "Fruity fizz",
            "price": 6
          }
        ]
      }
    ],
    "cta": "Order for pickup",
    "emptyTitle": "Nothing added yet",
    "emptyText": "Tap Add to start your order.",
    "noteLabel": "Pickup time and name",
    "notePlaceholder": "For example: Saturday 10:30 AM, Alex",
    "footnote": "Dish and drink names from the cafe's own listings. Prices are samples for this demo; Cinnamon and Cherry's real menu and photos go here."
  },
  "gallery": {
    "kicker": "In Franklin",
    "title": "Slow mornings by *the river*",
    "photos": [
      {
        "id": "1785398607067-64689c1ef9b6",
        "alt": "Simit going into a wood-fired oven"
      },
      {
        "id": "1511969193364-49214445cf91",
        "alt": "Simit sandwiches with cucumber and tomato"
      },
      {
        "id": "1788775021079-8d16d37a10a0",
        "alt": "Pile of sesame simit"
      },
      {
        "id": "1554118811-1e0d58224f24",
        "alt": "Cafe seating"
      },
      {
        "id": "1544787219-7f47ccb76574",
        "alt": "Cup of tea with cookies"
      }
    ]
  },
  "reviews": {
    "title": "Why Franklin *loves it*",
    "themes": [
      {
        "title": "Bakery brunch",
        "text": "Delicious bakes and brunch, week after week."
      },
      {
        "title": "Fabulous coffee",
        "text": "Good coffee and Turkish drinks you won't find elsewhere."
      },
      {
        "title": "Something different",
        "text": "Local produce with a Turkish twist."
      }
    ],
    "note": "Review themes summarised from public comments. Cinnamon and Cherry's own reviews go here."
  },
  "visit": {
    "title": "Find us on the *Huon Highway*",
    "hours": "9 AM to 3 PM, Wednesday to Sunday. Closed Monday and Tuesday.",
    "open": 540,
    "close": 900,
    "closedDay": [
      1,
      2
    ],
    "address": "3416 Huon Highway, Franklin, Tasmania",
    "note": "Hours from the cafe's November timetable: bakery menu Wednesday to Friday, brunch on weekends.",
    "buttons": [
      "Call",
      "Email us",
      "Directions"
    ]
  },
  "bar": [
    "Hours",
    "Menus",
    "Visit"
  ]
};

export default function Page() {
  return <LocalDemo config={config} />;
}
