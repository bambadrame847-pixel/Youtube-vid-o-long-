# Assemble la voix de Nolan, puis réutilise le synthé du skill pour la musique et les bruitages.
import json, subprocess, re, os
ici = os.path.dirname(os.path.abspath(__file__)); V = ici + '/../voix/ma-voix-'; P = json.load(open(ici + '/plan.json')); D = P['fin']; os.makedirs(ici + '/out', exist_ok=True)
W = {p['id']: [(re.sub("[^a-z']", '', w[0].lower()), w[1] + p['t']) for w in json.load(open(f"{V}{p['id']}-mots.json"))] for p in P['voix']}
def m(i, w, n=1): return [t for x, t in W[i] if x == w][n - 1]
ins = sum((['-i', f"{V}{p['id']}.mp3"] for p in P['voix']), []); f = ';'.join(f"[{i}]adelay={int(p['t'] * 1000)}:all=1,apad[a{i}]" for i, p in enumerate(P['voix']))
subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', f + ';' + ''.join(f'[a{i}]' for i in range(len(P['voix']))) + f"amix={len(P['voix'])}:normalize=0", '-t', str(D), '-ac', '1', ici + '/out/voix.wav'], check=True)
coupes = json.loads(subprocess.run(['node', ici + '/render.mjs', 'coupes'], capture_output=True, text=True, check=True).stdout)
fx = [{'t': [max(0, c - .12) for c in coupes[1:]], 'name': 'whoosh', 'gain': .55}]
def a(n, g, *t): fx.append({'t': list(t), 'name': n, 'gain': g})
a('pop', .8, m('01', 'phone'), m('02', 'nolan'), m('02', 'five'), m('02', 'see'), m('02', 'hear'), m('02', 'claude'), m('02', 'an'), m('02', 'elevenlabs'), m('02b', 'link'), m('02b', 'instructions'), m('02b', 'tools'), m('02b', 'good'))
a('thud', .5, m('01', 'phone') + .15, m('01', 'one'), m('01', 'mistake'), m('02', 'build')); a('scratch', .9, *[m('01', w) + .25 for w in ('laptop', 'blender', 'editing')])
a('zap', .8, m('01', 'broken')); a('sad', .7, m('01', 'look') + .3); a('chime', .6, m('01', 'fixed'), m('02b', 'free'), m('02b', 'good', 2)); a('powerdown', .5, m('01', 'ruin') + .2)
a('coin', .6, *[m('02', w) for w in ('idea', 'story', 'voice', 'style')], m('02', 'animation')); a('sparkle', .7, m('02', 'full')); a('tick', .7, *[m('02', 'writes') + i * .13 for i in range(18)], *[m('02b', 'i', 2) + i * .09 for i in range(18)])
a('coin', .6, m('02b', 'ideas'), m('02b', 'script'), m('02b', 'decision')); a('rise', .8, m('02', "let's") - 1.1)
mus = [(0, m('01', 'broken') - .1, 'playful', .75), (m('01', "i'll") - .1, m('01', 'and', 2), 'happy', .7), (m('01', 'and', 2), 20.3, 'tense', .6), (20.6, D, 'happy', .7)]
json.dump({'duration': D, 'music': [dict(zip(('from', 'to', 'mood', 'gain'), x)) for x in mus], 'fx': fx}, open(ici + '/out/son.json', 'w'))
subprocess.run(['python3', ici + '/../../../.claude/skills/paper-story-shorts/tools/sound.py', ici + '/out/son.json', ici + '/out/voix.wav', ici + '/out/son.wav'], check=True)
