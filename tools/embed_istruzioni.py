#!/usr/bin/env python3
"""Copia ISTRUZIONI.md dentro desktop-app/src/renderer/index.html (pagina «Istruzioni» dell'app).
Da lanciare dopo ogni modifica a ISTRUZIONI.md:  python3 tools/embed_istruzioni.py"""
import re, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
md = (root / 'ISTRUZIONI.md').read_text(encoding='utf-8')
if '</script' in md.lower():
    sys.exit('ISTRUZIONI.md non può contenere "</script"')
f = root / 'desktop-app' / 'src' / 'renderer' / 'index.html'
html = f.read_text(encoding='utf-8')
pat = re.compile(r'(<script type="text/markdown" id="istruzioni-md">)(.*?)(</script>)', re.S)
if not pat.search(html):
    sys.exit('Blocco istruzioni-md non trovato in index.html')
html = pat.sub(lambda m: m.group(1) + '\n' + md + '\n' + m.group(3), html, count=1)
f.write_text(html, encoding='utf-8')
print('Manuale incorporato in', f)
