"""Runnable companion to Lab 03, Example 2, recreated from its PDF export.

This is a small verified example, not the original notebook's complete source.
Requires SymPy. Run: python lab_03_companion.py
"""
import sympy as sp


def calculate():
    x, u = sp.symbols('x u', real=True)
    integrand = 2*x/(x**2 + 5)**4
    substitution = x**2 + 5
    du_dx = sp.diff(substitution, x)
    transformed = sp.simplify(integrand / du_dx).subs(substitution, u)
    in_u = sp.integrate(transformed, u)
    answer = in_u.subs(u, substitution)
    check = sp.simplify(sp.diff(answer, x) - integrand)
    return {
        'du/dx': du_dx,
        'Integrand in u': transformed,
        'Antiderivative (add C)': answer,
        'Derivative check (0 = match)': check,
    }


if __name__ == '__main__':
    for label, value in calculate().items():
        print(f'{label}: {value}')
