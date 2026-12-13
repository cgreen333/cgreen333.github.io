// Copyright 2026 chgreen
#include <iostream>

using std::cout;
using std::cin;
using std::endl;
int main() {
  int value, base;
  int count = 0;
  int largestNum = 0;
  int largestBase = 0;
  char choice;
  do {
    cin >> value >> base >> choice;
    if ( base < 2 || base > 9 ) {
      cout << "Base Not Accepted" << endl;
      return 0;
    }
    int checkValue = value;
    int decimal = 0;
    int i = 1;
    bool negative = false;

    if ( checkValue < 0 ) {
      negative = true;
    }
    while ( checkValue != 0 ) {
      int digit = checkValue % 10;
      if (digit < 0) {
        digit = -digit;
      }

      if ( digit >= base ) {
        cout << "Invalid Digit(s) in Number" << endl;
        return 0;
      }
      decimal = decimal + digit * i;
      if (checkValue / 10 != 0) {
        i = i * base;
      }
      checkValue = checkValue / 10;
    }

    if ( negative )
      decimal = decimal * -1;
    cout << decimal << endl;
    count++;


    if ( count == 1 || decimal > largestNum ) {
      largestNum = decimal;
      largestBase = count;
    }
  } while ( choice == 'y');

  if ( largestBase == 1 )
    cout << "Of the " << count << " values input, the " << largestBase <<
"st value entered " << "(" << largestNum << ")" << " was the largest" << endl;
  else if ( largestBase == 2 )
    cout << "Of the " << count << " values input, the " << largestBase <<
"nd value entered " << "(" << largestNum << ")" << " was the largest" << endl;
  else if ( largestBase == 3 )
    cout << "Of the " << count << " values input, the " << largestBase <<
"rd value entered " << "(" << largestNum << ")" << " was the largest" << endl;
  else
    cout << "Of the " << count << " values input, the " << largestBase <<
"th value entered " << "(" << largestNum << ")" << " was the largest" << endl;
  return 0;
}
