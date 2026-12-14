// URL pública del sitio para SEO (sitemap, robots, canonical, Open Graph), datos estructurados y llms.txt.
// Fija a propósito: una variable de entorno con otro dominio hacía que Google viera como oficial un dominio sin el sitio.
export const SITE_URL = "https://www.vatechcolombia.com.co";

export const absoluteUrl = (path = "/") => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`);
