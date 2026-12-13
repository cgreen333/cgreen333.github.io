// Copyright 2026 chgreen; reviewed version.
#include "./multiplechoicequestion.h"

#include <iostream>
#include <memory>
#include <string>
#include <utility>

namespace csce240_program5 {

MultipleChoiceQuestion::MultipleChoiceQuestion(std::string question, int count,
    const std::string* choices, const bool* correct)
    : Question(question), num_(0), sptr_(nullptr), bptr_(nullptr) {
  SetAnswerChoices(count, choices, correct);
}

MultipleChoiceQuestion::MultipleChoiceQuestion(
    const MultipleChoiceQuestion& other)
    : MultipleChoiceQuestion(other.GetQuestion(), other.num_,
                             other.sptr_.get(), other.bptr_.get()) {
}

MultipleChoiceQuestion& MultipleChoiceQuestion::operator=(
    const MultipleChoiceQuestion& other) {
  if (this != &other) {
    MultipleChoiceQuestion replacement(other);
    SetQuestion(replacement.GetQuestion());
    std::swap(num_, replacement.num_);
    sptr_.swap(replacement.sptr_);
    bptr_.swap(replacement.bptr_);
  }
  return *this;
}

MultipleChoiceQuestion::~MultipleChoiceQuestion() = default;

void MultipleChoiceQuestion::SetAnswerChoices(int count,
    const std::string* choices, const bool* correct) {
  const int size = count > 0 ? count : 0;
  std::unique_ptr<std::string[]> new_choices;
  std::unique_ptr<bool[]> new_correct;
  if (size > 0) {
    new_choices.reset(new std::string[size]);
    new_correct.reset(new bool[size]);
    for (int i = 0; i < size; ++i) {
      new_choices[i] = choices != nullptr ? choices[i] : "";
      new_correct[i] = correct != nullptr ? correct[i] : true;
    }
  }
  sptr_ = std::move(new_choices);
  bptr_ = std::move(new_correct);
  num_ = size;
}

void MultipleChoiceQuestion::Print(bool show_answers) {
  std::cout << "Question: " << GetQuestion() << std::endl;
  std::cout << "Answer Choices:" << std::endl;
  for (int i = 0; i < num_; ++i) {
    std::cout << sptr_[i];
    if (show_answers) {
      std::cout << (bptr_[i] ? " - correct" : " - incorrect");
    }
    std::cout << std::endl;
  }
}

}  // namespace csce240_program5
