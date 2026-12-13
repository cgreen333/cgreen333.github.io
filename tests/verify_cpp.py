"""Verify reviewed coursework without modifying the original submissions.

Requires g++, make, and cpplint 2.0.2. Supply --cpplint /path/to/cpplint.py
when using a standalone copy. All compilation happens in temporary directories.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
COURSES = ROOT / 'coursework' / 'csce240'
PLANS = {
    'program-1': ['test1', 'test2', 'test3', 'test4', 'test5', 'test6'],
    'program-2': ['testToClosestPrime', 'testPrintPrimesBetween',
                  'testLargestPrimeSequence', 'testPrintAsDollarsAndCents',
                  'testMakePurchase'],
    'program-3': ['testRemoveValues', 'testReplace1With2',
                  'testSwapRowsAndColumns', 'testShiftArray', 'testIsAnagram'],
    'assignment-4': ['testheight1', 'testheight2', 'testheight3', 'testheight4',
                     'testsort', 'p4test1'],
    'assignment-5': ['testtf', 'testsa', 'testmc1', 'testmc2', 'testallquestions'],
}
SANITIZER_CASES = [
    ('program-1', 'program1', ['program1.cc'], 'sample-input6.txt'),
    ('program-2', 'purchase', ['testMakePurchase.cc', 'program2functions.cc'], None),
    ('program-3', 'shift', ['testShiftArray.cc', 'p3compares.cc',
                           'program3functions.cc'], None),
    ('program-3', 'replace', ['testReplace1With2.cc', 'p3compares.cc',
                             'program3functions.cc'], None),
    ('assignment-4', 'heights', ['p4.cc', 'p4functions.cc', 'height.cc'],
     'test-input1.txt'),
    ('assignment-5', 'all-questions', ['testallquestions.cc',
     'multiplechoicequestion.cc', 'shortanswerquestion.cc',
     'truefalsequestion.cc'], None),
    ('assignment-5', 'copy-assignment', ['testmc2.cc',
     'multiplechoicequestion.cc'], None),
]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cpplint', type=Path)
    parser.add_argument('--report', type=Path)
    args = parser.parse_args()
    lint = ([sys.executable, str(args.cpplint.resolve())] if args.cpplint
            else [sys.executable, '-m', 'cpplint'])
    report = {
        'scope': 'Reviewed variants only; original submissions unchanged.',
        'cpplint_version': '2.0.2',
        'cpplint_flags': ['--repository=.', '--root=.'],
        'lint': [], 'functional': [], 'sanitizers': [], 'array_ownership': [],
        'limits': [
            'Sample runs cannot prove absence of all memory bugs.',
            'LeakSanitizer is disabled because ptrace prevents it in this host.',
            'Array ownership probes track new[]/delete[], not every allocation.',
        ],
    }
    version = subprocess.run(lint + ['--version'], capture_output=True,
                             text=True, check=True)
    if 'cpplint 2.0.2' not in version.stdout + version.stderr:
        raise RuntimeError('Use cpplint 2.0.2 to reproduce this report.')

    def run(command, cwd, data=None, env=None):
        result = subprocess.run(command, cwd=cwd, input=data,
                                capture_output=True, text=True, timeout=60,
                                env=env)
        output = result.stdout + result.stderr
        if result.returncode:
            raise RuntimeError(f'{command}:\n{output}')
        return result

    with tempfile.TemporaryDirectory(prefix='portfolio-cpp-') as temporary:
        folders = {}
        for slug, targets in PLANS.items():
            source = COURSES / slug
            folder = Path(temporary) / slug
            shutil.copytree(source / 'instructor', folder)
            files = sorted((source / 'reviewed').glob('*'))
            for file in files:
                if file.suffix not in {'.h', '.cc'}:
                    continue
                shutil.copyfile(file, folder / file.name)
                result = run(lint + ['--repository=.', '--root=.', file.name],
                             folder)
                report['lint'].append({
                    'assignment': slug, 'file': file.name, 'errors': 0,
                    'sha256': hashlib.sha256(file.read_bytes()).hexdigest(),
                })
            for target in targets:
                result = run(['make', target], folder)
                output = result.stdout + result.stderr
                if re.search(r'failed|output error|not correct|'
                             r'grade = 0|[0-9]+\.[0-9]+% match', output, re.I):
                    raise RuntimeError(f'{slug}/{target}:\n{output}')
                percentages = re.findall(r'(\d+)% match', output)
                if any(int(p) != 100 for p in percentages):
                    raise RuntimeError(f'{slug}/{target}:\n{output}')
                report['functional'].append({
                    'assignment': slug, 'target': target, 'passed': True})
            folders[slug] = folder
            print(f'{slug}: cpplint + supplied tests passed', flush=True)

        env = dict(os.environ, ASAN_OPTIONS='detect_leaks=0:halt_on_error=1',
                   UBSAN_OPTIONS='halt_on_error=1:print_stacktrace=1')
        for slug, name, files, input_file in SANITIZER_CASES:
            folder = folders[slug]
            exe = folder / ('sanitizer-' + name)
            run(['g++', '-std=c++17', '-g', '-O1',
                 '-fsanitize=address,undefined', '-fno-omit-frame-pointer',
                 *files, '-o', str(exe)], folder)
            data = (folder / input_file).read_text() if input_file else None
            result = run([str(exe)], folder, data, env)
            if result.stderr.strip():
                raise RuntimeError(result.stderr)
            report['sanitizers'].append({
                'assignment': slug, 'scenario': name, 'passed': True})

        folder = folders['program-3']
        shutil.copyfile(ROOT / 'tests/cpp/array_boundaries.cc',
                        folder / 'array_boundaries.cc')
        run(['g++', '-std=c++17', '-g', '-O1',
             '-fsanitize=address,undefined', '-fno-omit-frame-pointer',
             'array_boundaries.cc', 'program3functions.cc',
             '-o', 'boundary-check'], folder)
        run([str(folder / 'boundary-check')], folder, env=env)
        report['sanitizers'].append({
            'assignment': 'program-3', 'scenario': 'boundary-regressions',
            'passed': True})

        for slug, driver, rest, input_file in [
            ('assignment-4', 'p4.cc', ['p4functions.cc', 'height.cc'],
             'test-input1.txt'),
            ('assignment-5', 'testmc2.cc', ['multiplechoicequestion.cc'], None),
        ]:
            folder = folders[slug]
            run(['g++', '-std=c++17', '-Dmain=CourseworkMain', '-c', driver,
                 '-o', 'renamed-driver.o'], folder)
            run(['g++', '-std=c++17', 'renamed-driver.o', *rest,
                 str(ROOT / 'tests/cpp/array_ownership.cc'),
                 '-o', 'ownership-check'], folder)
            data = (folder / input_file).read_text() if input_file else None
            for failure in [None, 0, 1]:
                command = [str(folder / 'ownership-check')]
                if failure is not None:
                    command.append(str(failure))
                result = run(command, folder, data)
                if 'owned_arrays_remaining=0;' not in result.stderr:
                    raise RuntimeError(result.stderr)
                report['array_ownership'].append({
                    'assignment': slug, 'fail_after': failure,
                    'outstanding_arrays': 0, 'passed': True})
        print('Sanitizer samples, boundary regressions, and array ownership '
              'probes passed.', flush=True)
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(json.dumps(report, indent=2) + '\n')
    print(f"{len(report['lint'])} linted files; "
          f"{len(report['functional'])} supplied test targets; "
          f"{len(report['sanitizers'])} sanitizer scenarios; "
          f"{len(report['array_ownership'])} array ownership probes")


if __name__ == '__main__':
    main()
