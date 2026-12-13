// Copyright chgreen 2026
#include "./program2functions.h"
#include <cstdint>
#include <iostream>
int ToClosestPrime(int number) {
  for (int distance = 0; ; ++distance) {
    int above = number + distance;
    bool above_prime = above >= 2;
    for (int divisor = 2; divisor <= above / divisor; ++divisor) {
      if (above % divisor == 0) {
        above_prime = false;
      }
    }
    if (above_prime) {
      return distance;
    }
    int below = number - distance;
    bool below_prime = below >= 2;
    for (int divisor = 2; divisor <= below / divisor; ++divisor) {
      if (below % divisor == 0) {
      below_prime = false;
      }
    }
  if (below_prime) {
    return -distance;
    }
  }
}

void PrintPrimesBetween(int lower, int upper, bool include_bounds) {
  if (!include_bounds) {
    ++lower;
    --upper;
  }
  bool first_prime = true;
  for (int number = lower; number <= upper; ++number) {
    bool prime = number >= 2;
    for (int divisor = 2; divisor <= number / divisor; ++divisor) {
      if (number % divisor == 0) {
        prime = false;
      }
    }
    if (prime) {
      if (!first_prime) {
        std::cout << ", ";
      }
      std::cout << number;
      first_prime = false;
    }
  }
}
int LargestPrimeSequence(int number) {
  int digits[10];
  int digit_count = 0;
  int64_t magnitude = number;
  if (magnitude < 0) {
    magnitude = -magnitude;
  }
  do {
    digits[digit_count] = magnitude % 10;
    magnitude /= 10;
    ++digit_count;
  } while (magnitude > 0);
  int largest_prime = -1;
  for (int start = digit_count - 1; start >= 0; --start) {
    int64_t sequence = 0;
    for (int end = start; end >= 0; --end) {
      sequence = sequence * 10 + digits[end];
      bool prime = true;
      if (sequence < 2) {
        prime = false;
      }
      for (int divisor = 2; divisor <= sequence / divisor; ++divisor) {
        if (sequence % divisor == 0) {
          prime = false;
        }
      }
      if (prime && sequence > largest_prime) {
        largest_prime = sequence;
      }
    }
  }
  return largest_prime;
}
void PrintAsDollarsAndCents(int cents) {
  std::cout << '$' << cents / 100 << '.';
  if (cents % 100 < 10) {
    std::cout << '0';
  }
  std::cout << cents % 100;
}
bool MakePurchase(int cost, int& twenties, int& tens,
int& fives, int& ones, int& quarters, int& dimes, int& nickels, int& pennies) {
  const int values[8] = {2000, 1000, 500, 100, 25, 10, 5, 1};
  int money[8] = {twenties, tens, fives,
ones, quarters, dimes, nickels, pennies};
  int total = 0;
  for (int index = 0; index < 8; ++index) {
    total += money[index] * values[index];
  }
  if (cost < 0 || total < cost) {
    return false;
  }
  int best_used[8] = {0};
  int best_paid = 0;
  int best_count = 0;
  int remaining = cost;
  for (int index = 0; index < 8 && remaining > 0; ++index) {
    int needed = (remaining + values[index] - 1) / values[index];
    int count = money[index] < needed ? money[index] : needed;
    best_used[index] = count;
    best_paid += count * values[index];
    best_count += count;
    remaining -= count * values[index];
  }
  if (remaining > 0) {
    return false;
  }
  int used[8] = {0};
  auto find_best = [&](auto&& find_best, int index,
int paid, int item_count) -> void {
    if (item_count > best_count || paid > cost + 1999) {
      return;
    }
    if (index == 8) {
      if (paid < cost) {
        return;
      }
      bool better = item_count < best_count ||
(item_count == best_count && paid < best_paid);
      if (item_count == best_count && paid == best_paid) {
        for (int place = 0; place < 8; ++place) {
          if (used[place] != best_used[place]) {
            better = used[place] < best_used[place];
            break;
          }
        }
      }
      if (better) {
        best_count = item_count;
        best_paid = paid;
        for (int place = 0; place < 8; ++place) {
          best_used[place] = used[place];
        }
      }
      return;
    }

    int maximum = money[index];
    int value_left = cost + 1999 - paid;
    if (maximum > value_left / values[index]) {
      maximum = value_left / values[index];
    }
    if (maximum > best_count - item_count) {
      maximum = best_count - item_count;
    }
    for (int count = 0; count <= maximum; ++count) {
      used[index] = count;
      find_best(find_best, index + 1, paid + count * values[index],
                item_count + count);
    }
    used[index] = 0;
  };
  find_best(find_best, 0, 0, 0);

  for (int index = 0; index < 8; ++index) {
    money[index] -= best_used[index];
  }
  int change = best_paid - cost;
  for (int index = 0; index < 8; ++index) {
    money[index] += change / values[index];
    change %= values[index];
  }

  twenties = money[0];
  tens = money[1];
  fives = money[2];
  ones = money[3];
  quarters = money[4];
  dimes = money[5];
  nickels = money[6];
  pennies = money[7];
  return true;
}
