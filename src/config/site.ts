export const ESCAPE_SITE_NAME = "Bond Escape";
export const CHAUFFEUR_SITE_NAME = "Bond Chauffeur";

export const CHAUFFEUR_SITE_URL =
  process.env.NEXT_PUBLIC_CHAUFFEUR_URL ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://bondchauffeur.co.nz");

export function getChauffeurServicesUrl() {
  return `${CHAUFFEUR_SITE_URL.replace(/\/$/, "")}/services`;
}
