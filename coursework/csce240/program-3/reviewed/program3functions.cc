// Copyright 2026 chgreen
#include <algorithm>
#include <iostream>
#include "./program3functions.h"
#include "./p3compares.h"

void RemoveValues(int a[], int size, int value) {
  if (a == nullptr || size <= 0) {
    return;
  }
  int newNum = 0;
  for ( int i = 0; i < size; ++i ) {
    if ( a[i] != value ) {
      a[newNum] = a[i];
      newNum++;
    }
  }
  for ( int i = newNum; i < size; ++i ) {
    a[i] = -999;
  }
}

void ShiftArray(int a[], int size, int move) {
  if (a == nullptr || size <= 1) {
    return;
  }
  move %= size;
  if (move < 0) {
    move += size;
  }
  std::rotate(a, a + move, a + size);
}

bool IsAnagram(const char first[], const char second[], bool capital) {
  if (first == nullptr || second == nullptr) {
    return false;
  }
  int letters[52] = {0};
  int index;
  for ( int i = 0; first[i] != '\0'; i++ ) {
    if ( first[i] >= 'A' && first[i] <= 'Z' ) {
      index = first[i] - 'A';
      letters[index]++;
    } else if ( first[i] >= 'a' && first[i] <= 'z' ) {
      index = first[i] - 'a';
      if (capital) {
        index += 26;
      }
      letters[index]++;
    }
  }
  for ( int i = 0; second[i] != '\0'; i++ ) {
    if ( second[i] >= 'A' && second[i] <= 'Z' ) {
      index = second[i] - 'A';
      letters[index]--;
    } else if ( second[i] >= 'a' && second[i] <= 'z' ) {
      index = second[i] - 'a';
      if (capital) {
        index += 26;
    }
    letters[index]--;
    }
  }
  for ( int i = 0; i < 52; i++ ) {
    if ( letters[i] != 0 ) {
      return false;
    }
  }
  return true;
}
bool Replace1With2(char a[], int size, char find, char r1, char r2) {
  if (a == nullptr || size <= 0) {
    return false;
  }
  int length = 0;
  int found = 0;
  for ( int i = 0; i < size && a[i] != '\0'; i++ ) {
    length++;
    if ( a[i] == find )
      found++;
  }
  if (length == size || found > size - length - 1) {
    return false;
  }
  int index = length + found;
  a[index] = '\0';
  for ( int i = length - 1; i >= 0; i-- ) {
    if ( a[i] == find ) {
      a[--index] = r2;
      a[--index] = r1;
    } else {
      a[--index] = a[i];
    }
  }
  return true;
}
void SwapRowsAndColumns(int a[][kSquareSize]) {
  int temp;
  for ( int row = 0; row < kSquareSize; row++ ) {
    for ( int column = row + 1; column < kSquareSize; column++ ) {
      temp = a[row][column];
      a[row][column] = a[column][row];
      a[column][row] = temp;
    }
  }
}
