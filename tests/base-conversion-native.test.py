"""Compare the multi-number browser trace with the original C++ console output."""
import json
from pathlib import Path
import random
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
CASES = [
    '1011:2,77:8,-101:2',
    '-101:2,-11:2,-7:8',
    '1010:2,12:8',
    '0:2,0:9',
    '111:2,1:2',
    '1:2,11:2,111:2',
    '1:2,11:2,111:2,17:8,37:8,77:8,177:8,377:8',
    '11:2,102:2,77:8',
    '1:10,11:2',
    '0:2',
    '-777:8,777777777:8,888888888:9',
]
rng = random.Random(42)


def represent(value, base):
    if value == 0:
        return '0'
    sign = '-' if value < 0 else ''
    value = abs(value)
    digits = ''
    while value:
        value, digit = divmod(value, base)
        digits = str(digit) + digits
    return sign + digits


for _ in range(30):
    pairs = []
    for _ in range(rng.randint(2, 8)):
        value, base = rng.randint(-500, 500), rng.randint(2, 9)
        pairs.append(f'{represent(value, base)}:{base}')
    CASES.append(','.join(pairs))

node = r"""
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=process.argv[1],context={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'lab-data.js'),'utf8'),context);
const demo=context.window.LAB_CATALOG.find(d=>d.id==='cpp-base');
const engine=require(path.join(root,'lab-engine.js'));
const cases=JSON.parse(fs.readFileSync(0,'utf8'));
console.log(JSON.stringify(cases.map(numbers=>{
  const trace=engine.run(demo,{numbers});
  return trace.frames.at(-1).output.join('\n')+'\n';
})));
"""
result = subprocess.run(['node', '-e', node, str(ROOT)], input=json.dumps(CASES),
                        capture_output=True, text=True, check=True)
outputs = json.loads(result.stdout)
with tempfile.TemporaryDirectory() as folder:
    executable = Path(folder) / 'program1'
    subprocess.run(['g++', '-std=c++17',
                    str(ROOT / 'coursework/csce240/program-1/program1.cc'),
                    '-o', str(executable)], check=True)
    for entries, expected in zip(CASES, outputs):
        pairs = entries.split(',')
        data = ''.join(f"{pair.replace(':', ' ')} "
                       f"{'n' if i == len(pairs)-1 else 'y'}\n"
                       for i, pair in enumerate(pairs))
        result = subprocess.run([str(executable)], input=data,
                                capture_output=True, text=True, check=True,
                                timeout=5)
        assert result.stdout == expected, (entries, result.stdout, expected)
print(f'PASS: {len(CASES)} native C++ comparisons, including mixed bases, '
      'ties, negatives, invalid input, and randomized multi-number sets')
