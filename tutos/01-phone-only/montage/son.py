# Voix découpée + musique et bruitages synthétisés (outil du skill) + extraits avec leur propre son.
import json, subprocess, re, os
ici = os.path.dirname(os.path.abspath(__file__)); V = ici + '/../voix/ma-voix-'; R = ici + '/../../..'; P = json.load(open(ici + '/plan.json')); D = P['fin']; os.makedirs(ici + '/out', exist_ok=True)
W = {p['id']: [(re.sub("[^a-z']", '', w[0].lower()), w[1] + p['t']) for w in json.load(open(f"{V}{p['src']}-mots.json"))] for p in P['voix'][:3]}
def m(i, w, n=1): return [t for x, t in W[i] if x == w][n - 1]
def A(src, s): p = [v for v in P['voix'] if v['src'] == src and s >= v['de'] - .3][-1]; return p['t'] + s - p['de']
X = {e['nom']: e for e in P['extraits']}
def ff(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True)
def mixe(entrees, sortie, canaux):
    ins = sum((['-ss', str(d), '-t', str(n), '-i', f] for f, d, n, t, g in entrees), []); f = ';'.join(f"[{i}]volume={g},afade=t=in:d=0.012,afade=t=out:st={n - .03}:d=0.03,aresample=48000,aformat=channel_layouts={'stereo' if canaux == 2 else 'mono'},adelay={int(t * 1000)}:all=1[a{i}]" for i, (_, d, n, t, g) in enumerate(entrees))
    ff(*ins, '-filter_complex', f + ';' + ''.join(f'[a{i}]' for i in range(len(entrees))) + f"amix={len(entrees)}:normalize=0:duration=longest,apad", '-t', D, '-ac', canaux, sortie)
