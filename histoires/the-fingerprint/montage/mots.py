# Mots de la voix avec leur minutage (début, fin) ; ponctuation reprise de narration.txt
M = [(w, float(a), float(b)) for w, a, b in (x.split('|') for x in """In|0|.16 this|.16|.32 town,|.32|.8 everyone|1.2|1.68 is|1.68|1.84 made|1.84|2 of|2|2.16 clay.|2.16|2.72 And|3.12|3.2 every|3.28|3.6 touch|3.6|4.08 leaves|4.08|4.32 a|4.32|4.4 fingerprint.|4.4|5.12 Forever.|5.44|6 A|6.64|6.72 handshake.|6.72|7.44 A|7.76|7.84 kiss|7.84|8.16 goodnight.|8.16|8.72 People|9.28|9.6 wear|9.6|9.84 them|9.84|10 like|10|10.24 medals.|10.24|10.8 The|11.28|11.36 mayor|11.36|11.76 has|11.76|12 four|12|12.32 hundred.|12.32|12.8 Otis|13.28|13.6 has|13.68|13.84 zero.|13.84|14.4""".split())]
FORTS = {'clay.': '#ffb52b', 'fingerprint.': '#ff5a4a', 'Forever.': '#ff5a4a', 'handshake.': '#3fd0a8', 'goodnight.': '#ff7fb5', 'medals.': '#ffcf33', 'hundred.': '#ffcf33', 'four': '#ffcf33', 'zero.': '#8fd4ff'}
def groupes():                              # 2 à 4 mots, 20 signes au plus, jamais à cheval sur deux phrases
    G, g = [], []
    for i, m in enumerate(M):
        if g and (len(g) == 4 or sum(len(M[k][0]) + 1 for k in g) + len(m[0]) > 20 or M[g[-1]][0][-1] in '.,?!'): G.append(g); g = []
        g.append(i)
    return G + [g]
