// Réglages de la chaîne et de l'épisode. Tout ce qui est écrit à l'image doit être dans la langue de la vidéo.
export const CFG = {
  LANGUE: "en",            // code Whisper : fr, en, es, pt, de, it...
  CHAINE: "Roblox Story",
  HEROS: "Emma",            // prénom du personnage principal (sert aux majuscules des sous-titres)
  // apparence du héros : la même dans TOUTES les vidéos de la chaîne
  // hair : curly | spiky | short | long | pigtails | bun | slick
  LOOK: { skin: "#c98f63", hair: "spiky", hairColor: "#2a1810", shirtColor: "#2f7de1", hood: "#2468c4", pants: "#2b3550", shoes: "#ffffff" },
  // personnages en plus, ou nouvelle apparence d'un personnage existant
  // habillage propre à l'épisode (varier à chaque vidéo : voir REGLES-YOUTUBE.md)
  SUB_POLICE: "Montserrat Black", SUB_TAILLE: "96", SUB_COULEUR: "&H00FFFFFF", SUB_CONTOUR: "&H007A1F5C", SUB_OMBRE: "&HA0200A30", SUB_Y: "700", SUB_MOTS: "3",
  GRADE: "eq=saturation=0.92:contrast=1.04,colorbalance=bs=0.05:bm=0.025:rh=-0.02,vignette=PI/5",
  PERSOS: {
    emma: { skin: "#f0c09a", hair: "pigtails", hairColor: "#7a3e1a", lashes: true, shirtColor: "#c8a26a", pants: "#4a3a5a", shoes: "#5a2a1a",
      shirt: (g, w, h) => { g.fillStyle = "#8a6a3a"; g.fillRect(0, h * 0.62, w, 22); g.fillStyle = "#e0c08a"; g.fillRect(w / 2 - 14, h * 0.6, 28, 30); g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(w / 2 - 3, 0, 6, h); for (const y of [0.3, 0.45, 0.78]) { g.fillStyle = "#5a3a1a"; g.beginPath(); g.arc(w / 2 - 26, h * y, 7, 0, 7); g.fill(); } } },
    leo: { skin: "#9a6a48", hair: "curly", hairColor: "#1e140e", shirtColor: "#6c7480", hood: "#5c6470", pants: "#2e3440", shoes: "#d8d8d8" },
    mere: { skin: "#f3d0ae", hair: "long", hairColor: "#d8b060", lashes: true, shirtColor: "#3aa0a0", pants: "#3a3f58", shoes: "#6a3a2a",
      shirt: (g, w, h) => { g.fillStyle = "rgba(255,255,255,.22)"; for (let i = 0; i < 5; i++) g.fillRect(i * 60 + 20, 0, 12, h); } },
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
