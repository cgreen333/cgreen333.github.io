// Copyright 2026 chgreen
#include "./shortanswerquestion.h"
#include <iostream>
using std::cout;
using std::endl;

namespace csce240_program5 {

void ShortAnswerQuestion::Print(bool b) {
  cout << "Question: " << GetQuestion() << endl;
  if (b)
    cout << "Correct Answer: " << GetAnswer() << endl;
}
}
