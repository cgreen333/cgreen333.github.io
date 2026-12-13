"""Companion to Lab 06, Example 4.2, recreated from its PDF export.

Requires SymPy, NumPy, and Matplotlib. This is not the original full notebook.
Run: python lab_06_companion.py
Optional chart: python lab_06_companion.py --plot integral-preview.svg
"""
import argparse
import sympy as sp
import numpy as np
import matplotlib.pyplot as plt


def calculate():
    x, b = sp.symbols('x b', real=True, positive=True)
    integrand = x * sp.exp(-x)
    finite = sp.integrate(integrand, (x, 0, b))
    result = sp.limit(finite, b, sp.oo)
    direct = sp.integrate(integrand, (x, 0, sp.oo))
    return {
        'Integral from 0 to b': finite,
        'Limit as b approaches infinity': result,
        'Direct improper integral': direct,
        'Result check (0 = match)': sp.simplify(result - direct),
    }


def plot(output_path):
    x = sp.symbols('x', real=True)
    function = sp.lambdify(x, x * sp.exp(-x), 'numpy')
    values = np.linspace(0, 10, 600)
    with plt.rc_context({
        'figure.facecolor': '#1e1e2e', 'axes.facecolor': '#1e1e2e',
        'axes.edgecolor': '#585b70', 'axes.labelcolor': '#bac2de',
        'text.color': '#cdd6f4', 'xtick.color': '#bac2de',
        'ytick.color': '#bac2de', 'grid.color': '#45475a',
        'font.family': 'DejaVu Sans', 'svg.fonttype': 'none',
    }):
        fig, ax = plt.subplots(figsize=(8, 3.6), layout='constrained')
        ax.plot(values, function(values), color='#f5c2e7', linewidth=2.3)
        ax.fill_between(values, function(values), color='#cba6f7', alpha=0.16)
        ax.set(xlabel='x', ylabel='x exp(-x)', xlim=(0, 10), ylim=(0, 0.41))
        ax.set_title('A finite area over an infinite interval', loc='left', pad=18)
        ax.spines[['top', 'right']].set_visible(False)
        ax.grid(alpha=0.35)
        fig.savefig(output_path, metadata={'Creator': 'Lab 06 companion example'})
        plt.close(fig)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--plot', help='Save a plot to this file instead of opening a window.')
    args = parser.parse_args()
    for label, value in calculate().items():
        print(f'{label}: {value}')
    if args.plot:
        plot(args.plot)
