/* ==========================================================
   EDIT ONLY THIS FILE to change your website.
   - On GitHub: open this file, click the pencil icon, edit, then "Commit changes".
     The site updates in about a minute. Works from your phone too.
   - Add a project: copy one { ... } block inside `projects`, paste it, change the text.
   - Remove something: delete its whole { ... } block (keep the commas tidy).
   - category must be one of: "Hardware", "ML", "Software" (or invent your own; the
     filter buttons are built automatically).
   - status is shown as a badge: "Completed", "In progress", etc.
   ========================================================== */
const SITE = {
  name: "Pranav Balaji T",
  intro: "Electrical and Electronics Engineering student at Amrita Vishwa Vidyapeetham, Coimbatore. I build embedded systems, power electronics and computer vision projects, from schematic to working hardware.",
  email: "prnvblji1612@gmail.com",
  links: [
    { label: "Download resume", url: "Pranav_Balaji_Internship_Resume.docx", primary: true },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/pranav-balaji-t" },
    { label: "GitHub", url: "#" } /* TODO: put your GitHub profile URL here */
  ],

  updates: [
    { date: "Dec 2026", text: "Building hardware for the Vishwakarma Awards 2026-27 after clearing the proposal and design stages." },
    { date: "Nov 2026", text: "Finished the alcohol detector PCB, then assembled, soldered and pitched it." }
  ],

  projects: [
    {
      title: "ResoCharge: resonant wireless EV charging pad",
      meta: "Vishwakarma Awards 2026-27 · Aug 2026 to Nov 2026",
      category: "Hardware", status: "In progress", featured: true,
      summary: "A wireless power transfer system designed to keep charging when the car is parked off-center. It searches for the best operating frequency in two stages: power first, then efficiency.",
      specs: [["Topology", "Series-series"], ["Frequency", "80 to 90 kHz"], ["Power target", "3.3 kW"], ["Prototype", "ESP32 + EPC23111 GaN"]],
      details: [
        "Designed for misalignment tolerance, so the pad keeps working off-center.",
        "Two-stage automatic frequency search: power first, then efficiency.",
        "Produced the EasyEDA schematic, OpenSCAD housing, BOM and project repository."
      ],
      tags: ["Power electronics", "EasyEDA", "OpenSCAD", "ESP32"]
    },
    {
      title: "Seatbelt detection for Indian traffic cameras",
      meta: "Research thesis · Oct 2025 to Aug 2026",
      category: "ML", status: "In progress", featured: true,
      summary: "A YOLOv11 system that checks seatbelt use from traffic-signal camera footage.",
      specs: [["Training images", "8,000+"], ["mAP50 overall", "about 86%"], ["Windshield", "0.974"], ["Seatbelt", "0.713"]],
      details: [
        "Handled dataset collection, grouping, augmentation and annotation.",
        "Adding red-light frame sampling and dual-occupant (driver + passenger) detection.",
        "Reviewed five papers to find research gaps; building a bias-audit pipeline."
      ],
      tags: ["YOLOv11", "PyTorch", "Computer vision"]
    },
    {
      title: "AcuSense: motor vibration and temperature monitoring node",
      meta: "Vishwakarma Awards · Aug 2026 to Dec 2026",
      category: "Hardware", status: "In progress",
      summary: "A condition-monitoring prototype that watches a motor and cuts power through a solid-state relay when readings go wrong.",
      details: ["Sensors: MPU6050 for vibration, DS18B20 / PT100 probes for temperature.", "Prepared the pitch deck and a costed bill of materials; sourced the components."],
      tags: ["ESP32", "MPU6050", "SSR"]
    },
    {
      title: "SolarShare: peer-to-peer solar energy trading",
      meta: "SIH 2025 · Aug 2025 to Nov 2025",
      category: "Software", status: "Completed",
      summary: "A full-stack platform where solar owners sell or lease spare energy through smart contracts.",
      details: ["Next.js front end, FastAPI back end, PostgreSQL database, Solidity contracts.", "Includes AI forecasting for demand, solar output and price, plus an MQTT smart-meter module."],
      tags: ["Next.js", "FastAPI", "PostgreSQL", "Solidity"]
    },
    {
      title: "Alcohol detector using basic analog devices",
      meta: "Oct 2026 to Nov 2026",
      category: "Hardware", status: "Completed",
      summary: "A custom PCB with an NE555 timer, LM358 op-amp and MQ3 sensor.",
      details: ["Designed and fabricated the PCB in EasyEDA.", "Assembled, soldered and pitched the project."],
      tags: ["NE555", "LM358", "PCB design"]
    },
    {
      title: "Scorecard counter and comparator",
      meta: "Sep 2026 to Oct 2026",
      category: "Hardware", status: "Completed",
      summary: "A digital circuit simulated in Proteus 8 Pro, then tested on a breadboard.",
      details: ["Built from a 74LS47 decoder, 74192 up/down counter, 74LS85 comparator and a 7-segment display.", "Pitched the project."],
      tags: ["74LS47", "74192", "74LS85", "Proteus"]
    }
  ],

  skills: [
    { group: "Software and design", items: ["Python", "C/C++", "Solidity (basic)", "SQL", "Circuit design and simulation", "PCB design"] },
    { group: "ML and vision", items: ["PyTorch", "YOLO (v11)", "Model training and evaluation"] },
    { group: "Hardware", items: ["ESP32", "Analog and digital devices", "Sensor interfacing", "SSR switching"] },
    { group: "Tools", items: ["MATLAB", "Simulink", "LTspice", "EasyEDA", "Proteus 8 Pro", "AutoCAD", "Git/GitHub", "Microsoft Visual Studio"] }
  ],

  timeline: [
    { title: "Vishwakarma Awards 2026-27", text: "National Hardware Challenge by the Maker Bhavan Foundation. Cleared the proposal stage and the design stage; now building hardware." },
    { title: "Smart India Hackathon 2025", text: "Shortlisted in the top 50 of 400+ teams at the internal college round." },
    { title: "B.Tech, Electrical and Electronics Engineering", text: "Amrita Vishwa Vidyapeetham, Coimbatore, 2025 to 2029." },
    { title: "BS in Data Science (Online)", text: "IIT Madras, 2025 to 2029. Foundation level done, Diploma in Programming in progress." }
  ]
};
