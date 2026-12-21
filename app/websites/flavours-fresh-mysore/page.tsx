import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Flavours Fresh · Cake shop in Mysore (demo)" };

const config: DemoConfig = {
  "slug": "flavours-fresh-mysore",
  "name": "Flavours Fresh",
  "logo": "Flavours *Fresh*",
  "area": "Vijayanagar, Mysore",
  "theme": {
    "bg": "#fff8f2",
    "surface": "#ffffff",
    "ink": "#3a2219",
    "muted": "#76625a",
    "line": "#f3e3d8",
    "accent": "#e85d75",
    "accentInk": "#ffffff",
    "accent2": "#f5c16c",
    "band": "#4a2c21",
    "bandInk": "#fff8f2",
    "display": "'Yeseva One', Georgia, serif",
    "body": "'Nunito', system-ui, sans-serif",
    "radius": "22px",
    "fontsHref": "https://fonts.googleapis.com/css2?family=Yeseva+One&family=Nunito:wght@400;600;700&display=swap"
  },
  "heroStyle": "split",
  "hero": {
    "kicker": "Cake shop · Vijayanagar 2nd Stage, Mysore",
    "title": "Cakes made for *your* day",
    "lead": "Birthday and custom cakes, cupcakes, cake pops, brownies and cheesecakes, made fresh in Vijayanagar at prices that feel fair.",
    "photo": {
      "id": "1606983340126-99ab4feaa64a",
      "alt": "Chocolate birthday cake with frosting roses"
    },
    "primary": "Order a cake",
    "secondary": "Order on WhatsApp",
    "sticker": "Custom cakes"
  },
  "facts": [
    {
      "big": "Custom",
      "small": "cakes for any occasion"
    },
    {
      "big": "10 AM",
      "small": "open every day till 10 PM"
    },
    {
      "big": "Fresh",
      "small": "baked daily"
    },
    {
      "big": "Sundaes",
      "small": "and little treats too"
    }
  ],
  "strip": [
    "Black Forest",
    "Red Velvet",
    "German Truffle",
    "Butterscotch",
    "Blueberry",
    "Mango",
    "Cake pops",
    "Cheesecake"
  ],
  "about": {
    "kicker": "The shop",
    "title": "Good cake, *fair price*",
    "text": "Flavours Fresh bakes cakes and treats on High Tension Double Road in Vijayanagar. Pick a flavour, write the message for the cake and choose a pickup time here, then send the order on WhatsApp.",
    "points": [
      "Birthday and custom cakes",
      "Cupcakes, cake pops and cookies",
      "Brownies, blondies, tarts and cheesecakes",
      "Ice cream sundaes"
    ],
    "photo": {
      "id": "1517433670267-08bbd4be890f",
      "alt": "Bakery counter with fresh cakes"
    }
  },
  "features": {
    "kicker": "Favourites",
    "title": "Something *sweet* for everyone",
    "cards": [
      {
        "title": "Birthday cakes",
        "text": "Your flavour, your message, your design.",
        "photo": {
          "id": "1595261072825-e41bf12ea0b4",
          "alt": "Two-tier chocolate birthday cake"
        }
      },
      {
        "title": "Cupcakes and cake pops",
        "text": "Party-sized treats for kids and office desks.",
        "photo": {
          "id": "1693060258764-eb0703f47690",
          "alt": "Three frosted cupcakes"
        }
      },
      {
        "title": "Brownies and cheesecake",
        "text": "Rich bakes for when a slice is enough.",
        "photo": {
          "id": "1578985545062-69928b1d9587",
          "alt": "Chocolate cake on a stand"
        }
      }
    ]
  },
  "interactive": {
    "kind": "menu",
    "navLabel": "Cakes",
    "kicker": "Cakes and treats",
    "title": "Order *ahead*",
    "lead": "Tap Add, write the message for the cake and a pickup time, and send it on WhatsApp.",
    "tabs": [
      {
        "key": "cakes",
        "label": "Cakes (½ kg)",
        "photo": {
          "id": "1606890737304-57a1ca8a5b62",
          "alt": "Black forest cake"
        },
        "items": [
          {
            "name": "Black Forest",
            "note": "Classic",
            "price": 450
          },
          {
            "name": "Butterscotch",
            "note": "Crunchy praline",
            "price": 450
          },
          {
            "name": "Mango",
            "note": "Fresh cream",
            "price": 500
          },
          {
            "name": "Blueberry",
            "note": "Fruit topping",
            "price": 550
          },
          {
            "name": "German Truffle",
            "note": "Rich chocolate",
            "price": 600
          },
          {
            "name": "Red Velvet",
            "note": "Cream cheese",
            "price": 650
          }
        ]
      },
      {
        "key": "treats",
        "label": "Little treats",
        "photo": {
          "id": "1519869325930-281384150729",
          "alt": "Cupcakes with frosting"
        },
        "items": [
          {
            "name": "Cupcake",
            "note": "Choice of flavour",
            "price": 80
          },
          {
            "name": "Cake pop",
            "note": "Chocolate dipped",
            "price": 60
          },
          {
            "name": "Cookie box",
            "note": "6 cookies",
            "price": 150
          },
          {
            "name": "Blondie",
            "note": "White chocolate",
            "price": 90
          }
        ]
      },
      {
        "key": "more",
        "label": "Brownies & sundaes",
        "photo": {
          "id": "1578985545062-69928b1d9587",
          "alt": "Chocolate cake on a stand"
        },
        "items": [
          {
            "name": "Brownie",
            "note": "Walnut or plain",
            "price": 90
          },
          {
            "name": "Cheesecake slice",
            "note": "Baked",
            "price": 160
          },
          {
            "name": "Chocolate sundae",
            "note": "Brownie base",
            "price": 180
          },
          {
            "name": "Fruit sundae",
            "note": "Seasonal fruit",
            "price": 170
          }
        ]
      }
    ],
    "cta": "Order on WhatsApp",
    "emptyTitle": "Nothing added yet",
    "emptyText": "Tap Add on a cake to start.",
    "noteLabel": "Message on the cake and pickup time",
    "notePlaceholder": "For example: Happy Birthday Ananya, 6 PM Saturday",
    "footnote": "Sample flavours and prices for this demo. Flavours Fresh's own menu and photos go here."
  },
  "gallery": {
    "kicker": "From our counter",
    "title": "Baked fresh in *Vijayanagar*",
    "photos": [
      {
        "id": "1557308536-ee471ef2c390",
        "alt": "Pink cake with flowers and berries"
      },
      {
        "id": "1688153009623-0d9a3ba1b105",
        "alt": "Red velvet cake slice"
      },
      {
        "id": "1565958011703-44f9829ba187",
        "alt": "Decorated cake with fruit"
      },
      {
        "id": "1584982890941-b788ae5a54df",
        "alt": "Cake topped with a strawberry"
      },
      {
        "id": "1604413191066-4dd20bedf486",
        "alt": "Pink and white cake with flowers"
      }
    ]
  },
  "reviews": {
    "title": "Why Mysore *orders here*",
    "themes": [
      {
        "title": "So many choices",
        "text": "A big range of birthday cakes to pick from."
      },
      {
        "title": "Made your way",
        "text": "Cakes customised for the occasion."
      },
      {
        "title": "Quick and friendly",
        "text": "Fast replies and a warm welcome from the owner and staff."
      }
    ],
    "note": "Review themes summarised from public reviews. Flavours Fresh's own reviews go here."
  },
  "visit": {
    "title": "Find us in *Vijayanagar*",
    "hours": "10 AM to 10 PM, Monday to Saturday. Sunday till 10:30 PM.",
    "open": 600,
    "close": 1320,
    "address": "High Tension Double Road, Vijayanagar 2nd Stage, Mysore",
    "note": "Order custom cakes a day ahead.",
    "buttons": [
      "Call",
      "WhatsApp",
      "Directions"
    ]
  },
  "bar": [
    "Call",
    "Cakes",
    "Order"
  ]
};

export default function Page() {
  return <LocalDemo config={config} />;
}
