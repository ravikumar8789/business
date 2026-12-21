import type { Metadata } from "next";
import LocalDemo from "@/components/local-demo/LocalDemo";
import type { DemoConfig } from "@/components/local-demo/types";

export const metadata: Metadata = { title: "Shree Anand Driving School · Coimbatore (demo)" };

const config: DemoConfig = {
  "slug": "shree-anand-driving-school-coimbatore",
  "name": "Shree Anand Driving School",
  "logo": "Shree Anand *Driving*",
  "area": "Saravanampatti, Coimbatore",
  "theme": {
    "bg": "#f7f8fa",
    "surface": "#ffffff",
    "ink": "#14213d",
    "muted": "#55607a",
    "line": "#e3e7ee",
    "accent": "#e63946",
    "accentInk": "#ffffff",
    "accent2": "#f4c430",
    "band": "#14213d",
    "bandInk": "#f7f8fa",
    "display": "'Archivo', system-ui, sans-serif",
    "body": "'Inter', system-ui, sans-serif",
    "radius": "10px",
    "fontsHref": "https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=Inter:wght@400;500;600&display=swap",
    "loud": true
  },
  "heroStyle": "split",
  "hero": {
    "kicker": "Driving school · Saravanampatti, Coimbatore",
    "title": "Pass your test. *Drive for life.*",
    "lead": "Patient, friendly instructors who take you from your first time behind the wheel to your licence test, and many pass on their first try. Classes from 5:30 in the morning.",
    "photo": {
      "id": "1630406144797-821be1f35d75",
      "alt": "Driving instructor with a clipboard beside a car"
    },
    "primary": "Find your course",
    "secondary": "Book a first lesson",
    "sticker": "Since 2012"
  },
  "facts": [
    {
      "big": "2012",
      "small": "teaching Coimbatore to drive"
    },
    {
      "big": "5:30 AM",
      "small": "first lessons of the day"
    },
    {
      "big": "7 days",
      "small": "a week, till 8:30 PM"
    },
    {
      "big": "1st try",
      "small": "passes our students talk about"
    }
  ],
  "strip": [
    "Beginners",
    "Licence test",
    "Hourly lessons",
    "Weekly batches",
    "Refresher classes",
    "Sankara College Junction"
  ],
  "about": {
    "kicker": "The school",
    "title": "Safe drivers, *not just licences*",
    "text": "Shree Anand Driving School has trained learners in Saravanampatti since 2012. Our aim is simple: make every student a safe, calm driver. This page lets learners pick a course, see a sample week and book a first lesson in a minute.",
    "points": [
      "Private one-to-one lessons",
      "Basic car control to busy roads",
      "Licence test training and help",
      "Morning and evening slots"
    ],
    "photo": {
      "id": "1775962218255-e6bacc966ebf",
      "alt": "Hands on a car steering wheel"
    }
  },
  "features": {
    "kicker": "How we teach",
    "title": "From *zero* to licence",
    "cards": [
      {
        "title": "Start from zero",
        "text": "Seat, mirrors, clutch and gears, one step at a time.",
        "photo": {
          "id": "1578041262130-633307b3bfd6",
          "alt": "Learner sitting at the wheel of a car"
        }
      },
      {
        "title": "Know the road",
        "text": "Signs, signals and rules explained in plain words, beside you.",
        "photo": {
          "id": "1773063449875-332dff62b6e3",
          "alt": "Instructor and learner in a car"
        }
      },
      {
        "title": "Real roads",
        "text": "Practice on real Coimbatore traffic before your test.",
        "photo": {
          "id": "1777620659283-58b88ac292de",
          "alt": "Car driving on a winding road"
        }
      }
    ]
  },
  "interactive": {
    "kind": "plans",
    "kicker": "Courses",
    "title": "Where are you *starting*?",
    "lead": "Pick your level to see a sample week and the course most learners take.",
    "goals": [
      {
        "key": "new",
        "label": "Never driven",
        "line": "Learn the car first, then the road, with an instructor beside you every time.",
        "week": [
          [
            "Mon",
            "Car controls and seating"
          ],
          [
            "Tue",
            "Clutch, gears and moving off"
          ],
          [
            "Wed",
            "Steering and turns in a quiet area"
          ],
          [
            "Thu",
            "Stopping, starting and reversing"
          ],
          [
            "Fri",
            "Light traffic roads"
          ],
          [
            "Sat",
            "Recap and questions"
          ]
        ],
        "suggest": "30-day course with licence help"
      },
      {
        "key": "test",
        "label": "Licence test",
        "line": "You can drive. Now get test-ready: the track, signals and rules.",
        "week": [
          [
            "Mon",
            "Test track practice"
          ],
          [
            "Tue",
            "Reverse and parking"
          ],
          [
            "Wed",
            "Signals and road rules"
          ],
          [
            "Thu",
            "Mock test"
          ],
          [
            "Fri",
            "Weak spots"
          ],
          [
            "Sat",
            "Final mock test"
          ]
        ],
        "suggest": "15-day course"
      },
      {
        "key": "refresh",
        "label": "Lost confidence",
        "line": "Have a licence but avoid driving? Short sessions to feel calm again.",
        "week": [
          [
            "Mon",
            "Quiet roads, at your pace"
          ],
          [
            "Wed",
            "City traffic with support"
          ],
          [
            "Fri",
            "Highway and parking"
          ]
        ],
        "suggest": "Refresher, 5 sessions"
      }
    ],
    "cta": "Book a first lesson",
    "plans": [
      {
        "name": "15-day course",
        "price": "₹4,500",
        "per": "/ course",
        "points": [
          "Daily practice",
          "Test track training",
          "Road rules"
        ]
      },
      {
        "name": "30-day course",
        "price": "₹7,000",
        "per": "/ course",
        "points": [
          "Everything in 15-day",
          "Help with licence papers",
          "Two mock tests"
        ],
        "best": true
      },
      {
        "name": "Refresher",
        "price": "₹2,000",
        "per": "/ 5 sessions",
        "points": [
          "For licence holders",
          "Your own pace",
          "Morning or evening"
        ]
      }
    ],
    "footnote": "Sample courses and fees for this demo. The school's real courses and fees go here."
  },
  "gallery": {
    "kicker": "On the road",
    "title": "Calm learners, *confident drivers*",
    "photos": [
      {
        "id": "1778862006417-0c6509389e45",
        "alt": "Hand on the steering wheel on a sunny road"
      },
      {
        "id": "1553782097-130fef5d3e27",
        "alt": "Two people in a car"
      },
      {
        "id": "1449965408869-eaa3f722e40d",
        "alt": "Driver's hands on the wheel"
      },
      {
        "id": "1562877961-efcec8439f9d",
        "alt": "Driver with a white watch at the wheel"
      },
      {
        "id": "1611448746128-7c39e03b71e4",
        "alt": "Person driving in daylight"
      }
    ]
  },
  "reviews": {
    "title": "Why learners *recommend us*",
    "themes": [
      {
        "title": "Friendly instructors",
        "text": "Patient teachers who give clear, useful feedback."
      },
      {
        "title": "First-try passes",
        "text": "Many students pass the test on the first attempt."
      },
      {
        "title": "Good for beginners",
        "text": "A supportive place for nervous new drivers."
      }
    ],
    "note": "Review themes summarised from public reviews. The school's own reviews go here."
  },
  "visit": {
    "title": "Find us at *Sankara College Junction*",
    "hours": "5:30 AM to 8:30 PM, every day",
    "open": 330,
    "close": 1230,
    "address": "Thudiyalur Road, near Sankara College Junction, Saravanampatti, Coimbatore",
    "note": "Bring your learner's licence (LLR) to your first lesson if you have one.",
    "buttons": [
      "Call",
      "WhatsApp",
      "Directions"
    ]
  },
  "bar": [
    "Call",
    "Courses",
    "Book lesson"
  ]
};

export default function Page() {
  return <LocalDemo config={config} />;
}
