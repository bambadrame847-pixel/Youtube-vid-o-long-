#!/usr/bin/env python3
"""Time every word of the voiceover. No model download: pocketsphinx ships its own.
usage: python3 tools/align.py story/voice.mp3 story/script.txt story/words.json"""
import sys, re, json, subprocess
import numpy as np
from pocketsphinx import Decoder
voice, script, out = sys.argv[1:4]; SR = 16000
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', voice, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
text = re.sub(r'\[[^\]]*\]|<[^>]*>', ' ', open(script, encoding='utf8').read()).replace('’', "'")
shown = text.replace('-', '- ').split()
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = '_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split()
def num(n):
    if n < 20: return [ONES[n]]
    if n < 100: return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    if n < 1000: return [ONES[n // 100], 'hundred'] + (num(n % 100) if n % 100 else [])
    return num(n // 1000) + ['thousand'] + (num(n % 1000) if n % 1000 else [])
def spoken(w):
    x = re.sub(r"[^a-z0-9'%]", '', w.lower()).strip("'"); x = {'mr': 'mister', 'mrs': 'missus', 'dr': 'doctor'}.get(x, x)
    m = re.fullmatch(r'(\d+)(%?)', x)
    return (num(int(m[1])) + (['percent'] if m[2] else [])) if m else ([x] if re.search('[a-z]', x) else [])
# rough letter-to-sound rules, only for names the dictionary does not know
RULES = [('tion','SH AH N'),('igh','AY'),('sh','SH'),('ch','CH'),('th','TH'),('ph','F'),('ck','K'),('qu','K W'),('ng','NG'),('ee','IY'),('ea','IY'),('oo','UW'),('ou','AW'),('ow','OW'),('ai','EY'),('ay','EY'),('oa','OW'),('er','ER'),('ar','AA R'),('or','AO R')] + list(zip('abcdefghijklmnopqrstuvwxyz', 'AE,B,K,D,EH,F,G,HH,IH,JH,K,L,M,N,OW,P,K,R,S,T,AH,V,W,K S,IY,Z'.split(',')))
def guess(w):
    w = re.sub(r'(.)\1', r'\1', re.sub('[^a-z]', '', w)); w = w[:-1] if len(w) > 3 and w.endswith('e') else w; r = []
    while w:
        for k, v in RULES:
            if w.startswith(k): r.append(v); w = w[len(k):]; break
    return ' '.join(r)
d = Decoder(samprate=SR, bestpath=False, loglevel='FATAL')
says = [spoken(w) for w in shown]
new = {x for ws in says for x in ws if d.lookup_word(x) is None}
for x in new: d.add_word(x, guess(x), True)
d.set_align_text(' '.join(x for ws in says for x in ws)); d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
seg = [(re.sub(r'\(\d+\)$', '', s.word), s.start_frame / 100, (s.end_frame + 1) / 100) for s in (d.seg() or []) if not re.match(r'[<\[(]', s.word)]
flat = [x for ws in says for x in ws]
if [s[0] for s in seg] != flat: sys.exit('Alignment failed: the voice does not say exactly what story/script.txt says. Compare them, fix the script, run again.')
words, i = [], 0
for w, ws in zip(shown, says):
    if not ws:
        if words: words[-1][0] += ' ' + w
        continue
    words.append([w, round(seg[i][1], 2), round(seg[i + len(ws) - 1][2], 2)]); i += len(ws)
# keep the colours already chosen
try: old = json.load(open(out)); [w.append(o[3]) for w, o in zip(words, old) if len(o) > 3 and o[0] == w[0]]
except (OSError, ValueError): pass
open(out, 'w').write('[\n' + ',\n'.join(json.dumps(w, ensure_ascii=False) for w in words) + '\n]\n')
print(f'{len(words)} words, last one ends at {words[-1][2]} s, voice file lasts {len(pcm) / 2 / SR:.2f} s' + (f'. Guessed pronunciation: {sorted(new)}' if new else ''))
