// Copyright 2026 chgreen
#ifndef MULTIPLECHOICEQUESTION_H_
#define MULTIPLECHOICEQUESTION_H_
#include<string>
using std::string;
#include"question.h"
namespace csce240_program5 {
// MultipleChoiceQuestion should be a child of the Question class
class MultipleChoiceQuestion : public Question {
 public:
// The class should have a private integer data member that holds the number
// of answer choices for the question. Add an accessor function
// for this data member. 1
  int GetNum() { return num_; }
// The class should have a private string pointer data member that holds the
// answer choices for the question. 1

// The class should have a private bool pointer data member that holds whether
// each of the answer choices for the question is correct or not. 1
// Create an explicit constructor that allows the question, the number of
// choices, the answer choices, and the answer correct/incorrect values to be
// initialized when the object is instantiated. The parameters should have
// default argments of "?", 0, nullptr, and nullptr, respectively.
// If all but the last two arguments are provided, make all of the answer
// choices the empty string "", and all of the correct/incorrect values true.
// If all but the last argument is provided, default all correct/incorrect
// values to true.
// The prototype is provided below
  explicit MultipleChoiceQuestion(string q = "?", int n = 0,
                                  const string * s = nullptr,
                                  const bool * b = nullptr)
  : Question(q), num_(n), sptr_(nullptr), bptr_(nullptr) {
    if ( num_ > 0 ) {
      sptr_ = new string[num_];
      bptr_ = new bool[num_];
      for ( int i = 0; i < num_; ++i ) {
        sptr_[i] = s != nullptr ? s[i] : "";
        bptr_[i] = b != nullptr ? b[i] : true;
      }
    }
  }
// Create a copy constructor (note: this is required since your class has
// pointers as data members)
  MultipleChoiceQuestion(const MultipleChoiceQuestion& other);
// Overload the assignment operator
  MultipleChoiceQuestion& operator=(const MultipleChoiceQuestion& other);
// Create a virtual destructor that frees up all dynamically allocated memory
  ~MultipleChoiceQuestion() override;
// Add a SetAnswerChoices function that sets the number of choices, the values
// of the answer choices, and the answer correct/incorrect values. This function
// will dynamically allocate and deallocate memory for the data members, as
// necessary. The prototype is provided below
  void SetAnswerChoices(int, const string *, const bool *);

  void Print(bool b = false) override;
// Add a virtual Print function to override the pure virtual Print function
// added to the Question class
// This fuction should send output to the standard output device, using cout.
// The first line of output should be "Question: " followed by the value of
// the question data member.
// The next line of output should be "Answer Choices:"
// The following lines should print each answer a separate line.
// If the Print function's argument is true, each answer choice should be
// followed by " - correct" or " - incorrect"
 private:
  int num_;
  string * sptr_;
  bool * bptr_;
};
}  // namespace csce240_program5
#endif
