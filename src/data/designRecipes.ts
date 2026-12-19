export type DesignRecipe = {
  slug: string;
  domain: string;
  style: string;
  typography: string;
  palette: string;
  layout: string;
  signature: string;
};

export const designRecipes: DesignRecipe[] = [
  { slug: "glass-estate", domain: "Real estate", style: "Glassmorphism", typography: "Manrope + Cormorant Garamond", palette: "Midnight navy + sand + terracotta", layout: "Immersive property narrative", signature: "Frosted search glass" },
  { slug: "cyber-finance", domain: "Fintech", style: "Cyberpunk", typography: "Space Grotesk + JetBrains Mono", palette: "Near-black + neon lime + ultraviolet", layout: "Dense command dashboard", signature: "Live market radar" },
  { slug: "bento-focus", domain: "Productivity", style: "Bento Grid", typography: "Plus Jakarta Sans + DM Mono", palette: "Pastel cards + warm paper", layout: "Modular personal cockpit", signature: "Daily rhythm tiles" },
  { slug: "editorial-atelier", domain: "Architecture", style: "Editorial", typography: "Instrument Serif + Manrope", palette: "Stone + forest + clay", layout: "Asymmetric case-study scroll", signature: "Image-led project rhythm" },
  { slug: "music-pulse", domain: "Entertainment", style: "Color Pop", typography: "Festival display + mono utility", palette: "Acid lime + coral + ink", layout: "Poster-style event flow", signature: "Now-playing radio bar" },
  { slug: "clay-learn", domain: "Education", style: "Claymorphism", typography: "Nunito + DM Mono", palette: "Powder blue + apricot + pistachio", layout: "Progress-led learning space", signature: "Learning path diagram" },
  { slug: "brutal-fashion", domain: "Fashion", style: "Neo-Brutalism", typography: "Syne + Fraunces + IBM Plex Mono", palette: "Signal orange + black + acid green", layout: "Campaign-to-product storefront", signature: "Stamped collection poster" },
  { slug: "aurora-travel", domain: "Travel", style: "Aurora UI", typography: "Bodoni Moda + Plus Jakarta Sans", palette: "Mist blue + lilac + rose", layout: "Destination collage", signature: "Layered image orbit" },
  { slug: "skeuo-kitchen", domain: "Food", style: "Skeuomorphism", typography: "Lora + Courier Prime", palette: "Paper + wood + herb green", layout: "Recipe magazine", signature: "Physical recipe card" },
  { slug: "pet-pals", domain: "Pet services", style: "Playful care UI", typography: "Nunito + DM Mono", palette: "Charcoal + coral + mint", layout: "Booking-first service flow", signature: "Pet service selector" },
  { slug: "ai-workspace", domain: "AI / Chatbot", style: "Dark intelligence", typography: "Space Grotesk + Space Mono", palette: "Graphite + electric lime + lavender", layout: "Conversation workspace", signature: "Context source rail" },
  { slug: "health-care", domain: "Healthcare", style: "Human-centered calm", typography: "DM Sans + Playfair Display", palette: "Care green + coral + white", layout: "Patient care dashboard", signature: "Care-team action panel" },
];
