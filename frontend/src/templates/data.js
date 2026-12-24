export const industries = [
  "Hospital",
  "Restaurant",
  "IT & Software",
  "Real Estate",
];
export const code = (d) => "hrie"[industries.indexOf(d.industry)];
export const label = {
  h: [
    "Departments",
    "Community programmes",
    "Founder",
    "Community clinics",
    "Patients served",
  ],
  r: ["Menu items", "Events & catering", "Chef", "Events", "Guests"],
  i: ["Services", "Case studies", "Founder", "Projects delivered", "Clients"],
  e: ["Properties", "Recent handovers", "Founder", "Homes sold", "Clients"],
};
const entry = (title, description, other = {}) => ({
  title,
  description,
  ...other,
});
const base = (
  i,
  company,
  tagline,
  about,
  founder,
  bio,
  clients,
  completed,
  services,
  projects,
  quote,
  author,
) => ({
  demo: true,
  company,
  industry: industries[i],
  tagline,
  about,
  founder,
  bio,
  clients,
  completed,
  services,
  projects,
  reviews: [entry(author, quote)],
  phone: "+910000000000",
  email: [
    "hello@apex.example.com",
    "table@saffron.example.com",
    "hello@vectorlabs.example.com",
    "hello@forma.example.com",
  ][i],
  address: (i < 2 ? "Jubilee Hills" : "Madhapur") + ", Hyderabad",
  gallery: [],
  social: [],
  faq: [],
  doctors: [],
});
export const hospital = {
  ...base(
    0,
    "Apex Hospital",
    "Family care in Jubilee Hills",
    "Outpatient consultations for adults and children.",
    "Dr Mira Rao",
    "Dr Rao opened Apex to bring family care to Jubilee Hills.",
    3200,
    46,
    [
      "General Medicine",
      "Cardiology",
      "Paediatrics",
      "Orthopaedics",
      "Neurology",
      "ENT",
    ].map((v, i) =>
      entry(
        v,
        [
          "Adult outpatient consultations",
          "Heart care and follow-up visits",
          "Care for children and adolescents",
          "Bone and joint consultations",
          "Brain and nerve care",
          "Ear, nose and throat consultations",
        ][i],
      ),
    ),
    [entry("Weekend screening camps", "Community health checks in Hyderabad.")],
    "The team explained every step.",
    "Asha",
  ),
  hours: "Mon–Sat, 9 am–5 pm",
  doctors: [
    entry("Dr Mira Rao", "Founder & Physician", {
      category: "General Medicine",
      schedule: "Mon, Wed, Fri, Sat",
    }),
    entry("Dr Ravi Sen", "Cardiologist", {
      category: "Cardiology",
      schedule: "Tue, Thu, Sat",
    }),
    entry("Dr Sara Ali", "Paediatrician", {
      category: "Paediatrics",
      schedule: "Mon, Tue, Thu, Fri",
    }),
  ],
  faq: [
    entry(
      "What should I bring?",
      "Bring your appointment details and any previous records.",
    ),
    entry(
      "Where is registration?",
      "At the reception beside the main entrance.",
    ),
    entry(
      "How do I collect reports?",
      "Visit the reports desk with your receipt.",
    ),
    entry(
      "Insurance",
      "Call reception to check cashless and reimbursement options.",
    ),
  ],
};
const dish = (name, desc, price, category, diet, spice) =>
  entry(name, desc, { price, category, diet, spice });
