// Copyright chgreen 2026
#ifndef PROGRAM3FUNCTIONS_H_
#define PROGRAM3FUNCTIONS_H_
#include "./p3compares.h"
void RemoveValues(int[], int size, int value);

void ShiftArray(int[], int size, int move);

bool IsAnagram(const char[], const char[], bool a = false);
bool Replace1With2(char[], int size, char find, char c1, char c2);

void SwapRowsAndColumns(int[kSquareSize][kSquareSize]);

#endif  // PROGRAM3FUNCTIONS_H_
