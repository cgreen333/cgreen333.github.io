"""Runnable companion to Lab 04, Example 4.1, recreated from its PDF export.

This is a small verified example, not the original notebook's complete source.
Requires SymPy. Run: python lab_04_companion.py
"""
import sympy as sp


def calculate():
    x = sp.symbols('x', real=True)
    integrand = (7*x + 4)/(x**2 - x - 6)
    denominator = sp.factor(sp.denom(integrand))
    fractions = sp.apart(integrand, x)
    answer = sp.integrate(integrand, x)
    check = sp.simplify(sp.diff(answer, x) - integrand)
    return {
        'Factored denominator': denominator,
        'Partial fractions': fractions,
        'Antiderivative (add C)': answer,
        'Derivative check (0 = match)': check,
    }


if __name__ == '__main__':
    for label, value in calculate().items():
        print(f'{label}: {value}')
