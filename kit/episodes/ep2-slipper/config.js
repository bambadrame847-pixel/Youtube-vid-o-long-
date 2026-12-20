// Réglages de la chaîne et de l'épisode. Tout ce qui est écrit à l'image doit être dans la langue de la vidéo.
export const CFG = {
  LANGUE: "en",            // code Whisper : fr, en, es, pt, de, it...
  CHAINE: "Bambs Robux",
  HEROS: "Bambs",          // prénom du héros, tiré du nom de la chaîne
  // apparence du héros : la même dans TOUTES les vidéos de la chaîne
  // hair : curly | spiky | short | long | pigtails | bun | slick
  LOOK: { skin: "#8a5a3c", hair: "curly", hairColor: "#1a100b", shirtColor: "#7b3fe0", hood: "#5f2bc4", pants: "#24324f", shoes: "#ffd23f" },
  // personnages en plus, ou nouvelle apparence d'un personnage existant
  PERSOS: {
    papa: { skin: "#6f4329", hair: "short", hairColor: "#140c08", shirtColor: "#2e8a55", pants: "#2b3f6e", shoes: "#3a2414", sleeves: "short", shirt: (g, w, h) => { g.fillStyle = "rgba(255,255,255,.9)"; g.font = "bold 70px sans-serif"; g.textAlign = "center"; g.fillText("DAD", w / 2, 140); } },
  },
  TXT: {
    devoirs: "Math test Monday", expose: "Show and tell: Friday", lire: "READ!", maths: "MATH", poste: "MAIL", tshirt: "COOL",
    plaque: "NANA",
    dessin: "My family", reste1: "Wasn't me.", reste2: "I promise.",
  },
};
