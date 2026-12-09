export interface ServiceContentItem {
  line1: string;
  line2: string;
  body: string;
  image: string;
  imageAlt: string;
  artworkTitle: string;
  artworkYear: string;
  artworkCredit: string;
  licenseLabel: string;
  sourceUrl: string;
  licenseUrl?: string;
}

export const SERVICES_CONTENT: Record<"web" | "android" | "hosting" | "pentest" | "iot" | "ml", ServiceContentItem> = {
  web: {
    line1: "Web",
    line2: "Development",
    body: "Custom company websites, web applications, and e-commerce systems built from scratch for speed and long-term maintainability.",
    image: "/images/classical/school-of-athens.jpg",
    imageAlt: "The School of Athens fresco by Raphael depicting ancient Greek philosophers beneath classical vaulted arches",
    artworkTitle: "The School of Athens",
    artworkYear: "Raphael, 1509–1511",
    artworkCredit: "Wikimedia Commons",
    licenseLabel: "Public Domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg",
  },
  android: {
    line1: "Android",
    line2: "App",
    body: "Native Kotlin mobile applications designed for everyday reliability, offline resilience, and smooth performance from build to Play Store launch.",
    image: "/images/classical/nike-of-samothrace.jpg",
    imageAlt: "Winged Victory of Samothrace Hellenistic marble sculpture at the Louvre",
    artworkTitle: "Nike of Samothrace",
    artworkYear: "c. 190 BC",
    artworkCredit: "Photo by Marie-Lan Nguyen",
    licenseLabel: "Public Domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nike_of_Samothrake_Louvre_Ma2369.jpg",
  },
  hosting: {
    line1: "MANAGED",
    line2: "HOSTING",
    body: "Dedicated cloud and bare-metal servers monitored around the clock, with automated backups, SSL, deployments, and uptime handled for you.",
    image: "/images/classical/parthenon-athens.jpg",
    imageAlt: "The Parthenon temple colonnade standing atop the Acropolis of Athens",
    artworkTitle: "The Parthenon, Athens",
    artworkYear: "447–432 BC",
    artworkCredit: "Photo by Steve Swayne",
    licenseLabel: "CC BY 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Parthenon_in_Athens.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  pentest: {
    line1: "Penetration",
    line2: "Testing",
    body: "Real-world security audits across your web apps, APIs, and servers to find and fix vulnerabilities before anyone else exploits them.",
    image: "/images/classical/athena-velletri.jpg",
    imageAlt: "Marble statue of Athena (Pallas of Velletri) beneath a coffered classical dome at the Louvre",
    artworkTitle: "Athena (Pallas of Velletri)",
    artworkYear: "Louvre",
    artworkCredit: "Photo by Frank Kovalchek",
    licenseLabel: "CC BY 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Pallas_Athena_Velletri_Louvre.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  iot: {
    line1: "Internet of",
    line2: "Things",
    body: "Embedded firmware, industrial sensors, and live cloud dashboards that connect physical hardware directly to your operations.",
    image: "/images/classical/antikythera-mechanism.jpg",
    imageAlt: "Ancient Greek bronze gear fragment of the Antikythera mechanism at the National Archaeological Museum of Athens",
    artworkTitle: "Antikythera Mechanism",
    artworkYear: "c. 150–100 BC",
    artworkCredit: "Photo by Marsyas",
    licenseLabel: "CC BY 2.5",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:NAMA_Machine_d%27Anticyth%C3%A8re_1.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
  },
  ml: {
    line1: "Machine",
    line2: "Learning",
    body: "Custom predictive models, computer vision, and practical AI pipelines trained on your data and deployed cleanly into production.",
    image: "/images/classical/aristotle-altemps.jpg",
    imageAlt: "Roman marble bust of Aristotle after Lysippos housed at Palazzo Altemps in Rome",
    artworkTitle: "Bust of Aristotle",
    artworkYear: "After Lysippos, c. 330 BC",
    artworkCredit: "Photo by Marie-Lan Nguyen",
    licenseLabel: "Public Domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Aristotle_Altemps_Inv8575.jpg",
  },
};
