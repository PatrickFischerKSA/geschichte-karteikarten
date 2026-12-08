#!/usr/bin/env python3
"""Validate goal coverage, exports and repository completeness."""
import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'data/karten.json').read_text(encoding='utf-8'))
expected = {'W1','W2','E1','E2','E3','E4','B1','B2','B3','A1','A2','A3','A4','A5','A6','H1','H2','H3','H4','Q1'}
assert {g['id'] for g in data['goals']} == expected
assert {c['goal'] for c in data['cards']} == expected, 'Nicht jedes Lernziel ist abgedeckt'
assert len(data['cards']) == 76
assert len({c['id'] for c in data['cards']}) == 76
by_goal = {g['id']:g for g in data['goals']}
for c in data['cards']:
    assert c['question'].strip() and c['source'].strip()
    assert c['answer'] and all(isinstance(a,str) and a.strip() for a in c['answer'])
    assert c['topic'] == by_goal[c['goal']]['topic']
    assert re.search(r'S\. [1-6]', c['source']), c['id']
js = (ROOT / 'karten.js').read_text(encoding='utf-8')
assert json.loads(js.split('window.LERNSET = ',1)[1].rstrip(';\n')) == data
with (ROOT / 'data/anki.tsv').open(encoding='utf-8', newline='') as f:
    rows = list(csv.reader((line for line in f if not line.startswith('#')), delimiter='\t'))
assert len(rows) == len(data['cards'])
for row,c in zip(rows,data['cards']):
    assert len(row)==3 and c['id'] in row[0] and c['goal'] in row[2]
for name in ['index.html','style.css','app.js','README.md','QUELLEN.md','.github/workflows/pages.yml']:
    assert (ROOT/name).is_file(), name
print('OK: 76 eindeutige Karten, alle 19 fachlichen Lernziele + Quellenmethode, konsistente Browser- und Anki-Daten.')
