import sys; from distribution import *
vide(); q = float(sys.argv[1]) if len(sys.argv) > 1 else .4
otis(loc=(-.42, 0, 0)); fille(loc=(-1.12, -.05, 0)); boulanger(loc=(.42, .1, 0)); maire(loc=(1.35, .12, 0))
brut('sol', pave((0, 0, -.5), (30, 30, 1)), matiere('#f2dcc0', .3, .6, .5)); aire((-3, -4, 5), (0, 0, .6), 3, 420, '#fff0dc'); aire((4, -3, 2.5), (0, 0, .6), 4, 110, '#cfe2ff'); aire((1, 4, 4), (0, 0, .8), 2, 260, '#ffe3c0'); camera((0, -7, 1.35), (0, 0, .72), 62, 4, (0, -.2, .8)); rendu('out/essai.png', int(1920 * q), int(1080 * q), 48)
