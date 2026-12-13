// Copyright 2026 chgreen; reviewed version.
#ifndef MULTIPLECHOICEQUESTION_H_
#define MULTIPLECHOICEQUESTION_H_

#include <memory>
#include <string>
#include "./question.h"

namespace csce240_program5 {

class MultipleChoiceQuestion : public Question {
 public:
  int GetNum() const { return num_; }
  explicit MultipleChoiceQuestion(std::string question = "?", int count = 0,
                                  const std::string* choices = nullptr,
                                  const bool* correct = nullptr);
  MultipleChoiceQuestion(const MultipleChoiceQuestion& other);
  MultipleChoiceQuestion& operator=(const MultipleChoiceQuestion& other);
  ~MultipleChoiceQuestion() override;
  void SetAnswerChoices(int count, const std::string* choices,
                        const bool* correct);
  void Print(bool show_answers = false) override;

 private:
  int num_;
  std::unique_ptr<std::string[]> sptr_;
  std::unique_ptr<bool[]> bptr_;
};

}  // namespace csce240_program5
#endif  // MULTIPLECHOICEQUESTION_H_
