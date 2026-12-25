// Réglages de la chaîne et de l'épisode. Tout ce qui est écrit à l'image doit être dans la langue de la vidéo.
export const CFG = {
  LANGUE: "en",            // code Whisper : fr, en, es, pt, de, it...
  CHAINE: "Roblox Story",
  HEROS: "Noah",            // prénom du héros (narrateur à la 1re personne : jamais prononcé)
  // apparence du héros : la même dans TOUTES les vidéos de la chaîne
  // hair : curly | spiky | short | long | pigtails | bun | slick
  LOOK: { skin: "#c98f63", hair: "spiky", hairColor: "#2a1810", shirtColor: "#2f7de1", hood: "#2468c4", pants: "#2b3550", shoes: "#ffffff" },
  // personnages en plus, ou nouvelle apparence d'un personnage existant
  PERSOS: {
    papa: { skin: "#f0c39a", hair: "short", hairColor: "#5a3a22", glasses: true, shirtColor: "#4f7a5a", pants: "#3a3a48", shoes: "#2a1d14",
      shirt: (g, w, h) => { g.fillStyle = "rgba(255,255,255,.18)"; for (let i = 0; i < 8; i++) g.fillRect(0, 20 + i * 30, w, 10); } },
    voisin: { skin: "#f0c39a", hair: "slick", hairColor: "#8a8a90", glasses: true, shirtColor: "#5a7a4a", pants: "#3a3a44", shoes: "#222222" },
    pyj1: { skin: "#84553a", hair: "short", hairColor: "#1a100b", shirtColor: "#6f8fd8", pants: "#6f8fd8", shoes: "#e8e0d0",
      shirt: (g, w, h) => { g.fillStyle = "#ffffff"; for (let i = 0; i < 6; i++) g.fillRect(i * 46, 0, 16, h); } },
    pyj2: { skin: "#f3d2b4", hair: "long", hairColor: "#a8632a", lashes: true, shirtColor: "#e88fb0", pants: "#e88fb0", shoes: "#f5f5f5",
      shirt: (g, w, h) => { g.fillStyle = "#fff4a0"; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(30 + (i % 4) * 66, 40 + Math.floor(i / 4) * 80, 12, 0, 7); g.fill(); } } },
    pyj3: { skin: "#6f4329", hair: "curly", hairColor: "#111111", shirtColor: "#8fc08a", pants: "#4f6f4a", shoes: "#3a2414",
      shirt: (g, w, h) => { g.fillStyle = "rgba(255,255,255,.35)"; for (let i = 0; i < 6; i++) g.fillRect(0, i * 46, w, 14); } },
  },
  TXT: {
    devoirs: "Homework: page 12!", expose: "Project: Friday", lire: "READ!", maths: "MATH", poste: "MAIL", tshirt: "COOL",
    plaque: "LUCAS",
    dessin: "I miss you!", reste1: "One left.", reste2: "Help me.",
  },
};
