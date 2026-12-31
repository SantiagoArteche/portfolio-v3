import { translate, type Language } from "./languages";

const origin = "https://portfolioarteche.vercel.app";
export const portrait = origin + "/profileimg.jpg";

export function pageMetadata(path: string, language: Language) {
  const gallery = path === "/projects" || path === "/projects/";
  const title = gallery
    ? translate(language, "seo_projectsTitle")
    : translate(language, "seo_homeTitle");
  const description = translate(
    language,
    gallery ? "seo_projectsDescription" : "seo_homeDescription",
  );
  const url = origin + (gallery ? "/projects" : "/");
  const person = {
    "@type": "Person",
    "@id": origin + "/#santiago",
    name: "Santiago Arteche",
    jobTitle: translate(language, "home_role"),
    url: origin + "/",
    image: portrait,
    sameAs: [
      "https://github.com/SantiagoArteche",
      "https://www.linkedin.com/in/santiago-arteche/",
    ],
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": gallery ? "CollectionPage" : "ProfilePage",
    name: title,
    description,
    url,
    inLanguage: language.toLowerCase(),
    ...(gallery ? { author: person } : { mainEntity: person }),
  };
  return {
    title,
    url,
    schema,
    meta: {
      description,
      "twitter:title": title,
      "twitter:description": description,
    },
    openGraph: {
      "og:title": title,
      "og:description": description,
      "og:url": url,
      "og:type": gallery ? "website" : "profile",
      "og:locale": language === "ES" ? "es_AR" : "en_GB",
    },
  };
}
