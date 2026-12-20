// DÉMO : 16 plans qui montrent comment écrire un épisode. À remplacer entièrement par ta propre histoire.
// s("phrase dite par la voix", "décor lumière cadre:cibles options", (t, d) => { mise en scène }, caméra facultative, réglages facultatifs)
export default function (s, K) {
const { p, C, P, conc, beast, glow, door, sheet, clock, feu, lerp, seg, eio, eout, sin, PI, kids, loin, cls, torche } = K;
const { heros, rival, maman, mamie, soeur, facteur, maitresse, agent, maire, garcon, ob1, ob2, ob3, ob4, ob5 } = C;
const nuit = (o = 0) => { door(o); glow(0.9, 4.6, -5.4, 24); };
s("Il est minuit moins une.", "bed night x fx=tick", () => { nuit(); clock("23:59", 0.2, 3.02, -6.1); }, [0.9, 4.1, -3.6, 0.2, 3.5, -6.1, 30]);
s("Et derrière la porte de ma chambre, quelqu'un vient de prononcer mon prénom.", "bed night cu:heros yaw=0.3 fx=boom", () => { nuit(); p(heros, -3.4, 4.6, -PI / 2, "idle", "peur"); glow(-6, 4, 4.6, 24, "#ff6a3a"); });
s("Ce matin, pourtant, tout était normal.", "street day ws:heros,maman,facteur yaw=0.4 fx=rewind", (t) => { p(heros, 2 - t, 2, PI / 2, "walk"); p(maman, 4.4 - t, 1.4, PI / 2, "walk"); p(facteur, -5 + t * 2, 3, PI / 2, "walk"); });
s("Mon rival se moquait de moi, comme d'habitude.", "street day ms:rival,heros fx=rire", () => { p(rival, 0, 1.4, 0.6, "talk+hips", "grin"); p(heros, 2.9, 1.5, -0.7, "idle", "blase"); });
s("Et à l'école, il manquait une chaise.", "class day ws:kid1,kid2,kid3 yaw=0 fx=boom@1.2", () => cls(["kid1", "kid2", "kid3", "rival", "heros"], "ok"));
s("Le soir, maman a mis une assiette de trop.", "house night x fx=plate", (t) => { p(maman, -3.4, -0.6, PI / 2, "hold", "ok"); P.assiette4.visible = t > 0.6; glow(0, 8, 2, 24); }, [6.8, 8.4, 7.4, -0.4, 3.6, -0.2, 46]);
s("Puis une feuille a glissé sous la porte.", "bed night x fx=paper", (t) => { nuit(); P.fente.visible = true; sheet("lune", -8.6 + eout(seg(t, 0.2, 1.4)) * 2.2, 0.05, 4.6); glow(-6.5, 2.4, 5, 22, "#ff9a5a"); }, [-3.6, 2.6, 6.2, -7.4, 0.5, 4.5, 42]);
s("Un dessin d'enfant.", "bed night dessin:lune fx=ding", () => {});
s("Alors j'ai ouvert.", "bed night x fx=door", (t) => { nuit(eio(seg(t, 0, 1.2)) * 1.6); p(heros, -4.2, 4.5, -PI / 2, "shield", "choc"); glow(-6.4, 4, 4.6, 110 * seg(t, 0, 1.1), "#ffe2b0"); }, [3.0, 4.6, 5.4, -8.8, 3.8, 4.4, 46]);
s("Un couloir immense. Des milliers de portes.", "hall couloir x fx=choeur", (t) => { torche("heros"); p(heros, 0, 1 - t * 1.2, PI, "walk", "choc"); }, [0.6, 4.6, 10.5, 0, 5.6, -112, 54]);
s("Des enfants qui jouaient, comme si de rien n'était.", "salle jour x fx=foule", (t) => { loin(1); kids(t, "joue"); }, [0, 9.6, 11.6, 0, 2.4, -3, 62]);
s("Et puis la lumière s'est éteinte.", "salle noir x fx=off", (t) => { loin(1); if (t < 0.7) K.light("salle", sin(t * 40) > 0 ? "jour" : "noir", 1); kids(0, "fige"); }, [0, 8, 11.4, 0, 2.6, -3, 60]);
s("Dans le grenier du voisin, il y avait un coffre.", "grenier jour ws:heros,voisin yaw=0 fx=creak", (t, d) => { p(heros, -2.6, -1.6, 2.6, "point", "choc"); p(C.voisin, 3.2, -1.2, -0.5, "idle", "smirk"); K.coffre(eio(seg(t, 0.6, d - 0.8))); });
s("Et dedans, le dessin d'une clé.", "bed night dessin:cle fx=ding", () => {});
s("Il était là. Sans visage. Juste deux yeux blancs.", "salle noir x fx=boom", (t) => { loin(1); conc(0, -9 + t * 1.1, 0, "walk"); glow(4, 10, -3, 34, "#7a6aff"); }, [1.2, 1.4, 5.4, 0, 6.4, -6, 54]);
s("Cours !", "hall noir mcu:heros yaw=0.2 fx=heart,whoosh", (t) => { torche("heros"); p(heros, 0, -62 + t * 9, 0, "run", "peur"); conc(0, -71 + t * 9, 0, "run"); glow(2, 6, -56 + t * 9, 24, "#9aa6ff"); });
}
