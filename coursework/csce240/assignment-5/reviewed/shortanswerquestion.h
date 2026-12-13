// Copyright 2026 chgreen
// ShortAnswerQuestion should be a child of the Question class
#ifndef SHORTANSWERQUESTION_H_
#define SHORTANSWERQUESTION_H_
#include <string>
using std::string;
#include "./question.h"

namespace csce240_program5 {
class ShortAnswerQuestion : public Question {
 public:
  string GetAnswer() { return answer_; }
  void SetAnswer(string s) { answer_ = s; }
  explicit ShortAnswerQuestion(string q = "?", string a = "")
: Question(q), answer_(a) {}
  void Print(bool b = false) override;
 private:
  string answer_;
};
}  // namespace csce240_program5
#endif  // SHORTANSWERQUESTION_H_
// The class should have a private string data member that holds the correct
// answer to the question (can be any string). Add an accessor and mutator
// function for this data member.

// Create an explicit constructor that allows the question and answer to be
// initialized when instantiated. The question and answer parameters should
// have default arguments of "?" and "", respectively.

// Add a virtual Print function that implements the pure virtual Print
// function from the Question class.
// This fuction should create 1 or 2 lines of output to the standard output
// device, using cout.
// The first line of output should be "Question: " followed by the value of
// the question data member.
// If the Print function's argument is true, it should output a second line
// that is "Correct Answer: " followed by the value of the correct answer
// private data member.
