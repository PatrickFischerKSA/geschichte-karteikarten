#!/usr/bin/env python3
"""Regenerate browser data and Anki import from the canonical JSON file."""
import csv
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'data/karten.json').read_text(encoding='utf-8'))
(ROOT / 'karten.js').write_text(
    '/* Generiert aus data/karten.json; siehe scripts/export.py */\nwindow.LERNSET = '
    + json.dumps(data, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
with (ROOT / 'data/anki.tsv').open('w', newline='', encoding='utf-8') as stream:
    stream.write('#separator:Tab\n#html:true\n#notetype:Basic\n#columns:Front\tBack\tTags\n#tags column:3\n')
    writer = csv.writer(stream, delimiter='\t', lineterminator='\n')
    for c in data['cards']:
        front = f'<small>{html.escape(c["id"])}</small><br><br>{html.escape(c["question"])}'
        back = '<ul>' + ''.join(f'<li>{html.escape(a)}</li>' for a in c['answer']) + '</ul>'
        if c['note']:
            back += '<p><strong>Quellenhinweis:</strong> ' + html.escape(c['note']) + '</p>'
        back += '<p><small>' + html.escape(c['source']) + '</small></p>'
        writer.writerow([front, back, f'Geschichte2 {c["topic"]} Lernziel::{c["goal"]}'])
print(f'{len(data["cards"])} Karten exportiert.')
