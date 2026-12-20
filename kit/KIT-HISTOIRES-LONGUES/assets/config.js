// Réglages de la chaîne et de l'épisode. Tout ce qui est écrit à l'image doit être dans la langue de la vidéo.
export const CFG = {
  LANGUE: "fr",            // code Whisper : fr, en, es, pt, de, it...
  CHAINE: "Ma Chaîne",
  HEROS: "Alex",           // prénom du héros, tiré du nom de la chaîne
  // apparence du héros : la même dans TOUTES les vidéos de la chaîne
  // hair : curly | spiky | short | long | pigtails | bun | slick
  LOOK: { skin: "#c98f63", hair: "spiky", hairColor: "#2a1810", shirtColor: "#2f7de1", hood: "#2468c4", pants: "#2b3550", shoes: "#ffffff" },
  // personnages en plus, ou nouvelle apparence d'un personnage existant (maman, mamie, soeur, rival, kid1, facteur, maitresse, agent, maire...)
  // options : skin, hair, hairColor, shirtColor, pants, shoes, lashes: true (cils), glasses: true, bow: "#couleur" (noeud), enfant: true (plus petit)
  PERSOS: { voisin: { skin: "#f0c39a", hair: "slick", hairColor: "#8a8a90", glasses: true, shirtColor: "#5a7a4a", pants: "#3a3a44", shoes: "#222222" } },
  TXT: {
    devoirs: "Devoirs : page 12 !", expose: "Exposé : vendredi", lire: "LIRE !", maths: "MATHS", poste: "POSTE", tshirt: "COOL",
    plaque: "LUCIEN",                       // nom gravé sur la plaque de la première porte du couloir
    dessin: "Tu me manques !", reste1: "Il en reste un.", reste2: "Aide-moi.",   // phrases écrites sur les dessins d'enfant
  },
};
