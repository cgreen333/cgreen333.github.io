// Copyright 2026 chgreen
#include"p4functions.h"
#include<iostream>
#include<string>
#include"height.h"
using std::string;


void SortHeights(Height* ptr, int num) {
/*
  for ( int i = 0; i < num; ++i ) {
    (ptr+i)->ConvertUnits("feet");
  }
*/
  for ( int i = 0; i < num - 1; ++i ) {
    for ( int j = 0; j < num - 1 - i; ++j ) {
      Height a = *(ptr + j);
      Height b = *(ptr + j + 1);
      a.ConvertUnits("feet");
      b.ConvertUnits("feet");
      if (a.GetValue() > b.GetValue()) {
        Height temp = *(ptr+j);
        *(ptr+j) = *(ptr+j+1);
        *(ptr+j+1) = temp;
      }
    }
  }
}
// implement the SortHeights function (whose prototype is in p4functions.h)
// in this file
