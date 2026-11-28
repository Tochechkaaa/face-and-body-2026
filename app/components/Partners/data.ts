export const PARTNER_TIERS = [
  { id: "general", title: "Генеральні" },
  { id: "exclusive", title: "Ексклюзивні" },
  { id: "platinum", title: "Платинум" },
  { id: "gold", title: "Голд" },
  { id: "expo", title: "Експо" },
  { id: "special", title: "Спеціальні партнери" },
] as const;

type Partner = {
  id: string;
  name: string;
  tier: (typeof PARTNER_TIERS)[number]["id"];
  logo: string;
  width: number;
  height: number;
  monochrome?: boolean;
};

// Source: FB партнери 2026 Влада, Аркуш1 (all partners, in spreadsheet order); checked 2026-11-05.
export const PARTNERS: Partner[] = [
  { id: "feijia", name: "Feijia", tier: "general", logo: "/images/partners/feijia.webp", width: 640, height: 291 },
  { id: "lascos", name: "Lascos", tier: "general", logo: "/images/partners/lascos.webp", width: 640, height: 177 },
  { id: "academy-of-advanced-aesthetics", name: "Academy of Advanced Aesthetics", tier: "exclusive", logo: "/images/partners/academy-of-advanced-aesthetics.webp", width: 640, height: 216 },
  { id: "totis", name: "Totis", tier: "exclusive", logo: "/images/partners/totis.webp", width: 640, height: 241 },
  { id: "alfa-spa", name: "Alfa Spa", tier: "exclusive", logo: "/images/partners/alfa-spa.webp", width: 518, height: 249 },
  { id: "innova-esthetics", name: "Innova Esthetics", tier: "exclusive", logo: "/images/partners/innova-esthetics.webp", width: 640, height: 136 },
  { id: "hyalual", name: "Hyalual", tier: "exclusive", logo: "/images/partners/hyalual.webp", width: 640, height: 175 },
  { id: "estet-global", name: "Estet Global", tier: "exclusive", logo: "/images/partners/estet-global.webp", width: 640, height: 143 },
  { id: "digital-beauty", name: "Digital Beauty", tier: "platinum", logo: "/images/partners/digital-beauty.webp", width: 640, height: 383 },
  { id: "ids-lasers", name: "IDS Lasers", tier: "platinum", logo: "/images/partners/ids-lasers.webp", width: 516, height: 440 },
  { id: "neauvia", name: "Neauvia", tier: "platinum", logo: "/images/partners/neauvia.webp", width: 640, height: 100 },
  { id: "summands", name: "Summands", tier: "platinum", logo: "/images/partners/summands.webp", width: 608, height: 440 },
  { id: "kitan-group", name: "Kitan Group", tier: "platinum", logo: "/images/partners/kitan-group.webp", width: 640, height: 255 },
  { id: "yotsuba", name: "Yotsuba", tier: "platinum", logo: "/images/partners/yotsuba.webp", width: 640, height: 194 },
  { id: "ibsa-cosmetic-group", name: "IBSA Cosmetic Group", tier: "platinum", logo: "/images/partners/ibsa-cosmetic-group.webp", width: 640, height: 232 },
  { id: "medgarant", name: "Медгарант — офіційний дистриб’ютор Lumenis", tier: "platinum", logo: "/images/partners/medgarant.webp", width: 640, height: 314 },
  { id: "priority-beauty-group", name: "Priority Beauty Group", tier: "platinum", logo: "/images/partners/priority-beauty-group.webp", width: 640, height: 104 },
  { id: "duso", name: "DUSO", tier: "platinum", logo: "/images/partners/duso.webp", width: 610, height: 440 },
  { id: "jouvence-eternelle", name: "Jouvence Éternelle", tier: "platinum", logo: "/images/partners/jouvence-eternelle.webp", width: 639, height: 440 },
  { id: "fotofinder", name: "FotoFinder", tier: "gold", logo: "/images/partners/fotofinder.webp", width: 640, height: 159 },
  { id: "attiva", name: "Attiva", tier: "gold", logo: "/images/partners/attiva.webp", width: 640, height: 259 },
  { id: "wonder", name: "Wonder Ukraine", tier: "gold", logo: "/images/partners/wonder.webp", width: 640, height: 206, monochrome: true },
  { id: "up-cosmetology", name: "UP Cosmetology", tier: "gold", logo: "/images/partners/up-cosmetology.webp", width: 568, height: 440, monochrome: true },
  { id: "bba", name: "Beauty Business Aesthetics", tier: "gold", logo: "/images/partners/bba.webp", width: 640, height: 234 },
  { id: "wemed", name: "WeMed", tier: "gold", logo: "/images/partners/wemed.webp", width: 640, height: 153 },
  { id: "nya", name: "NYA", tier: "gold", logo: "/images/partners/nya.webp", width: 640, height: 169 },
  { id: "medhome", name: "MedHome", tier: "gold", logo: "/images/partners/medhome.webp", width: 640, height: 94 },
  { id: "vistetix", name: "Vistetix", tier: "gold", logo: "/images/partners/vistetix.webp", width: 640, height: 160 },
  { id: "estetic-group", name: "Estetic Group", tier: "gold", logo: "/images/partners/estetic-group.webp", width: 186, height: 160 },
  { id: "vicosmetics", name: "ViCosmetics", tier: "gold", logo: "/images/partners/vicosmetics.webp", width: 640, height: 84 },
  { id: "allergan", name: "Allergan Aesthetics", tier: "gold", logo: "/images/partners/allergan.webp", width: 640, height: 93 },
  { id: "ubc", name: "UBC", tier: "gold", logo: "/images/partners/ubc.webp", width: 640, height: 328 },
  { id: "radkevych", name: "Doctor Radkevych", tier: "expo", logo: "/images/partners/radkevych.webp", width: 440, height: 440 },
  { id: "skinari", name: "Skinari", tier: "expo", logo: "/images/partners/skinari.webp", width: 640, height: 155 },
  { id: "kochut", name: "Kochut", tier: "expo", logo: "/images/partners/kochut.webp", width: 640, height: 211 },
  { id: "hysqia", name: "Hysqia", tier: "expo", logo: "/images/partners/hysqia.webp", width: 613, height: 108 },
  { id: "professional-care", name: "Professional Care", tier: "expo", logo: "/images/partners/professional-care.webp", width: 640, height: 141 },
  { id: "btl", name: "BTL", tier: "expo", logo: "/images/partners/btl.webp", width: 640, height: 299 },
  { id: "resens", name: "ReSens", tier: "special", logo: "/images/partners/resens.webp", width: 356, height: 440 },
  { id: "beauty-science", name: "Beauty Science", tier: "special", logo: "/images/partners/beauty-science.webp", width: 589, height: 343 },
  { id: "skinon", name: "SkinOn", tier: "special", logo: "/images/partners/skinon.webp", width: 640, height: 276 },
  { id: "paninova", name: "PaniNova", tier: "special", logo: "/images/partners/paninova.webp", width: 291, height: 440 },
  { id: "ecoprof-cosmetics", name: "EcoProf Cosmetics", tier: "special", logo: "/images/partners/ecoprof-cosmetics.webp", width: 368, height: 440 },
  { id: "dr-nk", name: "Dr.NK", tier: "special", logo: "/images/partners/dr-nk.webp", width: 640, height: 56 },
  { id: "avepharm", name: "Avepharm", tier: "special", logo: "/images/partners/avepharm.webp", width: 415, height: 201 },
  { id: "regenera", name: "Regenera", tier: "special", logo: "/images/partners/regenera.webp", width: 640, height: 181 },
  { id: "vina-svitu", name: "Вина світу", tier: "special", logo: "/images/partners/vina-svitu.webp", width: 640, height: 144 },
  { id: "ptashky-peremohy", name: "Пташки перемоги", tier: "special", logo: "/images/partners/ptashky-peremohy.webp", width: 640, height: 171 },
];

export const PARTNER_GROUPS = PARTNER_TIERS.map((tier) => ({
  ...tier,
  partners: PARTNERS.filter((partner) => partner.tier === tier.id),
})).filter((group) => group.partners.length > 0);
