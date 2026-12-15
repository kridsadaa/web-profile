import { DATA } from "@/data/resume";

const personId = `${DATA.url}/#person`;

export const PERSON_REF = { "@type": "Person", "@id": personId, name: DATA.name, url: DATA.url };

// Structured data for the home page: who this site is about.
export const PROFILE_SCHEMA = {
  "@graph": [
    { "@type": "WebSite", "@id": `${DATA.url}/#website`, url: DATA.url, name: DATA.name, inLanguage: "en" },
    {
      "@type": "ProfilePage",
      url: DATA.url,
      isPartOf: { "@id": `${DATA.url}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": personId,
        name: DATA.name,
        url: DATA.url,
        image: `${DATA.url}/kridsada.jpg`,
        description: DATA.description,
        jobTitle: DATA.work[0].title,
        worksFor: { "@type": "Organization", name: "SNC Former Public Company Limited" },
        alumniOf: DATA.education.map(({ school }) => ({ "@type": "EducationalOrganization", name: school })),
        address: { "@type": "PostalAddress", addressLocality: "Rayong", addressCountry: "TH" },
        knowsAbout: DATA.skills.map(({ name }) => name),
        sameAs: [DATA.contact.social.LinkedIn.url, DATA.contact.social.GitHub.url],
      },
    },
  ],
};
