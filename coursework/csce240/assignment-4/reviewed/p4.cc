// Copyright 2026 - started by Hipp, reviewed from chgreen's completed version.
#include <iostream>
#include <limits>
#include <memory>
#include <string>
#include "./height.h"
#include "./p4functions.h"

int main() {
  int capacity = 5;
  int size = 0;
  std::unique_ptr<Height[]> heights(new Height[capacity]);
  double value;
  std::string unit;
  std::string another;

  while (std::cin >> value >> unit) {
    if (size == capacity) {
      if (capacity > std::numeric_limits<int>::max() / 2) {
        return 1;
      }
      const int new_capacity = capacity * 2;
      std::unique_ptr<Height[]> replacement(new Height[new_capacity]);
      for (int i = 0; i < size; ++i) {
        replacement[i] = heights[i];
      }
      heights.swap(replacement);
      capacity = new_capacity;
    }
    heights[size].SetValue(value);
    heights[size].SetUnits(unit);
    ++size;
    if (!(std::cin >> another) || another != "yes") {
      break;
    }
  }

  SortHeights(heights.get(), size);
  for (int i = 0; i < size; ++i) {
    std::cout << heights[i] << (i < size - 1 ? ", " : "");
  }
  std::cout << std::endl;
  return 0;
}
