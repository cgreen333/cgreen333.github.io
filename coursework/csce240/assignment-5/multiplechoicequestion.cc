// Copyright 2026 chgreen
#include"multiplechoicequestion.h"
#include<iostream>
using std::endl;
using std::cout;
namespace csce240_program5 {
// Copy
MultipleChoiceQuestion::MultipleChoiceQuestion
(const MultipleChoiceQuestion& other)
: MultipleChoiceQuestion(other.GetQuestion(),
other.num_, other.sptr_, other.bptr_) {}

// Assignment
MultipleChoiceQuestion& MultipleChoiceQuestion::
operator=(const MultipleChoiceQuestion& other) {
  if (this != &other) {
    Question::SetQuestion(other.GetQuestion());
    delete[] sptr_;
    delete[] bptr_;
    num_ = other.num_;
    sptr_ = nullptr;
    bptr_ = nullptr;
    if (num_ > 0) {
      sptr_ = new string[num_];
      bptr_ = new bool[num_];
      for ( int i = 0; i < num_; ++i ) {
        sptr_[i] = other.sptr_[i];
        bptr_[i] = other.bptr_[i];
      }
    }
  }
  return *this;
}

// Destructor
MultipleChoiceQuestion::~MultipleChoiceQuestion() {
  delete[] sptr_;
  delete[] bptr_;
}
void MultipleChoiceQuestion::SetAnswerChoices
(int n, const string * s, const bool * b) {
  int num = n > 0 ? n : 0;
  string * choices = nullptr;
  bool * yes = nullptr;
  if (num > 0) {
    choices = new string[num];
    yes = new bool[num];
    for ( int i = 0; i < num; ++i ) {
      choices[i] = (s != nullptr) ? s[i] : "";
      yes[i] = (b != nullptr) ? b[i] : true;
    }
  }
  delete[] sptr_;
  delete[] bptr_;
  num_ = num;
  sptr_ = choices;
  bptr_ = yes;
}

void MultipleChoiceQuestion::Print(bool b) {
  cout << "Question: " << GetQuestion() << endl;
  cout << "Answer Choices:" << endl;
  for ( int i = 0; i < num_; ++i ) {
    cout << sptr_[i];
    if (b) {
      cout << (bptr_[i] ? " - correct" : " - incorrect");
    }
    cout << endl;
  }
}
}  // namespace csce240_program5
