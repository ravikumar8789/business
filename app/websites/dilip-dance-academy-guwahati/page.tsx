import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Dilip Dance Academy · Guwahati (demo)" };

const config: DemoConfig = {
  "slug": "dilip-dance-academy-guwahati",
  "name": "Dilip Dance Academy",
  "logo": "Dilip *Dance* Academy",
  "area": "VIP Road, Guwahati",
  "theme": {
    "bg": "#fbf7ff",
    "surface": "#ffffff",
    "ink": "#1a0b2e",
    "muted": "#5e5470",
    "line": "#ebe2f5",
    "accent": "#7b2cbf",
    "accentInk": "#ffffff",
    "accent2": "#ff4d8d",
    "band": "#1a0b2e",
    "bandInk": "#fbf7ff",
    "display": "'Bebas Neue', Impact, sans-serif",
    "body": "'Poppins', system-ui, sans-serif",
    "radius": "16px",
    "fontsHref": "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Poppins:wght@400;500;600&display=swap",
    "loud": true
  },
  "heroStyle": "full",
  "hero": {
    "kicker": "Dance academy · VIP Road, Guwahati",
    "title": "Learn to *move*. Love to perform.",
    "lead": "Bollywood, hip hop, Western, fusion and Kathak for every age and level, taught by Dilip Sir and the team since 2007. Your first class is on us.",
    "photo": {
      "id": "1524594152303-9fd13543fe6e",
      "alt": "Dancers practising in front of a mirror"
    },
    "primary": "Pick your style",
    "secondary": "Book a free trial",
    "sticker": "Since 2007"
  },
  "facts": [
    {
      "big": "2007",
      "small": "teaching Guwahati to dance"
    },
    {
      "big": "20+ yrs",
      "small": "Dilip Sir's experience"
    },
    {
      "big": "10+",
      "small": "dance styles"
    },
    {
      "big": "All ages",
      "small": "kids, teens and adults"
    }
  ],
  "strip": [
    "Bollywood",
    "Hip hop",
    "Western",
    "Fusion",
    "Kathak",
    "Dandia",
    "Freestyle",
    "Wedding choreography"
  ],
  "about": {
    "kicker": "The academy",
    "title": "Taught with *heart*",
    "text": "Dilip Mahato started the academy on VIP Road in 2007. Students have gone on to national dance shows and film work, and many more just come to have fun and get fit. This page helps new students pick a style and batch and book a trial in a minute.",
    "points": [
      "Modern and Western dance forms",
      "Batches for kids, teens and adults",
      "Stage shows and competitions",
      "Wedding and event choreography"
    ],
    "photo": {
      "id": "1604954055722-7f80571fbfc3",
      "alt": "Group of dancers in matching t-shirts"
    }
  },
  "features": {
    "kicker": "Classes",
    "title": "Find your *rhythm*",
    "cards": [
      {
        "title": "Bollywood and fusion",
        "text": "High-energy routines to the songs you love.",
        "photo": {
          "id": "1547153760-18fc86324498",
          "alt": "Woman dancing on stage"
        }
      },
      {
        "title": "Hip hop and Western",
        "text": "Grooves, footwork and freestyle from the basics.",
        "photo": {
          "id": "1761882619891-6529ff92df0a",
          "alt": "Man dancing in a studio"
        }
      },
      {
        "title": "Stage shows",
        "text": "Perform on stage at our shows and events.",
        "photo": {
          "id": "1560088161-ca82e528afc9",
          "alt": "Dancers performing on stage"
        }
      }
    ]
  },
  "interactive": {
    "kind": "plans",
    "kicker": "Batches and fees",
    "title": "Which style is *yours*?",
    "lead": "Pick a style to see a sample week and the batch most students start with.",
    "goals": [
      {
        "key": "bolly",
        "label": "Bollywood",
        "line": "Big moves, big smiles. Learn full routines to popular songs.",
        "week": [
          [
            "Tue",
            "Warm-up and basic steps"
          ],
          [
            "Thu",
            "Routine practice"
          ],
          [
            "Sat",
            "Full routine run-through"
          ]
        ],
        "suggest": "Monthly batch, 3 days a week"
      },
      {
        "key": "hiphop",
        "label": "Hip hop",
        "line": "Grooves, footwork and freestyle, from the very first step.",
        "week": [
          [
            "Mon",
            "Grooves and isolations"
          ],
          [
            "Wed",
            "Footwork"
          ],
          [
            "Fri",
            "Choreography"
          ],
          [
            "Sun",
            "Freestyle session"
          ]
        ],
        "suggest": "Quarterly batch"
      },
      {
        "key": "kathak",
        "label": "Kathak",
        "line": "Classical footwork, spins and expression, step by step.",
        "week": [
          [
            "Tue",
            "Tatkaar footwork"
          ],
          [
            "Thu",
            "Chakkar and hand movements"
          ],
          [
            "Sat",
            "Composition"
          ]
        ],
        "suggest": "Quarterly batch"
      }
    ],
    "cta": "Book a free trial class",
    "plans": [
      {
        "name": "Monthly",
        "price": "₹1,200",
        "per": "/ month",
        "points": [
          "3 classes a week",
          "One style",
          "Kids or adults batch"
        ]
      },
      {
        "name": "Quarterly",
        "price": "₹3,200",
        "per": "/ 3 months",
        "points": [
          "Everything in Monthly",
          "Stage show chance",
          "One extra workshop"
        ],
        "best": true
      },
      {
        "name": "Wedding dance",
        "price": "Ask us",
        "per": "/ event",
        "points": [
          "Couple or family routine",
          "Your songs",
          "Practice at your pace"
        ]
      }
    ],
    "footnote": "Sample batches and fees for this demo. The academy's real timetable and fees go here."
  },
  "gallery": {
    "kicker": "In the studio",
    "title": "Every class a *performance*",
    "photos": [
      {
        "id": "1504609813442-a8924e83f76e",
        "alt": "Group of people dancing"
      },
      {
        "id": "1550026593-cb89847b168d",
        "alt": "Group performing on stage"
      },
      {
        "id": "1555489401-79c274997434",
        "alt": "Two dancers"
      },
      {
        "id": "1541904845547-0eaf866de232",
        "alt": "Woman dancing on stage"
      },
      {
        "id": "1524330685423-3e1966445abe",
        "alt": "Dancer with arm raised"
      }
    ]
  },
  "reviews": {
    "title": "Why students *keep coming*",
    "themes": [
      {
        "title": "Great teachers",
        "text": "Students praise Dilip Sir and Madhuri Ma'am."
      },
      {
        "title": "Good teaching",
        "text": "Clear, high-quality classes for every level."
      },
      {
        "title": "Like a family",
        "text": "A positive, supportive group to dance with."
      }
    ],
    "note": "Review themes summarised from public reviews. The academy's own reviews go here."
  },
  "visit": {
    "title": "Find us on *VIP Road*",
    "hours": "Monday 3 PM to 8 PM, Tuesday to Saturday 3 PM to 9 PM, Sunday 9 AM to 2 PM",
    "open": 900,
    "close": 1260,
    "address": "Sachal Path, VIP Road, Guwahati",
    "note": "Sunday classes run in the morning, 9 AM to 2 PM.",
    "buttons": [
      "Call",
      "WhatsApp",
      "Directions"
    ]
  },
  "bar": [
    "Call",
    "Batches",
    "Free trial"
  ]
};

export default function Page() {
  return <LocalDemo config={config} />;
}
