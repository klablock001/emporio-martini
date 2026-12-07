export const brand = {
  name: "Empório Martini",
  tagline: "Pequenos detalhes, grandes experiências",
  description: "Uma seleção especial de sabores para presentear, compartilhar e aproveitar os bons momentos.",

  colors: {
    olive: "#34483A",
    cream: "#F2EBDD",
    bordeaux: "#693B38",
    caramel: "#A8784F",
    coffee: "#292821",

    // Semantic aliases
    primary: "#34483A",
    secondary: "#693B38",
    accent: "#A8784F",
    background: "#F2EBDD",
    surface: "#FFFFFF",
    text: "#292821",
    textMuted: "#6B6B6B",
    border: "#D4C9B8",
  },

  typography: {
    heading: '"Playfair Display", "Georgia", serif',
    body: '"Inter", "system-ui", sans-serif',
    accent: '"Cormorant Garamond", "Georgia", serif',
  },

  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    "2xl": "3rem",
    "3xl": "4rem",
  },

  borderRadius: {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    none: "0",
  },

  shadows: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  },

  transitions: {
    fast: "150ms ease",
    normal: "250ms ease",
    slow: "350ms ease",
  },

  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },

  whatsapp: "5511999999999",
  instagram: "https://instagram.com/empório-martini",
  email: "contato@emporiomartini.com.br",
  address: "Rua das Flores, 123 - Vila Madalena, São Paulo - SP",
  businessHours: "Seg a Sex: 9h às 18h | Sáb: 9h às 14h",
  deliveryRegions: ["São Paulo", "Grande São Paulo"],
  deliveryInfo: "Entrega em até 2 dias úteis para São Paulo capital. Consulte prazos para outras regiões.",
};

export type BrandConfig = typeof brand;

export function getBrand() {
  return brand;
}