mixe([(f"{V}{p['src']}.mp3", p['de'], p['a'] - p['de'], p['t'], 1) for p in P['voix']], ici + '/out/voix.wav', 1)
coupes = [c for c in json.loads(subprocess.run(['node', ici + '/render.mjs', 'coupes'], capture_output=True, text=True, check=True).stdout) if not any(e['t'] - .2 <= c < e['t'] + e['d'] - .2 for e in X.values())]
fx = [{'t': [max(0, c - .12) for c in coupes[1:]], 'name': 'whoosh', 'gain': .55}]
def a(n, g, *t): fx.append({'t': list(t), 'name': n, 'gain': g})
a('pop', .8, m('01', 'phone'), m('02', 'nolan'), m('02', 'five'), m('02', 'see'), m('02', 'hear'), m('02', 'claude'), m('02', 'an'), m('02', 'elevenlabs'), m('02b', 'link'), m('02b', 'instructions'), m('02b', 'tools'), m('02b', 'good'))
a('thud', .5, m('01', 'phone') + .15, m('01', 'one'), m('01', 'mistake'), m('02', 'build')); a('scratch', .9, *[m('01', w) + .25 for w in ('laptop', 'blender', 'editing')])
a('zap', .8, m('01', 'broken')); a('sad', .7, m('01', 'look') + .3); a('chime', .6, m('01', 'fixed'), m('02b', 'free'), m('02b', 'good', 2)); a('powerdown', .5, m('01', 'ruin') + .2)
a('coin', .6, *[m('02', w) for w in ('idea', 'story', 'voice', 'style')], m('02', 'animation')); a('sparkle', .7, m('02', 'full')); a('tick', .7, *[m('02', 'writes') + i * .13 for i in range(18)], *[m('02b', 'i', 2) + i * .09 for i in range(18)])
a('coin', .6, m('02b', 'ideas'), m('02b', 'script'), m('02b', 'decision')); a('rise', .8, m('02', "let's") - 1.1)
B = lambda src, *s: [A(src, x) for x in s]
a('chime', .6, *B('04', 1.2), *B('05', 1.1), *B('06', 1.3), *B('07', 1.2), *B('08', 1.1, 41.6), *B('04', 6.2))                      # étapes et réussites
a('coin', .55, *B('03', 5.61, 11.06, 13.37, 16.23, 30.4, 30.8, 31.2), *B('05', 12.23, 15.68, 26.29), *B('06', 10.6, 13, 33.5, 35, 36.8), *B('07', 25, 26.7), *B('08', 3.4, 5.3, 8.2, 35.55, 37.06, 38.86, 54.4, 56.6, 58.8, 61.8), *B('09', 27.4, 29.2), *B('11', 7.69, 8.88))
a('pop', .7, *B('03', .85, 21.48, 22.25), *B('04', 7.5, 9, 12.3, 19.03, 23.7, 30.8, 33.7), *B('05', 4.1, 6.6, 33.1, 36.4), *B('06', 5.84, 7.8, 19.75, 22.7, 23.75, 28.94, 30.6, 39.6, 40.2), *B('07', 13.5, 18.9, 19.8, 31.2, 33.1, 34.9, 36.5, 44.7, 45.68), *B('08', 18.56, 33.44, 47.01, 48.6, 62.9), *B('08b', 2.71, 5.88), *B('09', 14.17, 45), *B('11', 2.1, 3.5))
a('scratch', .8, *B('03', 4.8), *B('04', 4.75), *B('06', 19, 24.25), *B('07', 28.5), *B('08', 17, 32.6, 48)); a('powerdown', .5, *B('03', 23.4), *B('04', 21.3)); a('rumble', .35, A('03', 24.4)); a('thud', .6, *B('03', 24.8), *B('07', 4.5, 7.46, 8.62, 9.58, 10.48, 22.8), *B('08', 28.83), *B('09', 36.6), *B('10', 0.0)); a('sad', .6, *B('04', 15.2), *B('08', 29.4))
a('zap', .5, *B('08', 24.17)); a('tick', .6, *[A('08', 65.6) + i * .1 for i in range(26)], *[A('11', 11.1) + i * .1 for i in range(20)]); a('step', .9, *B('09', 19.05, 19.35)); a('zap', .8, A('09', 19.95)); a('alarm', .9, A('09', 20.55)); a('sparkle', .6, *B('10', 1.0), *B('11', 13.8)); a('rise', .7, A('10', 0) - 1.1)
mus = [(0, m('01', 'broken') - .1, 'playful', .75), (m('01', "i'll") - .1, m('01', 'and', 2), 'happy', .7), (m('01', 'and', 2), 20.3, 'tense', .6), (20.6, A('03', 0) - .2, 'happy', .7),
 (A('03', 0), A('03', 23.2), 'playful', .7), (A('03', 23.3), A('03', 29.8), 'tense', .6), (A('03', 30), A('04', 0) - .2, 'happy', .7), (A('04', 0), A('04', 16.6), 'playful', .7), (A('04', 16.9), A('05', 0) - .2, 'happy', .65),
 (A('05', 0), A('05', 28.6), 'playful', .7), (A('05', 29), A('06', 0) - .3, 'warm', .8), (A('06', 0), A('07', 0) - .2, 'happy', .65), (A('07', 0), A('07', 2.3), 'happy', .7), (A('07', 2.5), A('07', 24.4), 'tense', .6), (A('07', 24.8), A('08', 0) - .2, 'playful', .7),
 (A('08', 0), X['wl']['t'] - .3, 'happy', .7), (A('08', 22), A('08', 31), 'sad', .8), (A('08', 31.4), A('08', 40.5), 'playful', .65), (A('08', 40.7), A('09', 0) - .2, 'happy', .7), (A('09', 0), A('09', 5.5), 'playful', .7),
 (A('09', 16.5), A('09', 21.6), 'playful', .7), (A('09', 24.8), A('10', 0) - .3, 'happy', .7), (A('11', 0), A('11', 6), 'warm', .8), (A('11', 6.3), D, 'party', .6)]
json.dump({'duration': D, 'music': [dict(zip(('from', 'to', 'mood', 'gain'), x)) for x in mus], 'fx': fx}, open(ici + '/out/son.json', 'w'))
subprocess.run(['python3', R + '/.claude/skills/paper-story-shorts/tools/sound.py', ici + '/out/son.json', ici + '/out/voix.wav', ici + '/out/base.wav'], check=True)
SRC = {'film': (R + '/histoires/the-last-battery/videos/the-last-battery-v1.mp4', 0, 1), 'wl': (ici + '/../captures/words-left-15s.mp4', 5.833, float(os.environ.get('GAIN_WL', 1)))}
mixe([(ici + '/out/base.wav', 0, D, 0, 1)] + [(SRC[e['src']][0], e['de'] + SRC[e['src']][1], e['d'], e['t'], SRC[e['src']][2]) for e in X.values() if e['src']], ici + '/out/son.wav', 2)
