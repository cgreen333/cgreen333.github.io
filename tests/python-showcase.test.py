"""Validate the visible calculus code and downloadable notebook links."""
from contextlib import redirect_stdout
from html.parser import HTMLParser
from io import StringIO
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]

class Showcase(HTMLParser):
    def __init__(self):
        super().__init__()
        self.article = None
        self.snippet = False
        self.in_code = False
        self.codes = {}
        self.downloads = []
        self.links = []
        self.ids = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'article':
            self.article = attrs.get('id')
        if tag == 'section' and attrs.get('class') == 'solution-snippet':
            self.snippet = True
            self.codes[self.article] = ''
        if tag == 'code' and self.snippet:
            self.in_code = True
        if tag == 'a':
            self.links.append(attrs.get('href', ''))
            if 'download' in attrs and attrs.get('href', '').endswith('.ipynb'):
                self.downloads.append(attrs['href'])
    def handle_endtag(self, tag):
        if tag == 'code':
            self.in_code = False
        if tag == 'section':
            self.snippet = False
    def handle_data(self, data):
        if self.in_code:
            self.codes[self.article] += data

page = Showcase()
text = (ROOT / 'python-calculus.html').read_text()
page.feed(text)
assert len(page.ids) == len(set(page.ids)), 'Duplicate HTML IDs'
assert len(page.codes) == 8
assert len(page.downloads) == 5
assert 'LAB 03 /' not in text and '>03 /' not in text
for href in page.links:
    if href.startswith('#'):
        assert href[1:] in page.ids, href
for link in page.downloads:
    notebook = json.loads((ROOT / link).read_text())
    assert notebook['nbformat'] == 4 and notebook['cells']

contexts = {}
for topic, code in page.codes.items():
    context = {}
    with redirect_stdout(StringIO()):
        exec(compile(code, topic, 'exec'), context)
    contexts[topic] = context
assert contexts['u-substitution']['check'] == 0
c = contexts['partial-fractions']
assert c['sp'].simplify(c['sp'].diff(c['answer'], c['x']) - c['f']) == 0
assert contexts['improper-integrals']['result'] == 1
c = contexts['differentiation']
assert c['tangent'].expand() == 10*c['x'] - 9
assert contexts['implicit-differentiation']['slope'] == -1
c = contexts['optimization']
assert c['best'] == 1200 and c['area'].subs(c['w'], c['best']) == 720000
c = contexts['riemann-sums']
assert c['exact'] == 320 and abs(c['approximation'] - 319.9936) < 1e-9
c = contexts['volumes']
assert c['volume'] == 38*c['sp'].pi/15
print('PASS: eight visible solution snippets, symbolic/numerical answers, five notebooks, topic anchors, unique IDs')
