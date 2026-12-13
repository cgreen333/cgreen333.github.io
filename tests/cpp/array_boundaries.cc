// Copyright 2026 Ceily Green portfolio verification tooling.
#include <cassert>
#include "./program3functions.h"

int main() {
  ShiftArray(nullptr, 0, 1);
  int one[] = {7};
  ShiftArray(one, 0, 9);
  ShiftArray(one, 1, -3);
  assert(one[0] == 7);
  int a[] = {1, 2, 3, 4};
  ShiftArray(a, 4, -1);
  assert(a[0] == 4 && a[1] == 1 && a[2] == 2 && a[3] == 3);
  ShiftArray(a, 4, 9);
  assert(a[0] == 1 && a[1] == 2 && a[2] == 3 && a[3] == 4);
  char unterminated[] = {'a', 'b'};
  assert(!Replace1With2(unterminated, 2, 'a', 'x', 'y'));
  assert(unterminated[0] == 'a' && unterminated[1] == 'b');
  char exact[4] = "ab";
  assert(Replace1With2(exact, 4, 'a', 'x', 'y'));
  assert(exact[0] == 'x' && exact[1] == 'y' && exact[2] == 'b');
  assert(!Replace1With2(nullptr, 0, 'a', 'x', 'y'));
  assert(!IsAnagram(nullptr, "a", false));
  return 0;
}
