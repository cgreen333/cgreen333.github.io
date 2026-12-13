// TrueFalseQuestion should be a child of the Question class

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
