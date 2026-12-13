// Copyright 2026 chgreen; reviewed version.
#include "./height.h"

#include <cmath>
#include <iostream>
#include <string>

ostream& operator<<(ostream& output, const Height& height) {
  output << height.value_ << " " << height.units_;
  return output;
}

bool Height::operator<=(Height right) const {
  right.ConvertUnits(units_);
  return value_ <= right.value_;
}

bool Height::operator>(Height right) const {
  right.ConvertUnits(units_);
  return value_ > right.value_;
}

Height::Height(double value, string unit) : value_(0), units_("feet") {
  SetValue(value);
  SetUnits(unit);
}

void Height::SetValue(double value) {
  if (value >= 0 && std::isfinite(value)) {
    value_ = value;
  }
}

double Height::GetValue() const {
  return value_;
}

string Height::GetUnits() const {
  return units_;
}

void Height::ConvertUnits(string unit) {
  if (unit != "feet" && unit != "meters" && unit != "inches" &&
      unit != "centimeters") {
    return;
  }
  if (unit == units_) {
    return;
  }
  if (units_ == "feet" && unit == "inches") {
    value_ *= 12;
    units_ = unit;
    return;
  }
  if (units_ == "inches" && unit == "feet") {
    value_ /= 12;
    units_ = unit;
    return;
  }
  double meters = value_;
  if (units_ == "feet") meters *= 0.3048;
  if (units_ == "inches") meters *= 0.0254;
  if (units_ == "centimeters") meters /= 100;
  if (unit == "feet") meters /= 0.3048;
  if (unit == "inches") meters /= 0.0254;
  if (unit == "centimeters") meters *= 100;
  value_ = meters;
  units_ = unit;
}

void Height::SetUnits(string unit) {
  if (unit == "feet" || unit == "meters" || unit == "inches" ||
      unit == "centimeters") {
    units_ = unit;
  }
}
