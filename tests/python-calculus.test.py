"""Verify the runnable examples and downloadable notebook copies."""
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import tempfile
import xml.etree.ElementTree as ET

os.environ['MPLBACKEND'] = 'Agg'
import fitz
import numpy as np
import sympy as sp

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / 'coursework/python-calculus'
modules = {}
for number in ['03', '04', '06']:
    spec = importlib.util.spec_from_file_location(
        'calculus_' + number, BASE / f'lab_{number}_companion.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    modules[number] = module

x = sp.symbols('x', real=True)
u = sp.symbols('u', real=True)
sub = modules['03'].calculate()
assert sub['Integrand in u'] == u**-4
assert sp.simplify(sub['Antiderivative (add C)'] +
                   1/(3*(x**2 + 5)**3)) == 0
assert sub['Derivative check (0 = match)'] == 0
fractions = modules['04'].calculate()
assert sp.simplify(fractions['Partial fractions'] -
                   (2/(x+2) + 5/(x-3))) == 0
assert fractions['Derivative check (0 = match)'] == 0
improper = modules['06'].calculate()
assert improper['Limit as b approaches infinity'] == 1
assert improper['Direct improper integral'] == 1
assert improper['Result check (0 = match)'] == 0
function = sp.lambdify(x, x * sp.exp(-x), 'numpy')
assert np.isclose(function(np.array([1]))[0], np.exp(-1))
with tempfile.TemporaryDirectory() as temp:
    chart = Path(temp) / 'plot.svg'
    modules['06'].plot(chart)
    svg = ET.parse(chart).getroot()
    assert svg.tag.endswith('svg') and 'viewBox' in svg.attrib

for result in json.loads((BASE / 'example-results.json').read_text()):
    number = result['companion'].split('_')[1]
    actual = modules[number].calculate()
    assert result['output'] == '\n'.join(f'{k}: {v}' for k, v in actual.items())

expected_pages = {'lab-03.pdf': 10, 'lab-04.pdf': 9, 'lab-06.pdf': 11}
for file in json.loads((BASE / 'pdf-manifest.json').read_text()):
    path = BASE / file['file']
    assert hashlib.sha256(path.read_bytes()).hexdigest() == file['sha256']
    pdf = fitz.open(path)
    assert len(pdf) == expected_pages[file['file']]
    assert not any('file:///' in page.get_text() for page in pdf)
    for page in pdf:
        footer = page.get_pixmap(clip=fitz.Rect(
            0, page.rect.height-20, page.rect.width, page.rect.height),
            colorspace=fitz.csGRAY, alpha=False)
        assert min(footer.samples) >= 245, 'Browser-print footer remains'
print('PASS: three symbolic examples, derivative/limit checks, NumPy values, '
      'Matplotlib plot, published outputs, and three path-free PDF copies')
