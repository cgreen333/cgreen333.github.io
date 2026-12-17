/* Guided, source-mapped simulations. Original Java/C++ is never evaluated here. */
(function (global) {
  'use strict';
  const copy = value => JSON.parse(JSON.stringify(value));
  const javaDouble = n => Number.isInteger(n) ? `${n}.0` : String(n);
  const compareText = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  function integer(value, min, max, label) {
    if (!/^-?\d+$/.test(String(value).trim())) throw Error(`${label} must be an integer.`);
    const n = Number(value);
    if (!Number.isSafeInteger(n) || n < min || n > max) throw Error(`${label} must be between ${min} and ${max}.`);
    return n;
  }
  function items(value, max = 10, separator = ',') {
    if (String(value).length > 600) throw Error('Keep the input under 600 characters.');
    const result = String(value).split(separator).map(s => s.trim()).filter(Boolean);
    if (!result.length || result.length > max) throw Error(`Enter 1–${max} items.`);
    return result;
  }
  function numbers(value) { return items(value).map(s => integer(s, -999, 999, 'Each number')); }
  function jobs(value) {
    return items(value, 7).map(pair => {
      const fields = pair.split(':');
      if (fields.length !== 2 || !fields[0].trim() || fields[0].length > 18) throw Error('Use Name:minutes pairs, with names up to 18 characters.');
      return { name: fields[0].trim(), time: integer(fields[1], 1, 8, 'Duration'), left: Number(fields[1]), arrival: 0 };
    });
  }
  function trace(demo) {
    const frames = [], output = [];
    function step(file, needle, vars = {}, visual = {}, note = '', out, stack = [], nth = 0) {
      let filename = null, line = 0;
      if (file) {
        filename = Object.keys(demo.files).find(k => k === file) || Object.keys(demo.files).find(k => k.startsWith(file));
        if (!filename) throw Error(`Trace source missing: ${file}`);
        const matches = demo.files[filename].code.split(/\r?\n/).map((s, i) => s.includes(needle) ? i + 1 : 0).filter(Boolean);
        line = matches[nth];
        if (!line) throw Error(`Trace statement missing: ${filename}: ${needle}`);
      }
      if (out !== undefined) output.push(String(out));
      if (frames.length >= 2200) throw Error('This input creates too many steps. Try fewer items.');
      frames.push(copy({ file: filename, line, vars, visual, note, output, stack }));
    }
    step(null, '', {}, { type: 'array', values: [] }, 'Ready. Press Step to start.');
    return { step, frames, finish(result) { return { frames, result }; } };
  }
  function base(d, input) {
    const t = trace(d);
    const raw = String(input.numbers || '').trim();
    const pairs = raw.split(',').map(value => value.trim());
    if (!raw || raw.length > 600 || pairs.length > 8 || pairs.some(p => !p)) {
      throw Error('Enter 1–8 value:base pairs, separated by commas.');
    }
    const records = pairs.map(pair => {
      const fields = pair.split(':');
      if (fields.length !== 2) throw Error('Use value:base, for example 1011:2,77:8.');
      return {
        value: integer(fields[0], -999999999, 999999999, 'Value'),
        base: integer(fields[1], -100, 100, 'Base'),
      };
    });
    const converted = [];
    let count = 0, largestNum = 0, largestBase = 0;
    let value = 0, radix = 2, choice = 'n', currentRecord = 0;
    let checkValue = 0, decimal = 0, i = 1, negative = false;
    const vars = () => ({ value, base: radix, choice, checkValue, decimal, i,
      negative, count, largestNum, largestBase });
    const visual = () => ({ type: 'rows', rows: [
      { label: 'inputs: value (base)', values: records.map(r => `${r.value} (${r.base})`), active: [currentRecord] },
      { label: 'digits: right to left', values: String(Math.abs(value)).split('') },
      { label: 'converted to decimal', values: converted, active: largestBase ? [largestBase - 1] : [] },
      { label: 'largest so far', values: largestBase ? [`#${largestBase}: ${largestNum}`] : [] },
    ], caption: 'The first occurrence wins a tie.' });
    const result = (complete, error) => ({ values: [...converted], count,
      largest: largestBase ? largestNum : null,
      position: largestBase || null, complete, ...(error ? { error } : {}) });
    for (let record = 0; record < records.length; record++) {
      currentRecord = record;
      value = records[record].value;
      radix = records[record].base;
      choice = record < records.length - 1 ? 'y' : 'n';
      t.step('program1.cc', 'cin >> value', vars(), visual(),
        `Read entry ${record + 1}. choice = ${choice}.`);
      if (radix < 2 || radix > 9) {
        t.step('program1.cc', 'cout << "Base Not Accepted"', vars(), visual(),
          'The base must be 2–9. The program exits here.', 'Base Not Accepted');
        return t.finish(result(false, 'base'));
      }
      checkValue = value; decimal = 0; i = 1; negative = false;
      if (checkValue < 0) {
        negative = true; checkValue *= -1;
        t.step('program1.cc', 'checkValue = checkValue * -1;', vars(), visual(),
          'Convert the magnitude, then restore its sign.');
      }
      while (checkValue > 0) {
        const digit = checkValue % 10;
        t.step('program1.cc', 'int digit =', { ...vars(), digit }, visual(),
          'Take the rightmost digit.');
        if (digit >= radix) {
          t.step('program1.cc', 'cout << "Invalid Digit', { ...vars(), digit },
            visual(), 'This digit is outside the base. The program exits here.',
            'Invalid Digit(s) in Number');
          return t.finish(result(false, 'digit'));
        }
        decimal += digit * i;
        t.step('program1.cc', 'decimal = decimal +', { ...vars(), digit }, visual(),
          `Add ${digit} × ${i}.`);
        i *= radix;
        t.step('program1.cc', 'i = i * base;', vars(), visual(),
          'Move to the next place value.');
        checkValue = Math.trunc(checkValue / 10);
        t.step('program1.cc', 'checkValue = checkValue / 10;', vars(), visual(),
          'Drop the digit just processed.');
      }
      if (negative) {
        decimal *= -1;
        t.step('program1.cc', 'decimal = decimal * -1;', vars(), visual(),
          'Restore the negative sign.');
      }
      converted.push(decimal);
      t.step('program1.cc', 'cout << decimal << endl;', vars(), visual(),
        `Entry ${record + 1} converts to ${decimal}.`, decimal);
      count++;
      t.step('program1.cc', 'count++;', vars(), visual(), 'Count this conversion.');
      const replace = count === 1 || decimal > largestNum;
      t.step('program1.cc', 'if ( count == 1 || decimal > largestNum )',
        vars(), visual(), replace ? 'Save a new maximum.' :
          decimal === largestNum ? 'Tie: keep the earlier entry.' : 'Keep the current maximum.');
      if (replace) {
        largestNum = decimal; largestBase = count;
        t.step('program1.cc', 'largestBase = count;', vars(), visual(),
          `Largest so far: entry ${largestBase}, value ${largestNum}.`);
      }
      t.step('program1.cc', "} while ( choice == 'y');", vars(), visual(),
        choice === 'y' ? 'Continue with the next entry.' : 'No more entries.');
    }
    const ordinal = largestBase === 1 ? 'st' : largestBase === 2 ? 'nd' :
      largestBase === 3 ? 'rd' : 'th';
    const summary = `Of the ${count} values input, the ${largestBase}${ordinal} value entered (${largestNum}) was the largest`;
    t.step('program1.cc', 'cout << "Of the "', vars(), visual(),
      `Entry ${largestBase} has the largest decimal value.`, summary, [],
      Math.min(largestBase - 1, 3));
    return t.finish(result(true));
  }
  function prime(d, input) {
    const t = trace(d), number = integer(input.number, -100, 500, 'Number');
    for (let distance = 0; distance < 1000; distance++) {
      t.step('program2functions.cc', 'for (int distance', { number, distance }, { type: 'array', values: [number - distance, number, number + distance], caption: 'Below · input · above' }, 'Search one distance at a time. Higher candidate is checked first.');
      for (const side of ['above', 'below']) {
        const candidate = number + (side === 'above' ? distance : -distance); let isPrime = candidate >= 2;
        t.step('program2functions.cc', `bool ${side}_prime`, { number, distance, [side]: candidate, [`${side}_prime`]: isPrime }, { type: 'array', values: [candidate], caption: 'Candidate' }, 'Integers below 2 are not prime.');
        for (let divisor = 2; divisor <= Math.trunc(candidate / divisor); divisor++) {
          if (candidate % divisor === 0) isPrime = false;
          t.step('program2functions.cc', `if (${side} % divisor`, { number, distance, [side]: candidate, divisor, remainder: candidate % divisor, [`${side}_prime`]: isPrime }, { type: 'array', values: [candidate, divisor, candidate % divisor], caption: 'Candidate · divisor · remainder' }, 'Try divisors through the square root; this source continues even after finding a divisor.');
        }
        if (isPrime) {
          const delta = side === 'above' ? distance : -distance;
          t.step('program2functions.cc', side === 'above' ? 'return distance;' : 'return -distance;', { number, distance, result: delta, closestPrime: candidate }, { type: 'array', values: [number, delta, candidate], caption: 'Input · returned offset · closest prime' }, 'The function returns an offset. The demo driver displays the returned value.');
          t.step(null, '', { result: delta }, { type: 'array', values: [candidate] }, 'Demo driver output, not a print statement in this function.', `ToClosestPrime(${number}) returned ${delta}; closest prime = ${candidate}`);
          return t.finish({ offset: delta, prime: candidate });
        }
      }
    }
    throw Error('Search limit reached.');
  }
  function arrays(d, input) {
    const t = trace(d), a = numbers(input.values), value = integer(input.target, -999, 999, 'Target'); let newNum = 0;
    const v = active => ({ type: 'array', values: a, active: [active], caption: 'In-place array · −999 marks the unused suffix' });
    for (let i = 0; i < a.length; i++) {
      t.step('program3functions.cc', 'if ( a[i] != value )', { i, newNum, value, 'a[i]': a[i] }, v(i), a[i] === value ? 'Skip a matching value.' : 'Keep this value.');
      if (a[i] !== value) {
        a[newNum] = a[i]; t.step('program3functions.cc', 'a[newNum] = a[i];', { i, newNum, value }, v(newNum), 'Copy the survivor into the compacted prefix.');
        newNum++; t.step('program3functions.cc', 'newNum++;', { i, newNum, value }, v(i), 'Advance the write index.');
      }
    }
    for (let i = newNum; i < a.length; i++) { a[i] = -999; t.step('program3functions.cc', 'a[i] = -999;', { i, newNum, value }, v(i), 'Fill an unused slot with the sentinel.'); }
    t.step(null, '', { newNum, size: a.length }, v(-1), 'The demo driver prints the array; RemoveValues itself does not print.', `[${a.join(', ')}]`);
    return t.finish(a);
  }
  function height(d, input) {
    const t = trace(d), allowed = ['feet','inches','meters','centimeters'];
    const values = items(input.values).map(s => { const [n, unit, extra] = s.split(':'); const value = Number(n); if (extra || !Number.isFinite(value) || value <= 0 || value > 1000 || !allowed.includes(unit)) throw Error('Use positive value:unit pairs with feet, inches, meters, or centimeters.'); return { value, unit }; });
    let capacity = 5; const a = [];
    const feet = h => h.value / ({ feet: 1, meters: .3048, inches: 12, centimeters: 30.48 }[h.unit]);
    const v = active => ({ type: 'array', values: a.map(h => `${h.value} ${h.unit}`), capacity, active, caption: 'Dynamic Height array · original units retained' });
    for (const h of values) {
      if (a.length === capacity) { capacity *= 2; t.step('p4.cc', 'current_size = current_size * 2;', { current_size: capacity, current_position: a.length }, v([]), 'Capacity doubles; the source then allocates, copies, and releases the old block.'); t.step('p4.cc', 'delete[] ptr;', { current_size: capacity, current_position: a.length }, v([]), 'The old array is released after copying its Height objects.'); }
      a.push(h); t.step('p4.cc', 'ptr[current_position].SetUnits(height_unit);', { current_size: capacity, current_position: a.length - 1, height_value: h.value, height_unit: h.unit }, v([a.length - 1]), 'Set the object value and unit. Repeated input statements are grouped in this trace.');
    }
    for (let i = 0; i < a.length - 1; i++) for (let j = 0; j < a.length - 1 - i; j++) {
      const av = feet(a[j]), bv = feet(a[j + 1]);
      t.step('p4functions.cc', 'if (a.GetValue() > b.GetValue())', { i, j, 'a.GetValue() (feet)': av, 'b.GetValue() (feet)': bv }, v([j, j + 1]), 'Compare converted copies; the stored units are not changed.');
      if (av > bv) { [a[j], a[j+1]] = [a[j+1], a[j]]; t.step('p4functions.cc', '*(ptr+j+1) = temp;', { i, j }, v([j, j+1]), 'Swap the two original Height objects.'); }
    }
    const output = a.map(h => `${h.value} ${h.unit}`).join(', ');
    t.step('p4.cc', 'cout << ptr[i]', { current_size: capacity, current_position: a.length }, v([]), 'Grouped output loop; numeric formatting is normalized in the browser.', output);
    t.step('p4.cc', 'delete[] ptr;', { ptr: 'released' }, v([]), 'The source releases the final array.', undefined, [], 1);
    return t.finish(a);
  }
  function question(d, input) {
    const t = trace(d), question = String(input.question).trim(), choices = items(input.choices, 6, '|'), correct = integer(input.correct, 0, choices.length-1, 'Correct index');
    if (!question || question.length > 150) throw Error('Enter a question of 1–150 characters.');
    const original = [], clone = [];
    const visual = () => ({ type: 'rows', rows: [{ label: 'original choices', values: original }, { label: 'copied choices', values: clone }], caption: 'Separate arrays demonstrate deep copying' });
    for (let i = 0; i < choices.length; i++) { original.push(choices[i]); t.step('multiplechoicequestion.h', 'sptr_[i] = s != nullptr', { i, num_: choices.length }, visual(), 'Allocate arrays and copy each supplied choice.'); }
    for (let i = 0; i < choices.length; i++) { clone.push(original[i]); t.step('multiplechoicequestion.h', 'sptr_[i] = s != nullptr', { i, 'copy constructor': 'delegates to value constructor' }, visual(), 'The copy constructor delegates to the allocating constructor; each choice is copied into its own array.', undefined, ['MultipleChoiceQuestion copy constructor', 'delegated value constructor']); }
    original.fill('Changed');
    t.step('multiplechoicequestion.cc', 'choices[i] = (s != nullptr)', { 'original choice storage': 'replaced', 'copy storage': 'unchanged' }, visual(), 'Demo driver calls SetAnswerChoices on the original. The copy retains its independent strings.');
    t.step('truefalsequestion.cc', 'cout << "Question:', { 'dynamic type': 'TrueFalseQuestion', b: true }, visual(), 'Demo driver dispatches Print(true) through Question pointers.', 'Question: C++ supports virtual functions.\nCorrect Answer: true', ['demo driver', 'TrueFalseQuestion::Print']);
    t.step('shortanswerquestion.cc', 'cout << "Question:', { 'dynamic type': 'ShortAnswerQuestion', b: true }, visual(), 'The next pointer resolves to the short-answer override.', 'Question: Which keyword declares a virtual function?\nCorrect Answer: virtual', ['demo driver', 'ShortAnswerQuestion::Print']);
    t.step('multiplechoicequestion.cc', 'cout << "Question:', { 'dynamic type': 'MultipleChoiceQuestion', b: true }, visual(), 'Print the copied object, which still holds the original choices.', `Question: ${question}\nAnswer Choices:`, ['demo driver', 'MultipleChoiceQuestion::Print']);
    choices.forEach((choice, i) => t.step('multiplechoicequestion.cc', 'cout << sptr_[i];', { i, 'bptr_[i]': i === correct }, visual(), 'Grouped choice output and correctness suffix.', `${choice} - ${i === correct ? 'correct' : 'incorrect'}`, ['demo driver','MultipleChoiceQuestion::Print']));
    t.step('multiplechoicequestion.cc', 'delete[] sptr_;', { destructor: 'releases choice and answer arrays' }, visual(), 'At the end of the demo driver, destructors release both objects’ owned arrays.', undefined, [], 1);
    return t.finish({ original, copy: clone, correct });
  }
  function robot(d, input) {
    const t = trace(d), moves = items(input.moves, 20).map(s=>s.toUpperCase());
    if (moves.some(s => !['R','D','L','U'].includes(s))) throw Error('Use only R, D, L, and U moves.');
    const walls = input.walls.trim() ? items(input.walls, 12).map(s => { const v=s.split(':');if(v.length!==2)throw Error('Use row:column obstacle pairs.');return v.map(n=>integer(n,0,9,'Obstacle coordinate')); }) : [];
    const q = [];let row=0,col=0;
    const names={R:'Move Right',D:'Move Down',L:'Move Left',U:'Move Up'};
    const v=()=>({type:'board',row,col,walls,queue:q.map(x=>names[x]),caption:'10 × 10 board · O robot · X obstacle'});
    for(const move of moves){q.push(move);t.step('LLQueue.java',q.length===1?'head=tail=newNode;':'tail=tail.link;',{head:names[q[0]],tail:names[q[q.length-1]],size:q.length},v(),'Append a command at the queue tail.');}
    t.step('BoardGame.java','System.out.println("Simulation begin")',{currY:row,currX:col},v(),'Demo-supplied board and commands replace file input.','Simulation begin');
    let count=0;
    while(q.length){const move=q.shift();t.step('LLQueue.java','head=head.link;',{ret:names[move],head:q[0]?names[q[0]]:null},v(),'Dequeue from the head in FIFO order.');let nr=row+(move==='D'?1:move==='U'?-1:0),nc=col+(move==='R'?1:move==='L'?-1:0);
      t.step('BoardGame.java','boolean validBound=',{move:names[move],newY:nr,newX:nc},v(),'Check the next coordinates before moving.');
      if(nr<0||nr>9||nc<0||nc>9||walls.some(([r,c])=>r===nr&&c===nc)){t.step('BoardGame.java','System.out.println("CRASH")',{move:names[move],newY:nr,newX:nc},v(),'Boundary or obstacle collision stops this simulation.','CRASH\nSimulation end');return t.finish({row,col,crashed:true});}
      row=nr;col=nc;
      const board=Array.from({length:10},(_,r)=>Array.from({length:10},(_,c)=>r===row&&c===col?'O':walls.some(([wr,wc])=>wr===r&&wc===c)?'X':'.').join('')).join('\n');
      t.step('BoardGame.java','robPos[1]=currX;',{moveCount:count++,currY:row,currX:col},v(),'Move succeeded. The following board is the source’s grouped board-print loop.',`Command ${count-1}\n${board}`);
    }
    t.step(null,'',{currY:row,currX:col},v(),'No commands remain.','Simulation end');return t.finish({row,col,crashed:false});
  }
  function graph(d,input){
    const t=trace(d),start=integer(input.start,0,6,'Start vertex'),mode=input.mode;
    if(!['BFS','DFS'].includes(mode))throw Error('Choose BFS or DFS.');
    const edges=items(input.edges,25).map(s=>{const a=s.split(':');if(a.length!==2)throw Error('Use from:to pairs.');return a.map(n=>integer(n,0,6,'Vertex'));});
    const matrix=Array.from({length:7},()=>Array(7).fill(0)),marked=[],queue=[],order=[],stack=[];
    const v=active=>({type:'graph',matrix,edges,active:[active],visited:order,queue,caption:'Directed graph · vertices 0–6 · zero means no edge'});
    for(const [from,to]of edges){matrix[from][to]=1;t.step('AdjMatrixGraph.java','adjMatrix[fromVert][toVert]=weight;',{fromVert:from,toVert:to,weight:1},v(from),'Store a directed edge in the adjacency matrix.');}
    if(mode==='BFS'){
      marked.push(start);queue.push(start);order.push(start);
      t.step('AdjMatrixGraph.java','vQ.add(vert);',{vert:start,markedList:marked,vQ:queue},v(start),'Seed the queue and print the start vertex.',start,['printBFSFrom']);
      while(queue.length){const curr=queue.shift();marked.push(curr);t.step('AdjMatrixGraph.java','int currI=vQ.remove();',{currI:curr,markedList:marked,vQ:queue},v(curr),'Remove the next vertex. The source may mark the start twice.',undefined,['printBFSFrom']);
        for(let i=0;i<7;i++){const visit=!marked.includes(i)&&!queue.includes(i)&&matrix[curr][i]!==0;t.step('AdjMatrixGraph.java','if(!markedList.contains(i)&&!vQ.contains(i)',{currI:curr,i,markedList:marked,vQ:queue,visit},v(curr),'Scan neighbors in increasing index order.',undefined,['printBFSFrom']);if(visit){order.push(i);queue.push(i);t.step('AdjMatrixGraph.java','vQ.add(i);',{currI:curr,i,markedList:marked,vQ:queue},v(i),'Print at discovery and enqueue this unvisited neighbor.',i,['printBFSFrom']);}}
      }
    }else{
      function visit(curr){stack.push(`printDFSFromPri(${curr})`);order.push(curr);t.step('AdjMatrixGraph.java','System.out.println(currIndex);',{currIndex:curr,markedList:marked},v(curr),'Print this vertex on entry.',curr,stack,1);marked.push(curr);t.step('AdjMatrixGraph.java','markedList.add(currIndex);',{currIndex:curr,markedList:marked},v(curr),'Mark before visiting neighbors.',undefined,stack,1);
        for(let i=0;i<7;i++){t.step('AdjMatrixGraph.java','if(adjMatrix[currIndex][i]!=0.0&&!markedList.contains(i))',{currIndex:curr,i,markedList:marked},v(curr),'Consider one outgoing edge.',undefined,stack,1);if(matrix[curr][i]&&!marked.includes(i)){t.step('AdjMatrixGraph.java','printDFSFromPri(i);',{currIndex:curr,i},v(i),'Recurse into an unvisited neighbor.',undefined,stack);visit(i);}}
        stack.pop();
      }visit(start);
    }
    t.step(null,'',{visited:order},v(-1),'Traversal complete. Disconnected vertices are not visited unless reachable from the selected start.');return t.finish(order);
  }
  function process(d,input){const t=trace(d),all=jobs(input.jobs),q=[];let current=null;
    const v=()=>({type:'rows',rows:[{label:'currentProc',values:current?[current.name]:[]},{label:'processes: head → tail',values:q.map(x=>x.name)}],caption:'Source behavior: first process is also enqueued'});
    for(const job of all){if(current===null){current=job;t.step('ProcessScheduler.java','currentProc=aProc;',{currentProc:current.name},v(),'An idle scheduler sets currentProc.');}q.push(job);t.step('ProcessScheduler.java','processes.enqueue(aProc);',{currentProc:current.name,queue:q.map(x=>x.name)},v(),'Every process is enqueued, including the first.');}
    const order=[];for(let i=0;i<all.length+1;i++){current=q.shift()||null;if(current)order.push(current.name);t.step('ProcessScheduler.java','currentProc=processes.dequeue();',{currentProc:current?current.name:null,queue:q.map(x=>x.name)},v(),'Demo driver calls runNextProcess; this does not decrement durations.',undefined,['demo driver','runNextProcess']);t.step(null,'',{currentProc:current?current.name:null},v(),'Demo driver displays the returned current process.',current?`Process name: ${current.name} Completion Time: ${javaDouble(current.time)}`:'No current process');}
    return t.finish(order);
  }
  function scheduler(d,input){
    const t=trace(d),all=jobs(input.jobs),heap=[],sheep=d.engine==='sheep',completed=[];let current=null,time=0;
    const heapFile='MinHeap',schedulerFile=sheep?'SheepScheduler.java':'OrderScheduler.java';
    const cmp=(a,b)=>a.time<b.time?-1:a.time>b.time?1:sheep?compareText(a.name,b.name):1;
    const v=active=>({type:'heap',values:heap.map(j=>`${j.name}:${j.time}`),active:active||[],rows:[{label:sheep?'currentSheep':'currentOrder',values:current?[`${current.name} · ${current.left} min left`]:[]},{label:'completed',values:completed}],caption:'Heap array and parent/child relationships · pending jobs only'});
    const vars=extra=>({[sheep?'currTime':'currMinute']:time,current:current?current.name:null,pendingCount:heap.length,...extra});
    function push(job){heap.push(job);let i=heap.length-1;t.step(heapFile,'heap[lastIndex]=aData;',vars({currIndex:i}),v([i]),'Place the new pending job at the end.');
      while(i>0&&cmp(heap[Math.floor((i-1)/2)],heap[i])>0){const p=Math.floor((i-1)/2);t.step(heapFile,'T temp = heap[(currIndex-1)/2];',vars({currIndex:i,parent:p}),v([p,i]),'The parent compares greater than the child.');[heap[p],heap[i]]=[heap[i],heap[p]];t.step(heapFile,'heap[currIndex]=temp;',vars({currIndex:i,parent:p}),v([p,i]),'Swap parent and child to restore min-heap order.');i=p;}}
    function pop(){if(!heap.length)return null;const ret=heap[0],last=heap.pop();if(heap.length)heap[0]=last;t.step(heapFile,'heap[0]=heap[lastIndex-1];',vars({ret:ret.name}),v([0]),'Remove the root and move the last item into its place.');let i=0;
      while(i*2+1<heap.length){let s=i*2+1;if(s+1<heap.length&&cmp(heap[s],heap[s+1])>0)s++;if(cmp(heap[i],heap[s])<=0)break;[heap[i],heap[s]]=[heap[s],heap[i]];t.step(heapFile,'heap[smallIndex]=temp;',vars({currIndex:i,smallIndex:s}),v([i,s]),'Swap with the smaller child while bubbling down.');i=s;}return ret;}
    for(const job of all){if(!current){current=job;t.step(schedulerFile,sheep?'currentSheep=s;':'currentOrder=o;',vars(),v(),'The first job starts immediately; later shorter jobs do not preempt it.');}else push(job);}
    while(current){time++;current.left--;t.step(schedulerFile,sheep?'currentSheep.sTLeft--;':'currentOrder.cTLeft--;',vars({remaining:current.left}),v(),'Advance the active job by one minute.');if(current.left===0){completed.push(current.name);t.step(null,'',vars(),v(),'Demo driver reports a completion event.',`t=${time}: ${current.name} complete`);current=pop();t.step(schedulerFile,sheep?'currentSheep=sHeap.remove();':'currentOrder=Orders.remove();',vars(),v(),'Promote the minimum pending job, or become idle.');}}
    t.step(null,'',vars(),v(),'All supplied jobs have completed. Demo uses simultaneous arrivals at t=0.');return t.finish({completed,time});
  }
  function doubleList(d,input){const t=trace(d),values=numbers(input.values),target=integer(input.target,-999,999,'Target'),a=[];let curr=0;
    const v=active=>({type:'list',values:a,active:[active],bidirectional:true,caption:'next → and ← prev links'});
    for(const value of values){a.push(value);t.step('DoubleDoubleLL.java',a.length===1?'head = current = newNode;':'temp.link = newNode;',{aData:value,head:a[0],current:a[curr]},v(a.length-1),'Append a node; subsequent nodes also receive a prevLink.');}
    while(curr<a.length-1){curr++;t.step('DoubleDoubleLL.java','current = current.link;',{current:a[curr],index:curr},v(curr),'Traverse forward using link.');}
    while(curr>0){curr--;t.step('DoubleDoubleLL.java','current = current.prevLink;',{current:a[curr],index:curr},v(curr),'Traverse backward using prevLink.');}
    for(let i=0;i<a.length;){t.step('DoubleDoubleLL.java','if(temp.data == aData)',{aData:target,'temp.data':a[i],index:i},v(i),'Linear search for every matching value.');if(a[i]===target){const removed=a.splice(i,1)[0];t.step('DoubleDoubleLL.java',i===0?'head=temp.link;':'temp.prevLink.link=temp.link;',{aData:target,removed,index:i},v(i),'Unlink the node and repair the neighboring links. The source leaves current unchanged; this demo does not dereference it after removal.');}else i++;}
    a.forEach((value,i)=>t.step('DoubleDoubleLL.java','System.out.println(temp.data);',{index:i},v(i),'Print the remaining linked list.',javaDouble(value)));
    return t.finish(a);
  }
  function tree(d,input){
    const t=trace(d),fruit=d.engine==='fruit',file='LinkedBST',allowed=['apple','banana','orange','kiwi','tomato'];
    const values=items(input.values,10).map(s=>{const f=s.split(':');if(f.length!==2)throw Error(fruit?'Use type:weight pairs.':'Use length:width pairs.');if(fruit){const weight=Number(f[1]),type=f[0].toLowerCase();if(!allowed.includes(type)||!Number.isFinite(weight)||weight<=0||weight>999)throw Error('Use apple, banana, orange, kiwi, or tomato with a positive weight up to 999.');return {key:weight,type,label:`${type} · ${weight}`,output:`Type: ${type} Weight: ${javaDouble(weight)}`};}
      const [l,w]=f.map(Number);if(!Number.isFinite(l)||!Number.isFinite(w)||l<=0||w<=0||l>100||w>100)throw Error('Rectangle dimensions must be positive and at most 100.');return {key:l*w,type:'rectangle',label:`${l}×${w} · ${l*w}`,output:`Rectangle Length: ${javaDouble(l)} Width: ${javaDouble(w)} Area: ${javaDouble(l*w)}`};});
    let root=null;let active=null;const stack=[];
    const cmp=(a,b)=>a.key-b.key||compareText(a.type,b.type);
    const v=()=>({type:'tree',root,active:[active],caption:fruit?'BST ordered by weight, then type':'BST ordered by surface area, then type'});
    for(const data of values){if(!root){root={...data,id:0,left:null,right:null};active=0;t.step(file,'root=new Node(aData);',{aData:data.label},v(),'Create the root node.');continue;}let node=root;stack.push('add(root, aData)');
      while(node){active=node.id;const c=cmp(data,node);t.step(file,'else if(aData.compareTo(currNode.data)<0)',{aData:data.label,currNode:node.label,comparison:Math.sign(c)},v(),c<0?'Follow the left child.':c>0?'Follow the right child.':'Equal comparator keys are not inserted.',undefined,stack);if(c===0)break;const side=c<0?'left':'right';stack.push(`add(${side}, ${data.label})`);if(!node[side]){node[side]={...data,id:values.indexOf(data),left:null,right:null};active=node[side].id;t.step(file,'currNode=new Node(aData);',{aData:data.label},v(),'Insert at the first null child.',undefined,stack);break;}node=node[side];}stack.length=0;}
    const mode=fruit?input.mode:'In-order';if(!['In-order','Preorder','Postorder'].includes(mode))throw Error('Choose a valid traversal.');
    const method={'In-order':'printInOrder','Preorder':'printPreorder','Postorder':'printPostOrder'}[mode],result=[];
    function walk(node){if(!node)return;stack.push(`${method}(${node.label})`);active=node.id;
      const print=()=>{result.push(node.key);active=node.id;t.step(file,'System.out.println(currNode.data);',{currNode:node.label,order:mode},v(),'Visit and print this node.',node.output,stack,mode==='Preorder'?0:mode==='In-order'?1:2);};
      if(mode==='Preorder')print();walk(node.left);if(mode==='In-order')print();walk(node.right);if(mode==='Postorder')print();stack.pop();}
    walk(root);return t.finish(result);
  }
  function games(d,input){const t=trace(d),records=items(input.records,10).map(s=>{const a=s.split(':');if(a.length!==2||!a[0]||!a[1]||s.length>70)throw Error('Use Game:console pairs, at most 70 characters each.');return {name:a[0],console:a[1]};}),query=String(input.query).trim().toLowerCase(),consoleQuery=String(input.console).trim().toLowerCase();
    if(!query||!consoleQuery||query.length>50||consoleQuery.length>50)throw Error('Use a query of 1–50 characters, or *.');const found=[];
    for(let i=0;i<records.length;i++){const r=records[i],match=(query==='*'||r.name.toLowerCase().includes(query))&&(consoleQuery==='*'||r.console.toLowerCase().includes(consoleQuery));const v={type:'rows',rows:[{label:'totalNameList',values:records.map(r=>r.name),active:[i]},{label:'totalConsoleList',values:records.map(r=>r.console),active:[i]},{label:'matching records',values:found}],caption:'Parallel lists advance their current pointers together'};
      t.step('GameTester.java','while(totalConsoleList.hasMore())',{index:i,chosenName:query,chosenConsole:consoleQuery,match},v,'Evaluate the selected wildcard/substring branch at the current pair.');
      if(match){found.push(`${r.name} ${r.console}`);t.step('GameTester.java','specNameList.add(totalNameList.getCurrent());',{index:i,match},v,'Print and append the matching record to the result lists.',`${r.name} ${r.console}`);}t.step('GenLL','current = current.link;',{index:i+1},v,'Advance the linked-list cursor; the paired list advances too.');}
    t.step('GameTester.java','totalNameList.reset();',{matches:found.length},{type:'list',values:found,caption:'Results of one search on a fresh dataset'},'Reset cursors. No match produces no result lines.');return t.finish(found);
  }
  function triangle(d,input){const t=trace(d),width=integer(input.width,40,600,'Width'),holes=[],stack=[];
    const v=()=>({type:'triangle',width,holes,caption:'Filled outer triangle with midpoint cutouts'});
    const mid=(a,b)=>[Math.trunc((a[0]+b[0])/2),Math.trunc((a[1]+b[1])/2)];
    function draw(a,b,c){stack.push(`drawTri(width=${c[0]-a[0]})`);t.step('Triangle.java','if (c.x-a.x <= PIXEL_LIMIT)',{'c.x-a.x':c[0]-a[0],PIXEL_LIMIT:40,depth:stack.length},v(),'Stop when the current triangle is no wider than 40 pixels.',undefined,stack);if(c[0]-a[0]<=40){stack.pop();return;}const ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);t.step('Triangle.java','Point mCA =', {mAB:ab,mBC:bc,mCA:ca},v(),'Calculate integer-coordinate midpoints.',undefined,stack);holes.push([ab,bc,ca]);t.step('Triangle.java','g.fillPolygon(xMid, yMid, 3);',{depth:stack.length,cutouts:holes.length},v(),'Draw the central white triangle.',undefined,stack);draw(a,ab,ca);draw(ab,b,bc);draw(ca,bc,c);stack.pop();}
    draw([0,width],[Math.trunc(width/2),0],[width,width]);t.step(null,'',{cutouts:holes.length},v(),'The Java assignment draws to a GUI canvas, not stdout. This is demo-driver output.',`Rendered ${holes.length} triangular cutouts.`);return t.finish(holes.length);
  }
  function sort(d,input){const t=trace(d),lines=items(input.strings,8,'|').map(s=>s.toLowerCase()),a=lines.map(text=>({text,count:(text.match(/sort/g)||[]).length})),stack=[];
    for(let i=0;i<a.length;i++)t.step('Sort.java','sortAmt[i]=countSort;',{i,countSort:a[i].count},{type:'list',values:a.map(x=>`${x.count} · ${x.text}`),active:[i],caption:'Loaded linked-list strings and non-overlapping “sort” counts'},'Count the search term, advancing by four characters per match.');
    t.step('Sort.java','System.out.println("sorting....")',{}, {type:'array',values:a.map(x=>x.count)},'The source transfers list data into parallel arrays before sorting.','sorting....');
    function mergeSort(arr,depth=0){stack.push(`mergeSort(size=${arr.length})`);t.step('Sort.java','if(size<2)',{size:arr.length,depth},{type:'array',values:arr.map(x=>`${x.count} · ${x.text}`),caption:'Current recursive slice'},'Single-element arrays are already sorted.',undefined,stack);if(arr.length<2){stack.pop();return arr;}const m=Math.floor(arr.length/2),left=mergeSort(arr.slice(0,m),depth+1),right=mergeSort(arr.slice(m),depth+1),merged=[];let i=0,j=0;
      while(i<left.length||j<right.length){const fromLeft=j>=right.length||(i<left.length&&left[i].count<=right[j].count);const exhausted=fromLeft?j>=right.length:i>=left.length;merged.push(fromLeft?left[i++]:right[j++]);t.step('Sort.java',fromLeft?'s[k]=leftS[i];':'s[k]=rightS[j];',{i,j,k:merged.length-1,left:left.map(x=>x.count),right:right.map(x=>x.count)},{type:'rows',rows:[{label:'left',values:left.map(x=>x.count)},{label:'right',values:right.map(x=>x.count)},{label:'merged',values:merged.map(x=>`${x.count} · ${x.text}`)}],caption:'Stable merge: equal counts come from the left slice first'},'Copy the next smallest count and its paired string.',undefined,stack,exhausted?1:0);}stack.pop();return merged;}
    const result=mergeSort(a);result.forEach((x,i)=>t.step('Sort.java','System.out.println(lines[i]);',{i},{type:'array',values:result.map(x=>`${x.count} · ${x.text}`),active:[i],caption:'Sorted strings'},'Print the sorted strings.',x.text));return t.finish(result.map(x=>x.text));
  }
  function anagram(d,input){
    const t=trace(d),first=String(input.first),second=String(input.second),capital=String(input.capital).toLowerCase();
    if(!['true','false'].includes(capital)||first.length+second.length>600)throw Error('Use true or false and at most 600 total characters.');
    const letters=Array(52).fill(0),file='program3functions.cc';
    for(const [s,delta] of [[first,1],[second,-1]])for(const c of s){
      if(!/[A-Za-z]/.test(c))continue;
      const index=c.toUpperCase().charCodeAt(0)-65+(capital==='true'&&/[a-z]/.test(c)?26:0);
      letters[index]+=delta;
      t.step(file,delta===1?'letters[index]++;':'letters[index]--;',{character:c,index,count:letters[index]},{type:'array',values:letters.slice(index>=26?26:0,index>=26?52:26)},'Update letter count.');
    }
    const result=letters.every(x=>x===0);
    t.step(file,'if ( letters[i] != 0 )',{result},{type:'array',values:letters},'All counts must balance.',String(result));return t.finish(result);
  }
  function shift(d,input){
    const t=trace(d),a=numbers(input.values),move=integer(input.move,-999,999,'Shift');
    if(!a.length)throw Error('Enter at least one number.');
    const n=((move%a.length)+a.length)%a.length;
    for(let i=0;i<n;i++){a.push(a.shift());t.step('program3functions.cc','a[size-1] = first;',{shift:i+1},{type:'array',values:a},'Rotate left using safe browser indexing.');}
    t.step(null,'',{}, {type:'array',values:a},'Result',JSON.stringify(a));return t.finish(a);
  }
  function replaceChars(d,input){
    const t=trace(d),s=String(input.text),size=integer(input.size,1,1000,'Capacity'),f=String(input.find),r1=String(input.r1),r2=String(input.r2);
    if([f,r1,r2].some(x=>x.length!==1)||s.length+1>size)throw Error('Use single characters and a buffer large enough for the original string.');
    const found=[...s].filter(c=>c===f).length,ok=s.length+found+1<=size;
    const result=ok?[...s].map(c=>c===f?r1+r2:c).join(''):s;
    t.step('program3functions.cc','if ( length + found + 1 > size )',{found,size,result:ok},{type:'array',values:[...result]},'Check capacity before replacing.',JSON.stringify({success:ok,text:result}));return t.finish({success:ok,text:result});
  }
  function transpose(d,input){
    const t=trace(d),a=String(input.matrix).split(';').map(r=>r.split(',').map(x=>integer(x,-999,999,'Matrix entry')));
    if(a.length!==10||a.some(r=>r.length!==10))throw Error('Enter a 10 by 10 matrix.');
    for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){[a[i][j],a[j][i]]=[a[j][i],a[i][j]];t.step('program3functions.cc','temp = a[row][column];',{row:i,column:j},{type:'array',values:a.map(r=>r.join(', '))},'Swap across the diagonal.');}
    t.step(null,'',{}, {type:'array',values:a.map(r=>r.join(', '))},'Result',JSON.stringify(a));return t.finish(a);
  }
  const engines={anagram,shift,replaceChars,transpose,base,prime,arrays,height,question,robot,graph,process,order:scheduler,sheep:scheduler,double:doubleList,shapes:tree,fruit:tree,games,triangle,sort};
  function run(demo,input){const engine=engines[demo.engine];if(!engine)throw Error('This lab is unavailable.');return engine(demo,input);}
  global.PortfolioLab={run,engines:Object.keys(engines)};
  if(typeof module!=='undefined')module.exports=global.PortfolioLab;
})(typeof window==='undefined'?globalThis:window);
