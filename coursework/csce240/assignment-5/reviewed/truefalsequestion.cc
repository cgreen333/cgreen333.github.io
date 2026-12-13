// Copyright 2026 chgreen
#include <iostream>
#include "./truefalsequestion.h"
using std::cout;
using std::endl;
using std::cin;

namespace csce240_program5 {

void TrueFalseQuestion::Print(bool b) {
  cout << "Question: " << GetQuestion() << endl;
  if (b)
    cout << "Correct Answer: " <<(GetAnswer() ? "true" : "false") << endl;
}
}
