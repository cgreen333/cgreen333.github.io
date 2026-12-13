// Copyright 2026 chgreen; reviewed version.
#include "./p4functions.h"

#include <algorithm>

void SortHeights(Height* heights, int size) {
  if (heights == nullptr || size < 2) {
    return;
  }
  std::stable_sort(heights, heights + size, [](Height left, Height right) {
    left.ConvertUnits("feet");
    right.ConvertUnits("feet");
    return left.GetValue() < right.GetValue();
  });
}
