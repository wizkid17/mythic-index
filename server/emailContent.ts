// Centralised email copy — add a new key to support future languages
export type Lang = "en" | "es";

export const emailContent: Record<Lang, {
  subject: string;
  heading: string;
  body: string;
  referralHeading: string;
  referralBody: string;
  referralBtn: string;
  featureMarket: string;
  featurePortfolio: string;
  featureMarketplace: string;
  disclaimer: string;
  copyright: string;
}> = {
  en: {
    subject: "You're on the Mythic Index waitlist!",
    heading: "You're on the list.",
    body: "Welcome to the future of Magic: The Gathering analytics. We're thrilled to have you with us. You'll be among the first to access professional-grade market data, portfolio tracking, and our specialized marketplace.",
    referralHeading: "Move up the waitlist",
    referralBody: "Share Mythic Index with fellow collectors to gain priority access.",
    referralBtn: "&#x3C; Share Referral Link",
    featureMarket: "MARKET DATA",
    featurePortfolio: "PORTFOLIO",
    featureMarketplace: "MARKETPLACE",
    disclaimer: "MYTHIC INDEX IS AN INDEPENDENT ANALYTICS PLATFORM. WE ARE NOT AFFILIATED WITH, ENDORSED BY, OR SPONSORED BY WIZARDS OF THE COAST LLC OR HASBRO, INC.",
    copyright: "© 2024 Mythic Index Analytics. All rights reserved.",
  },
  es: {
    subject: "¡Estás en la lista de espera de Mythic Index!",
    heading: "Estás en la lista.",
    body: "Bienvenido al futuro del análisis de Magic: The Gathering. Estamos encantados de tenerte con nosotros. Serás de los primeros en acceder a datos de mercado profesionales, seguimiento de cartera y nuestro marketplace especializado.",
    referralHeading: "Sube en la lista de espera",
    referralBody: "Comparte Mythic Index con otros coleccionistas para obtener acceso prioritario.",
    referralBtn: "&#x3C; Compartir Enlace de Referido",
    featureMarket: "DATOS DE MERCADO",
    featurePortfolio: "CARTERA",
    featureMarketplace: "MARKETPLACE",
    disclaimer: "MYTHIC INDEX ES UNA PLATAFORMA DE ANÁLISIS INDEPENDIENTE. NO ESTAMOS AFILIADOS, AVALADOS NI PATROCINADOS POR WIZARDS OF THE COAST LLC NI POR HASBRO, INC.",
    copyright: "© 2024 Mythic Index Analytics. Todos los derechos reservados.",
  },
};
