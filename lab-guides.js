/* Plain-language guidance for the supported demo inputs, separate from original source. */
window.LAB_GUIDES = {
  'java-queue': {
    summary: 'Put movement commands in a line. The robot follows them in the order you entered them.',
    instructions: 'Enter moves separated by commas. Add obstacles if you want, then build the trace. The board starts at row 0, column 0 in the top-left corner.',
    tryThis: 'Try this: replace the moves with R,D to reach row 1, column 1. Try U to make the robot hit the top edge.',
    output: 'O is the robot and X is an obstacle. The queue holds moves that have not happened yet. CRASH means a move would leave the board or hit an obstacle.',
    example: 'With the example inputs, the robot moves right twice, then hits the obstacle at row 1, column 2.',
    fields: {
      moves: 'Use R = right, D = down, L = left, U = up. Example: R,R,D. Enter 1–20 moves.',
      walls: 'Use row:column, with both numbers from 0 to 9. Example: 1:2,3:3. Leave blank for no obstacles; at most 12 pairs.'
    }
  },
  'java-graph': {
    summary: 'Follow the connections between points in a graph. Compare how BFS and DFS choose the next point.',
    instructions: 'Enter directed connections, choose a starting point, and select BFS or DFS. The seven points are numbered 0 through 6.',
    tryThis: 'Try this: use edges 0:1,0:2,1:3. BFS visits 0,1,2,3; DFS visits 0,1,3,2.',
    output: 'Each printed number is a visited point. BFS visits nearby points first using a queue. DFS follows one path as far as it can before coming back. A 1 in the matrix means there is a connection from that row to that column.',
    example: 'With the example inputs and BFS, the visit order is 0 → 1 → 3 → 2 → 4 → 5 → 6.',
    fields: {
      edges: 'Use from:to pairs separated by commas. 0:1 means 0 can reach 1; it does not add the reverse connection. Enter 1–25 pairs using 0–6.',
      start: 'Enter one point number from 0 to 6. Only points reachable from here will be visited.',
      mode: 'BFS goes level by level. DFS goes deeper along each path first.'
    }
  },
  'java-process': {
    summary: 'Add processes to a queue, then ask the scheduler for the next one.',
    instructions: 'Give each process a name and a duration. The demo adds them in your order, then calls runNextProcess until the queue is empty.',
    tryThis: 'Try this: enter A:3,B:1. A still comes out before B because this is a first-in, first-out queue.',
    output: 'The console shows each process returned by the scheduler. The current-process box can also show the same object at the front of the queue: the original code enqueues the first process even after making it current. This demo does not count down durations.',
    example: 'With the example inputs, A is current first. Calls to runNextProcess then return A, B, C, and finally no process.',
    fields: { jobs: 'Use Name:duration pairs, such as A:3,B:2. Enter 1–7 processes, whole-number durations from 1 to 8, and names up to 18 characters.' }
  },
  'java-order': {
    summary: 'Finish the first food order, then choose the waiting order with the shortest cooking time.',
    instructions: 'Enter customer names and cooking times. Everyone arrives at time 0 in this demo. The first order starts immediately; the others wait in the heap.',
    tryThis: 'Try this: enter Ada:3,Lin:5,Sam:1. Ada starts first, but Sam is chosen before Lin afterward.',
    output: 'Each console line says when an order finishes. The heap keeps the smallest cooking time at the top. It does not interrupt an order that is already cooking.',
    example: 'The example finishes Ada, Sam, Mo, then Lin, taking 11 minutes in total.',
    fields: { jobs: 'Use Customer:minutes pairs, such as Ada:3,Lin:5,Sam:1. Enter 1–7 orders with whole-number times from 1 to 8; names can be up to 18 characters.' }
  },
  'java-sheep': {
    summary: 'Finish shearing one sheep, then pick the waiting sheep with the shortest shearing time.',
    instructions: 'Enter sheep names and shearing times. They all arrive at time 0. The first sheep starts immediately; waiting sheep go into the heap.',
    tryThis: 'Try this: give Ash and Baa the same time. The name is used to break the tie, so Ash comes first.',
    output: 'The console lists completed sheep and their finish times. The heap chooses shorter jobs first; equal times are ordered by name. The active sheep is allowed to finish.',
    example: 'The example finishes Cloud, Ash, Baa, then Woolly, taking 12 minutes.',
    fields: { jobs: 'Use Name:minutes pairs, such as Cloud:3,Baa:2,Ash:2. Enter 1–7 sheep, whole-number times from 1 to 8, and names up to 18 characters.' }
  },
  'java-double': {
    summary: 'Build a list whose nodes link both forward and backward, then remove a chosen value.',
    instructions: 'Enter a list of whole numbers and the value to remove. Watch the cursor move forward and backward before the matching nodes are removed.',
    tryThis: 'Try this: enter 7,1,7,3 and remove 7. Both matching nodes disappear, leaving 1 and 3.',
    output: 'The arrows show the links between nodes. Removing a node reconnects its neighbors. The console prints the values left in the list; .0 is Java’s way of displaying these double values.',
    example: 'The example removes 7 from 3,7,2,9 and prints 3.0, 2.0, and 9.0.',
    fields: { values: 'Enter 1–10 whole numbers separated by commas, each from −999 to 999. Example: 3,7,2,9.', target: 'Enter one whole number from −999 to 999. Every matching node is removed.' }
  },
  'java-shapes': {
    summary: 'Put rectangles into a search tree based on their area, then print them from smallest to largest.',
    instructions: 'Enter rectangle dimensions. Each rectangle’s area is length × width. Smaller areas go left in the tree and larger areas go right.',
    tryThis: 'Try this: enter 4:3,2:2,5:4. The areas are 12, 4, and 20; the console prints 4, 12, then 20.',
    output: 'A node shows its dimensions and area. The console gives the full rectangle descriptions in area order. Two rectangles with the same area compare equal here, so only one is kept.',
    example: 'The example prints rectangles with areas 4, 6, 9, 12, and 20, in that order.',
    fields: { values: 'Use length:width pairs, such as 4:3,2:2. Enter 1–10 rectangles; each dimension must be greater than 0 and at most 100. This demo uses rectangles from the larger shape assignment.' }
  },
  'java-games': {
    summary: 'Search a game collection by game name and console, walking through linked lists one record at a time.',
    instructions: 'Enter game and console pairs. Type part of a game or console name to search, or use * to accept everything in that field.',
    tryThis: 'Try this: keep the example collection, search for zel, and set the console query to *. Only Zelda Switch matches.',
    output: 'Each console line is a matching game and its console. Searches ignore upper/lowercase. The two lists move together so game names stay paired with the right consoles.',
    example: 'The example searches all names on PC and prints Stardew PC and Portal PC.',
    fields: { records: 'Use Game:console pairs separated by commas. Example: Portal:PC,Mario:Switch. Enter 1–10 pairs, at most 70 characters each and 600 total; avoid extra colons or commas inside names.', query: 'Enter part of a game name, or * for every game. Use 1–50 characters.', console: 'Enter part of a console name, such as PC or Switch, or * for every console. Use 1–50 characters.' }
  },
  'java-triangle': {
    summary: 'Draw a triangle, cut out its middle, then repeat the same steps on the three smaller triangles.',
    instructions: 'Choose the starting width. The recursive function stops when a smaller triangle is 40 pixels wide or less.',
    tryThis: 'Try this: compare widths 80, 160, and 320. Each larger example adds another level of smaller cutouts.',
    output: 'The picture is the main output; the original Java program draws a window rather than printing a result. The demo console reports the number of cutouts. The call stack shows which recursive triangle is being processed.',
    example: 'A width of 160 produces four cutouts. A width of 40 reaches the stopping rule immediately and produces none.',
    fields: { width: 'Enter one whole number from 40 to 600. Example: 160. Larger widths create more recursive calls.' }
  },
  'java-sort': {
    summary: 'Count how often “sort” appears in each string, then put strings with fewer matches first.',
    instructions: 'Separate strings with |. The program counts “sort” without caring about capitalization, then uses merge sort to order the strings by that count.',
    tryThis: 'Try this: enter sort first|sort second|hello. hello comes first, while the two tied strings stay in their original order.',
    output: 'A node label such as 2 · sort sort means the string contains two matches. The console prints the sorted strings in lowercase. Merge sort splits the list into smaller pieces and combines them in order.',
    example: 'The example prints hello, then sort, then sort sort, then sort sort sort.',
    fields: { strings: 'Enter 1–8 strings separated by |, not commas. Example: sort sort|hello|sort. Use at most 600 characters total. Matches do not overlap; all text is converted to lowercase.' }
  },
  'java-fruit': {
    summary: 'Build a search tree of fruit, ordered by weight, then choose how to walk through it.',
    instructions: 'Enter fruit types and weights, then choose a traversal. Smaller weights go left and larger weights go right. Equal weights are compared by fruit type.',
    tryThis: 'Try this: switch the example from In-order to Preorder. The same tree prints in a different order, starting at the root.',
    output: 'Each console line names one fruit and its weight. In-order prints lightest to heaviest. Preorder prints a parent before its children; Postorder prints children before their parent.',
    example: 'In-order on the example prints weights 2, 3, 5, 6, and 7.',
    fields: { values: 'Use type:weight pairs. Types: apple, banana, orange, kiwi, tomato. Enter 1–10 pairs, with weights greater than 0 and at most 999. Example: apple:5,kiwi:2.', mode: 'In-order = left, parent, right. Preorder = parent, left, right. Postorder = left, right, parent.' }
  },
  'cpp-base': {
    summary: 'Read a number written in another base and convert it to an ordinary base-10 number.',
    instructions: 'Enter the digits of a number and its base. The program reads digits from right to left, multiplying each by its place value.',
    tryThis: 'Try this: enter 1011 with base 2. It becomes 11 in base 10. Add a minus sign to get −11.',
    output: 'The first console line is the converted number. The summary says which input was largest; this demo supplies one input, so that input is always the largest. An invalid digit ends the conversion.',
    example: 'The example converts −1011 in base 2 to −11.',
    fields: { value: 'Enter up to nine digits, with an optional leading minus sign. Each digit must be smaller than the base. Example: 1011 for binary. Use a value from −999999999 to 999999999.', base: 'Enter a whole-number base from 2 to 9. Base 2 allows digits 0 and 1; base 8 allows digits 0 through 7.' }
  },
  'cpp-prime': {
    summary: 'Find the closest prime number by checking numbers just above and below the input.',
    instructions: 'Enter a whole number. The search moves outward one step at a time and tests whether each candidate has a divisor.',
    tryThis: 'Try this: enter 4. Both 3 and 5 are one step away, but the code checks above first and returns the offset +1 for 5.',
    output: 'The function returns an offset, not the prime itself. An offset of −1 means subtract 1 from your input. The demo console prints both the offset and the prime so you can see the relationship.',
    example: 'For 24, the function returns −1, because 24 − 1 = 23, the closest prime.',
    fields: { number: 'Enter one whole number from −100 to 500. Example: 24. A prime is a whole number greater than 1 with no divisors other than 1 and itself.' }
  },
  'cpp-arrays': {
    summary: 'Remove every copy of a value from an array by moving the remaining values to the front.',
    instructions: 'Enter whole numbers and the value to remove. One index reads the array while a second index marks where the next kept value should go.',
    tryThis: 'Try this: enter 1,2,1 and remove 1. The result is [2, −999, −999].',
    output: 'The array keeps its original number of slots. Kept values stay in their original order at the front; the code fills unused slots with −999. These markers are not extra kept values.',
    example: 'The example removes 3 and produces [7, 9, 2, −999, −999, −999].',
    fields: { values: 'Enter 1–10 whole numbers separated by commas, from −999 to 999. Example: 3,7,3,9,2,3. Avoid −999 if you want to distinguish data from the unused-slot marker.', target: 'Enter the whole-number value to remove, from −999 to 999. Every occurrence is removed.' }
  },
  'cpp-height': {
    summary: 'Sort heights from shortest to tallest, even when they use different measurement units.',
    instructions: 'Enter height values with their units. The program converts copies to feet for comparison while keeping each original value and unit in the array.',
    tryThis: 'Try this: use more than five heights. The array runs out of space and doubles its capacity before sorting.',
    output: 'The console prints the heights in order, keeping their original units. Highlighted pairs are being compared or swapped. Empty boxes represent allocated space that is not being used yet.',
    example: 'The example sorts from 1 meter to 2 meters. Six heights cause the capacity to grow from 5 to 10.',
    fields: { values: 'Use value:unit pairs, such as 6:feet,150:centimeters,2:meters. Units must be feet, inches, meters, or centimeters. Enter 1–10 pairs with positive values up to 1000.' }
  },
  'cpp-question': {
    summary: 'Use a shared question interface for three question types, and see why copied answer choices need their own storage.',
    instructions: 'Write a multiple-choice question, separate its choices with |, and enter the index of the correct choice. Indexes start at 0.',
    tryThis: 'Try this: make the second choice correct by entering 1. Watch the original choices change while the copied choices stay the same.',
    output: 'The console prints a true/false question, a short-answer question, then your copied multiple-choice question with correct/incorrect labels. Separate rows show that changing the original does not change the copy.',
    example: 'In the example, index 0 is Queue. The copy still prints Queue, Stack, and Tree after the original’s choices are replaced.',
    fields: { question: 'Enter a question using 1–150 characters.', choices: 'Enter 1–6 choices separated by |. Example: Queue|Stack|Tree. Use at most 600 characters total. Their indexes are 0, 1, 2, and so on.', correct: 'Enter a whole-number choice index. For three choices, valid indexes are 0, 1, and 2.' }
  }
};