export const restaurant = {
  ...base(
    1,
    "Saffron Table",
    "Gather around.",
    "Hyderabadi favourites in Jubilee Hills.",
    "Chef Anika Rao",
    "Hyderabadi recipes from our family kitchen.",
    4820,
    68,
    [
      dish(
        "Chicken Dum Biryani",
        "Aromatic basmati rice layered with slow-cooked chicken and fragrant spices.",
        420,
        "Mains",
        "Non-veg",
        "Spicy",
      ),
      dish(
        "Paneer Tikka",
        "Grilled paneer cubes in a spiced yoghurt marinade with mint chutney.",
        310,
        "Starters",
        "Veg",
        "Medium spicy",
      ),
      dish(
        "Double Ka Meetha",
        "Hyderabadi bread pudding with milk, ghee and almonds.",
        180,
        "Desserts",
        "Veg",
        "Not spicy",
      ),
    ],
    [
      entry(
        "Tables for 8–20",
        "Perfect for birthdays, family get-togethers and small celebrations.",
      ),
    ],
    "Our favourite Sunday lunch.",
    "Mira",
  ),
  hours: "Daily 11 AM – 11 PM",
  amenities: "Dine-in, Takeaway, Outdoor seating, Parking",
  faq: [
    entry(
      "Do I need a reservation?",
      "Walk-ins are welcome. Call ahead for groups of eight or more.",
    ),
    entry("Where can I park?", "Guest parking is beside the main entrance."),
    entry("Can I order takeaway?", "Call us during opening hours to order."),
  ],
};
export const tech = {
  ...base(
    2,
    "Vector Labs",
    "Custom software for growing teams.",
    "We build web apps, APIs and cloud platforms in Hyderabad.",
    "Maya Rao",
    "I lead a hands-on engineering team that solves real business problems.",
    21,
    48,
    [
      entry("Web apps", "Turn your idea into a reliable, scalable product.", {
        tech: "React, Next.js, TypeScript",
      }),
      entry(
        "APIs & integrations",
        "Connect your systems and automate key workflows.",
        { tech: "FastAPI, Python, PostgreSQL" },
      ),
      entry("Cloud deployment", "Deploy and scale your applications on AWS.", {
        tech: "AWS, Docker, Terraform",
      }),
    ],
    [
      entry(
        "Routewise",
        "A logistics platform that plans routes, tracks deliveries and monitors dispatch times.",
        { category: "Logistics", result: "32% faster dispatch" },
      ),
      entry(
        "Stockroom",
        "Inventory tracking across retail outlets with a shared dashboard.",
        { category: "Retail", result: "One view across 12 stores" },
      ),
    ],
    "Dispatch now takes minutes.",
    "Arun, Routewise",
  ),
  stack: "React, Python, PostgreSQL, AWS",
  faq: [
    entry(
      "How do we start?",
      "Choose a service and tell us about your project.",
    ),
    entry(
      "Who owns the code?",
      "We agree on ownership in the project contract.",
    ),
    entry(
      "Do you offer support?",
      "Maintenance plans are available after launch.",
    ),
  ],
};
const property = (title, locality, bhk, area, price, status, description) =>
  entry(title, description, {
    locality,
    bhk,
    area,
    price,
    status,
    features: "Parking, Lift, Playground",
  });
export const estate = {
  ...base(
    3,
    "Forma Homes",
    "Find a home in Hyderabad.",
    "Local agents for apartment and villa buyers.",
    "Nisha Rao",
    "I help buyers shortlist homes and arrange visits.",
    120,
    86,
    [
      property(
        "Lakeview",
        "Miyapur",
        2,
        1180,
        7800000,
        "Ready",
        "A quiet residential community with gardens.",
      ),
      property(
        "Cedar Park",
        "Tellapur",
        3,
        1620,
        11500000,
        "Under construction",
        "Apartments close to everyday amenities.",
      ),
      property(
        "Grove Villa",
        "Kompally",
        4,
        2400,
        18500000,
        "Ready",
        "A detached family home with a private garden.",
      ),
    ],
    [
      entry("Lakeview", "A family moved into their new 2 BHK in Miyapur."),
      entry("Cedar Park", "A couple received the keys to their Tellapur home."),
    ],
    "We found a home close to work.",
    "Aditi",
  ),
  faq: [
    entry(
      "How do I schedule a site visit?",
      "Select a home and request your preferred day. We will confirm by phone.",
    ),
    entry(
      "Is there any cost to visit a property?",
      "Our guided site visits are free.",
    ),
    entry(
      "How can I compare homes?",
      "Use the shortlist hearts to save homes and select Saved.",
    ),
    entry(
      "Do you help with paperwork?",
      "We coordinate purchase documents with the seller.",
    ),
  ],
};
export const samples = [estate, hospital, restaurant, tech];
export const defaultTitles = {
  h: [
    "Family care in Jubilee Hills",
    "Specialist care, close to home.",
    "Find the right care.",
    "Find a doctor",
  ],
  r: [
    "Gather around.",
    "A seat at our table.",
    "Lunch in Jubilee Hills",
    "Bring everyone to the table.",
  ],
  i: [
    "Custom software for growing teams.",
    "An engineering team you can work with.",
    "From code to customer.",
    "What are you building?",
  ],
  e: [
    "Find a home in Hyderabad.",
    "Where would you like to live?",
    "Homes for sale in Hyderabad",
    "Find your next home.",
  ],
};
