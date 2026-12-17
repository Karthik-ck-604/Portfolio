export interface JournalPublication {
  title: string;
  journal: string;
  year: string;
  authors: string;
  summary: string;
  domain: string;
  badge: string;
}

export const publications: JournalPublication[] = [
  {
    title: "Design Thinking Based Accident Prevention System Using Eye Blink Sensor",
    journal: "Industrial Engineering Journal",
    year: "2023",
    authors: "Karthikeyan C",
    summary: "Embedded eye-blink sensor module that detects driver micro-sleep and triggers safety alerts.",
    domain: "IoT & Embedded Security Automation",
    badge: "Primary Publication",
  },
  {
    title: "Locating Smartphones Using Seeker Tool",
    journal: "YMER Journal",
    year: "2024",
    authors: "Karthikeyan C",
    summary: "Geolocation study analyzing Web API coordinate handshakes for secure device recovery.",
    domain: "Networking, Web APIs & Cryptography",
    badge: "Secondary Publication",
  },
];
