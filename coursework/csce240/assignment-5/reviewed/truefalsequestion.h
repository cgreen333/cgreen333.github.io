// Copyright 2026 chgreen
// TrueFalseQuestion should be a child of the Question class
#ifndef TRUEFALSEQUESTION_H_
#define TRUEFALSEQUESTION_H_
#include <string>
using std::string;
#include "./question.h"
namespace csce240_program5 {
class TrueFalseQuestion : public Question {
 public:
  bool GetAnswer() { return answer_; }
  void SetAnswer(bool b) { answer_ = b; }
  explicit TrueFalseQuestion(string q = "True or False?", bool a = true)
: Question(q), answer_(a) {}
  void SetQuestion(string q) { Question::SetQuestion("True or False? " + q); }
  void Print(bool b = false) override;

 private:
  bool answer_;
};
}  // using namespace csce240_program5
// The class should have a private bool data member that holds whether the
// answer to the question is true or false. Add an accessor and mutator
// function for this data member

// Create an explicit constructor that allows the question and answer to be
// initialized when an object is instantiated. The question and answer
// parameters should have default arguments of "True or False?" and true,
// respectively.

// Redefine the SetQuestion function to add "True or False? " to the
// beginning of the question. For example t.SetQuestion("Gamecocks Win.");
// should Set the question for t to "True or False? Gamecocks Win."

// Add a virtual Print function (see the Question class for the prototype)
// This fuction should create 1 or 2 lines of output to the standard output
// device, using cout.
// The first line of output should be "Question: " followed by the value of
// the question data member.
// If the Print function's argument is true, it should output a second line
// that is "Correct Answer: " followed by "true" or "false" depending on the
// value of the private data member.
#endif  // TRUEFALSEQUESTION_H_
