// Copyright 2026 chgreen
#include"height.h"
#include<iostream>
#include<string>
using std::string;
using std::ostream;

ostream& operator << (ostream& whereto, const Height& right) {
  whereto << right.value_ << " " << right.units_;
  return whereto;
}

bool Height::operator <= (Height right) const {
  right.ConvertUnits(units_);
  return value_ <= right.value_;
}

bool Height::operator > (Height right) const {
  right.ConvertUnits(units_);
  return value_ > right.value_;
}

Height::Height(double value, string unit) : value_(0), units_("feet") {
  SetValue(value);
  SetUnits(unit);
}

void Height::SetValue(double value) {
  if ( value > 0 )
  this->value_ = value;
}

double Height::GetValue() const {
  return this->value_;
}

string Height::GetUnits() const {
  return this->units_;
}

void Height::ConvertUnits(string unit) {
  if ( unit[0] == 'f' ) {
    if ( this->units_[0] == 'm' ) {
      this->value_ = this->value_ / .3048;
    }
    if ( this->units_[0] == 'i' ) {
      this->value_ = this->value_ / 12;
    }
    if ( this->units_[0] == 'c' ) {
      this->value_ = this->value_ / 30.48;
    }
  }
  if ( unit[0] == 'm' ) {
    if ( this->units_[0] == 'f' ) {
      this->value_ = this->value_ / 3.281;
    }
    if ( this->units_[0] == 'i' ) {
      this->value_ = this->value_ / 39.3701;
    }
    if ( this->units_[0] == 'c' ) {
      this->value_ = this->value_ / 100;
    }
  }
  if ( unit[0] == 'i' ) {
    if ( units_[0] == 'f' ) {
      this->value_ = this->value_ * 12;
    }
    if ( units_[0] == 'c' ) {
      this->value_ = this->value_ / 2.54;
    }
    if ( units_[0] == 'm' ) {
      this->value_ = this->value_ / .0254;
    }
  }
  if ( unit[0] == 'c' ) {
    if ( units_[0] == 'f' ) {
      this->value_ = this->value_ * 30.48;
    }
    if ( units_[0] == 'i' ) {
      this->value_ = this->value_ * 2.54;
    }
    if ( units_[0] == 'm' ) {
      this->value_ = this->value_ * 100;
    }
  }
  SetUnits(unit);
}


void Height::SetUnits(string unit) {
  if ( unit[0] == 'f' )
    this->units_ = "feet";
  if ( unit[0] == 'm' )
    this->units_ = "meters";
  if ( unit[0] == 'i' )
    this->units_ = "inches";
  if ( unit[0] == 'c' )
    this->units_ = "centimeters";
}
