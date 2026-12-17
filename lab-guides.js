/* Input help for the browser demos. */
window.LAB_GUIDES = {
  "java-queue": {
    "summary": "A robot follows commands from a queue.",
    "instructions": "Enter moves and optional obstacles. The robot starts at row 0, column 0.",
    "output": "Moves leave the queue in order. O is the robot; X is a wall. CRASH ends the run.",
    "tryThis": "Try U to hit the top edge.",
    "example": "",
    "fields": {
      "moves": "R = right, D = down, L = left, U = up. Commas separate 1–20 moves.",
      "walls": "row:column pairs, from 0 to 9. Up to 12 pairs; blank means no walls."
    }
  },
  "java-graph": {
    "summary": "Compare BFS and DFS on a directed graph.",
    "instructions": "Enter edges, a start vertex, and BFS or DFS. Vertices are numbered 0–6.",
    "output": "Printed numbers are the visit order. BFS uses a queue; DFS follows each path before returning.",
    "tryThis": "Try 0:1,0:2,1:3 with both traversals.",
    "example": "",
    "fields": {
      "edges": "1–25 from:to pairs. 0:1 adds an edge from 0 to 1, not the reverse.",
      "start": "Start at a vertex from 0 to 6.",
      "mode": "BFS visits nearby vertices first. DFS goes deeper first."
    }
  },
  "java-process": {
    "summary": "A first-in, first-out process queue.",
    "instructions": "Enter process names and durations. The demo adds them, then calls runNextProcess.",
    "output": "The first process is both current and queued in my original code. Durations do not count down here.",
    "tryThis": "Try A:3,B:1. A still comes first.",
    "example": "",
    "fields": {
      "jobs": "1–7 Name:duration pairs. Durations: 1–8 whole minutes. Names: up to 18 characters."
    }
  },
  "java-order": {
    "summary": "A min-heap chooses the next food order.",
    "instructions": "Enter customers and cooking times. All orders arrive at time 0.",
    "output": "The first order starts immediately. Waiting orders are picked by cooking time; the console shows finish times.",
    "tryThis": "Try Ada:3,Lin:5,Sam:1.",
    "example": "",
    "fields": {
      "jobs": "1–7 Name:minutes pairs. Times: whole numbers 1–8. Names: up to 18 characters."
    }
  },
  "java-sheep": {
    "summary": "A min-heap schedules sheep for shearing.",
    "instructions": "Enter names and shearing times. All sheep arrive at time 0.",
    "output": "After the first sheep finishes, shorter jobs go first. Equal times are ordered by name.",
    "tryThis": "Give Ash and Baa the same time.",
    "example": "",
    "fields": {
      "jobs": "1–7 Name:minutes pairs. Times: whole numbers 1–8. Names: up to 18 characters."
    }
  },
  "java-double": {
    "summary": "Add, traverse, and remove linked nodes.",
    "instructions": "Enter a list and a value to remove. Watch the links change.",
    "output": "All matching nodes are removed. The console prints the remaining values as doubles.",
    "tryThis": "Try 7,1,7,3 and remove 7.",
    "example": "",
    "fields": {
      "values": "1–10 comma-separated whole numbers, from −999 to 999.",
      "target": "Remove every occurrence of this whole number (−999 to 999)."
    }
  },
  "java-shapes": {
    "summary": "Store rectangles in a tree by area.",
    "instructions": "Enter rectangle dimensions. Smaller areas go left; larger areas go right.",
    "output": "In-order traversal prints areas from smallest to largest. Equal areas are kept only once.",
    "tryThis": "Try 4:3,2:2,5:4.",
    "example": "",
    "fields": {
      "values": "1–10 length:width pairs. Each dimension must be greater than 0 and at most 100."
    }
  },
  "java-games": {
    "summary": "Search game and console lists.",
    "instructions": "Enter game:console records, then search either field. Use * for all.",
    "output": "The console prints records matching both queries. Search ignores capitalization.",
    "tryThis": "Search zel with console *.",
    "example": "",
    "fields": {
      "records": "1–10 Game:console pairs, separated by commas. Up to 70 characters each, 600 total.",
      "query": "Part of a game name, or *. Up to 50 characters.",
      "console": "Part of a console name, or *. Up to 50 characters."
    }
  },
  "java-triangle": {
    "summary": "Draw a triangle with recursion.",
    "instructions": "Choose a starting width. Each call cuts out the middle and repeats on three smaller triangles.",
    "output": "Recursion stops at a width of 40 pixels. The console counts cutouts; the original program draws a window.",
    "tryThis": "Compare widths 80, 160, and 320.",
    "example": "",
    "fields": {
      "width": "A whole number from 40 to 600 pixels."
    }
  },
  "java-sort": {
    "summary": "Sort strings by their number of “sort” matches.",
    "instructions": "Separate strings with |. The demo counts “sort”, then uses merge sort.",
    "output": "Strings with fewer matches come first. Ties keep their original order; output is lowercase.",
    "tryThis": "Try sort first|sort second|hello.",
    "example": "",
    "fields": {
      "strings": "1–8 strings separated by |, up to 600 characters total. Matches do not overlap."
    }
  },
  "java-fruit": {
    "summary": "Store fruit in a binary search tree.",
    "instructions": "Enter fruit and weights, then choose a traversal.",
    "output": "In-order prints by weight. Preorder visits parents first; Postorder visits children first.",
    "tryThis": "Switch the same tree between traversals.",
    "example": "",
    "fields": {
      "values": "1–10 type:weight pairs. Types: apple, banana, orange, kiwi, tomato. Weights: greater than 0, up to 999.",
      "mode": "In-order: left, parent, right. Preorder: parent first. Postorder: parent last."
    }
  },
  "cpp-base": {
    "summary": "Convert several numbers and find the largest.",
    "instructions": "Enter value:base pairs. Each number can use a different base.",
    "output": "Each line is a decimal conversion. The final line names the largest entry; ties keep the first.",
    "tryThis": "Try 1011:2,77:8,-101:2. The largest is entry 2: 63.",
    "example": "",
    "fields": {
      "numbers": "1–8 value:base pairs, comma separated. Bases: 2–9. Values: up to nine digits, with an optional minus sign. Example: 1011:2,77:8."
    }
  },
  "cpp-prime": {
    "summary": "Find the closest prime.",
    "instructions": "Enter a whole number. The search checks candidates above and below it.",
    "output": "The return value is an offset: add it to your input to get the prime. Higher candidates win ties.",
    "tryThis": "Try 4: the result is +1, for prime 5.",
    "example": "",
    "fields": {
      "number": "A whole number from −100 to 500."
    }
  },
  "cpp-arrays": {
    "summary": "Remove values from an array.",
    "instructions": "Enter an array and the number to remove. Kept values move to the front.",
    "output": "The array stays the same length. −999 fills the unused slots.",
    "tryThis": "Try 1,2,1 and remove 1.",
    "example": "",
    "fields": {
      "values": "1–10 comma-separated whole numbers, from −999 to 999. −999 is also the empty-slot marker.",
      "target": "Remove every occurrence of this number (−999 to 999)."
    }
  },
  "cpp-height": {
    "summary": "Sort heights with different units.",
    "instructions": "Enter height:unit pairs. Copies are converted to feet for comparison.",
    "output": "The output is shortest to tallest, keeping the original units. Space doubles when the array fills.",
    "tryThis": "Use six heights to see capacity grow from 5 to 10.",
    "example": "",
    "fields": {
      "values": "1–10 value:unit pairs. Positive values up to 1000; units: feet, inches, meters, centimeters."
    }
  },
  "cpp-question": {
    "summary": "Copy and print different question types.",
    "instructions": "Enter a question, choices separated by |, and the correct choice’s index.",
    "output": "The copy keeps its own answer array when the original changes. Print calls use each question’s override.",
    "tryThis": "Set the correct index to 1 for the second choice.",
    "example": "",
    "fields": {
      "question": "A question of 1–150 characters.",
      "choices": "1–6 choices separated by |, up to 600 characters total. Indexes start at 0.",
      "correct": "Index of the correct choice: 0 is first, 1 is second, and so on."
    }
  },
  "cpp-anagram": {
    "summary": "Compare letter counts, ignoring nonletters.",
    "instructions": "Enter the arguments for IsAnagram and run the browser simulation.",
    "output": "Inspect the returned value or modified input.",
    "tryThis": "Try the default example or change the arguments.",
    "example": "Run to result to inspect the output.",
    "fields": {
      "first": "Enter first string.",
      "second": "Enter second string.",
      "capital": "Enter case sensitive (true/false)."
    }
  },
  "cpp-shift": {
    "summary": "Rotate an array using safe browser indexing; the original C++ reads past the end.",
    "instructions": "Enter the arguments for ShiftArray and run the browser simulation.",
    "output": "Inspect the returned value or modified input.",
    "tryThis": "Try the default example or change the arguments.",
    "example": "Run to result to inspect the output.",
    "fields": {
      "values": "Enter integers, comma separated.",
      "move": "Enter left shift (negative for right)."
    }
  },
  "cpp-replace": {
    "summary": "Replace matching characters if capacity permits.",
    "instructions": "Enter the arguments for Replace1With2 and run the browser simulation.",
    "output": "Inspect the returned value or modified input.",
    "tryThis": "Try the default example or change the arguments.",
    "example": "Run to result to inspect the output.",
    "fields": {
      "text": "Enter original string.",
      "size": "Enter buffer capacity including terminator.",
      "find": "Enter find character.",
      "r1": "Enter first replacement.",
      "r2": "Enter second replacement."
    }
  },
  "cpp-transpose": {
    "summary": "Transpose a 10 by 10 matrix.",
    "instructions": "Enter the arguments for SwapRowsAndColumns and run the browser simulation.",
    "output": "Inspect the returned value or modified input.",
    "tryThis": "Try the default example or change the arguments.",
    "example": "Run to result to inspect the output.",
    "fields": {
      "matrix": "Enter 10 rows separated by ;, columns by commas."
    }
  }
};
