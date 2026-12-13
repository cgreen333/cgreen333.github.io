// Copyright chgreen 2026
#ifndef PROGRAM2FUNCTIONS_H_
#define PROGRAM2FUNCTIONS_H_

int ToClosestPrime(int number);
void PrintPrimesBetween(int lower, int upper, bool include_bounds = false);
int LargestPrimeSequence(int number);
void PrintAsDollarsAndCents(int cents);
bool MakePurchase(int cost, int& twenties, int& tens,
int& fives, int& ones, int& quarters, int& dimes, int& nickels, int& pennies);

#endif  // PROGRAM2FUNCTIONS_H_
