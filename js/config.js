let respecConfig = {
  useLogo: true,
  useLabel: true,

  title: "API Batching module",
  specStatus: "def",                // Vastgestelde versie
  specType: "st",                   // Standaard
  pubDomain: "api",
  license: "cc-by",                 // Attribution, met bronvermelding

  //-- Regel: shortName mag geen hoofdletters bevatten.
  shortName: "api-strategie-mod-batching",
  edDraftURI: "https://geonovum.github.io/kp-apis-ADR-batching/",

  //-- Zet deze datum gelijk aan de dag waarop de release wordt gemaakt.
  publishDate: "2026-12-17",
  publishVersion: [],

  //-- De consultatieversie is gepubliceerd vanuit Geonovum/KP-APIs, met hoofdletters
  //-- in de shortName. ReSpec zet afgeleide URL's om naar kleine letters; daarom staat
  //-- de URL hier voluit.
  previousPublishDate: "2026-03-11",
  previousMaturity: "cv",
  prevVersion: "https://docs.geostandaarden.nl/api/cv-st-API-Strategie-mod-batching-20260311/",

  nl_organisationName: "Kennisplatform API's",

  //-- Besluit stuurgroep Kennisplatform API's, 4 september 2026:
  //-- vastgesteld (stabiel, niet normatief).
  sotdText: {
    en: {
      sotd: "Status of this document",
      def: `This is the definitive version of this document, adopted by the steering group of the Kennisplatform API's on 4 September 2026. The steering group considers this module to be stable. The module does not (yet) have a normative status.`,
    },
  },

  //-- Zelfde aanduidingen als in de eerdere publicaties van het Kennisplatform API's.
  localizationStrings: {
    en: {
      def: "Definitive version",
      cv: "Candidate version",
      st: "Standard",
    },
  },

  editors:
    [
      {
        name: "Joost Farla",
        company: "Geonovum",
        companyURL: "https://www.geonovum.nl",
      },
    ],

  authors:
    [
      {
        name: "Joost Farla",
        company: "Geonovum",
        companyURL: "https://www.geonovum.nl",
      },
      {
        name: "Frank Terpstra",
        company: "Geonovum",
        companyURL: "https://www.geonovum.nl",
      },
      {
        name: "Martin van der Plas",
        company: "Logius",
        companyURL: "https://www.logius.nl",
      },
      {
        name: "Peter Haasnoot",
        company: "Logius",
        companyURL: "https://www.logius.nl",
      },
      {
        name: "Pano Maria",
        company: "Skemu",
        companyURL: "https://skemu.com",
      },
    ],

  github: "https://github.com/Geonovum/kp-apis-ADR-batching",

  localBiblio: {
    "OData JSON Format": {
      href: "https://docs.oasis-open.org/odata/odata-json-format/v4.01/odata-json-format-v4.01.html",
      title: "OData JSON Format Version 4.01",
      authors: ["OASIS"],
      date: "11 May 2020",
    },
  },
};
