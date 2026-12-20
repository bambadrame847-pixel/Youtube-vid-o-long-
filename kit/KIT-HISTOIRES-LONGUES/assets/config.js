// Réglages de la chaîne et de l'épisode. Tout ce qui est écrit à l'image doit être dans la langue de la vidéo.
export const CFG = {
  LANGUE: "en",            // code Whisper : fr, en, es, pt, de, it...
  CHAINE: "Bambs Robux",
  HEROS: "Bambs",          // prénom du héros, tiré du nom de la chaîne
  // apparence du héros : la même dans TOUTES les vidéos de la chaîne
  // hair : curly | spiky | short | long | pigtails | bun | slick
  LOOK: { skin: "#8a5a3c", hair: "curly", hairColor: "#1a100b", shirtColor: "#7b3fe0", hood: "#5f2bc4", pants: "#24324f", shoes: "#ffd23f" },
  // personnages en plus, ou nouvelle apparence d'un personnage existant
  PERSOS: { papi: { skin: "#84553a", hair: "short", hairColor: "#d9d7de", glasses: true, shirtColor: "#3a5a8a", pants: "#2a2a34", shoes: "#3a2414" } },
  TXT: {
    devoirs: "Be home before 9!", expose: "Show and tell: Friday", lire: "READ!", maths: "MATH", poste: "MAIL", tshirt: "COOL",
    plaque: "NANA",
    dessin: "Home before nine!", reste1: "One second late.", reste2: "Wait for me.",
  },
};
