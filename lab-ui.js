(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const node = document.createElement(tag); if (cls) node.className = cls; if (text !== undefined) node.textContent = String(text); return node; };
  const svgEl = (tag, attrs = {}, text) => { const node = document.createElementNS('http://www.w3.org/2000/svg', tag); Object.entries(attrs).forEach(([key,value])=>node.setAttribute(key,String(value))); if(text!==undefined)node.textContent=String(text);return node; };
  const catalog = window.LAB_CATALOG;
  if (!catalog || !window.PortfolioLab) { $('lab-loading').textContent = 'The lab could not load. Refresh or browse the original assignment pages.'; return; }
  let demo, frames = [], index = 0, timer = null, shownFile = null, breakpoints = new Set(), currentOutput = '', runResult;
  let traced = new Set(), fileLines = [], lineNodes = [];
  const fieldControls = new Map();
  const navigationItems = [], navigationGroups = [];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReduced.matches) $('speed').value = '1200';
  const defaults = item => Object.fromEntries(item.fields.map(field=>[field.key,field.value]));
  function stop(message) { if(timer!==null)window.clearInterval(timer);timer=null;$('play').textContent='▶ Play';if(message)$('playback-state').textContent=message; }
  function setInputError(message) { $('input-error').textContent = message; }
  function nodeRow(values, active = [], arrows = false, bidirectional = false, indexed = false, capacity) {
    const row = el('div','node-row');
    if(!values.length)row.append(el('span','empty-state','∅ empty'));
    values.forEach((value,i)=>{if(i&&arrows)row.append(el('span','node-arrow',bidirectional?'⇄':'→'));const node=el('span',`data-node${active.includes(i)?' active':''}`,value);if(indexed)node.append(el('small','',`[${i}]`));row.append(node);});
    if(capacity)for(let i=values.length;i<Math.min(capacity,12);i++)row.append(el('span','data-node empty-slot','·'));
    return row;
  }
  function renderRows(target,rows){for(const row of rows||[]){target.append(el('span','structure-row-label',row.label));target.append(nodeRow(row.values,row.active||[],false));}}
  function createSVG(label,width=400,height=220){const svg=svgEl('svg',{viewBox:`0 0 ${width} ${height}`,role:'img','aria-label':label,class:'structure-svg'});svg.append(svgEl('title',{},label));return svg;}
  function drawTree(target,v,heapMode=false){
    const svg=createSVG(heapMode?'Binary min-heap':'Binary search tree',440,250),nodes=[],edges=[];
    if(heapMode){const vals=v.values||[];vals.forEach((value,i)=>{const level=Math.floor(Math.log2(i+1)),position=i-(2**level-1),width=440/(2**level);nodes.push({id:i,x:width*(position+.5),y:30+level*65,label:value});if(i)edges.push([Math.floor((i-1)/2),i]);});}
    else{let count=0;function place(node,depth){if(!node)return null;const left=place(node.left,depth+1),p={id:node.id,x:++count,y:30+depth*37,label:node.label};nodes.push(p);const right=place(node.right,depth+1);if(left)edges.push([p.id,left.id]);if(right)edges.push([p.id,right.id]);return p;}place(v.root,0);nodes.forEach(n=>{n.x=n.x*440/(count+1);});const maxY=Math.max(100,...nodes.map(n=>n.y))+35;svg.setAttribute('viewBox',`0 0 440 ${maxY}`);}
    edges.forEach(([a,b])=>{const from=nodes.find(n=>n.id===a),to=nodes.find(n=>n.id===b);svg.append(svgEl('line',{x1:from.x,y1:from.y,x2:to.x,y2:to.y,stroke:'var(--cp-surface2)','stroke-width':1.5}));});
    nodes.forEach(n=>{const group=svgEl('g'),active=(v.active||[]).includes(n.id);group.append(svgEl('rect',{x:n.x-29,y:n.y-15,width:58,height:30,rx:5,fill:active?'var(--cp-mauve)':'var(--cp-surface0)',stroke:'var(--cp-surface2)'}));group.append(svgEl('title',{},n.label));const text=String(n.label);group.append(svgEl('text',{x:n.x,y:n.y+3,'text-anchor':'middle',fill:active?'var(--cp-mantle)':'var(--cp-text)','font-size':9},text.length>12?text.slice(0,10)+'…':text));svg.append(group);});
    if(nodes.length)target.append(svg);else target.append(el('p','empty-state','∅ empty tree'));
    if(heapMode){target.append(el('span','structure-row-label','heap[] · level order'));target.append(nodeRow(v.values||[],v.active||[],false,false,true));renderRows(target,v.rows);}
  }
  function renderGraph(target,v){
    const svg=createSVG('Directed graph; highlighted vertices show traversal state',400,235),coords=Array.from({length:7},(_,i)=>({x:200+100*Math.cos(i*2*Math.PI/7-Math.PI/2),y:118+92*Math.sin(i*2*Math.PI/7-Math.PI/2)}));
    const defs=svgEl('defs'),marker=svgEl('marker',{id:'graph-arrow',markerWidth:7,markerHeight:7,refX:6,refY:3,orient:'auto'});marker.append(svgEl('path',{d:'M0,0 L6,3 L0,6',fill:'var(--cp-overlay)'}));defs.append(marker);svg.append(defs);
    for(let from=0;from<7;from++)for(let to=0;to<7;to++)if(v.matrix[from][to]){const a=coords[from],b=coords[to],dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy)||1;
      if(from===to)svg.append(svgEl('path',{d:`M${a.x-9},${a.y-10} C${a.x-38},${a.y-50} ${a.x+38},${a.y-50} ${a.x+10},${a.y-10}`,fill:'none',stroke:'var(--cp-overlay)','marker-end':'url(#graph-arrow)'}));
      else svg.append(svgEl('line',{x1:a.x+dx/length*17,y1:a.y+dy/length*17,x2:b.x-dx/length*20,y2:b.y-dy/length*20,stroke:'var(--cp-overlay)','stroke-width':1.2,'marker-end':'url(#graph-arrow)'}));}
    coords.forEach((p,i)=>{const active=v.active.includes(i),visited=v.visited.includes(i);svg.append(svgEl('circle',{cx:p.x,cy:p.y,r:16,fill:active?'var(--cp-mauve)':visited?'var(--cp-surface1)':'var(--cp-surface0)',stroke:'var(--cp-mauve)'}));svg.append(svgEl('text',{x:p.x,y:p.y+3,'text-anchor':'middle',fill:active?'var(--cp-mantle)':'var(--cp-text)'},i));});target.append(svg);
    renderRows(target,[{label:'queue (BFS)',values:v.queue},{label:'discovery order',values:v.visited}]);
    const wrap=el('details','matrix-wrap'),summary=el('summary','','Adjacency matrix');wrap.append(summary);const table=el('table','matrix');table.setAttribute('aria-label','Directed adjacency matrix');const head=el('tr');head.append(el('th','','from / to'));for(let i=0;i<7;i++){const th=el('th','',i);th.scope='col';head.append(th);}table.append(head);
    v.matrix.forEach((values,r)=>{const row=el('tr'),th=el('th','',r);th.scope='row';row.append(th);values.forEach(n=>row.append(el('td',n?'edge':'',n)));table.append(row);});wrap.append(table);target.append(wrap);
  }
  function renderVisual(v){const target=$('structure-view');target.replaceChildren();$('visual-type').textContent=(v.type||'state').toUpperCase();$('visual-caption').textContent=v.caption||'';
    if(v.type==='heap'||v.type==='tree'){drawTree(target,v,v.type==='heap');return;}
    if(v.type==='graph'){renderGraph(target,v);return;}
    if(v.type==='triangle'){const svg=createSVG('Recursive triangle with midpoint cutouts',v.width,v.width);svg.append(svgEl('polygon',{points:`0,${v.width} ${Math.trunc(v.width/2)},0 ${v.width},${v.width}`,fill:'var(--cp-mauve)'}));for(const hole of v.holes)svg.append(svgEl('polygon',{points:hole.map(p=>p.join(',')).join(' '),fill:'var(--cp-base)'}));target.append(svg);return;}
    if(v.type==='board'){const grid=el('div','board-grid');grid.setAttribute('role','img');grid.setAttribute('aria-label',`Robot at row ${v.row}, column ${v.col}. Obstacles: ${v.walls.map(p=>p.join(',')).join('; ')||'none'}.`);for(let r=0;r<10;r++)for(let c=0;c<10;c++){const robot=r===v.row&&c===v.col,wall=v.walls.some(([wr,wc])=>wr===r&&wc===c);grid.append(el('span',`board-cell${robot?' robot':wall?' wall':''}`,robot?'O':wall?'X':'·'));}target.append(grid);renderRows(target,[{label:'commands: head → tail',values:v.queue}]);return;}
    if(v.type==='rows'){renderRows(target,v.rows);return;}
    target.append(nodeRow(v.values||[],v.active||[],v.type==='list',v.bidirectional,v.type==='array',v.capacity));
  }
  function colorCode(target,text){
    const regex=/(\/\/.*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:class|public|private|protected|static|void|int|double|boolean|bool|char|String|return|if|else|for|while|new|delete|extends|implements|virtual|const|override|namespace|using|null|true|false)\b)/g;
    let last=0;for(const match of text.matchAll(regex)){target.append(document.createTextNode(text.slice(last,match.index)));const token=match[0];target.append(el('span',token.startsWith('//')?'code-comment':token.startsWith('"')||token.startsWith("'")?'code-string':'code-keyword',token));last=match.index+token.length;}target.append(document.createTextNode(text.slice(last)));
  }
  function renderSource(filename){
    shownFile=filename;$('source-file').value=filename;const source=demo.files[filename];$('download-source').href=encodeURI(source.path);$('download-source').setAttribute('download',filename);
    fileLines=source.code.split(/\r?\n/);lineNodes=[];const fragment=document.createDocumentFragment();
    fileLines.forEach((text,i)=>{const line=i+1,key=`${filename}:${line}`,row=el('div','code-line'),gutter=el(traced.has(key)?'button':'span','line-number',line);row.dataset.line=line;
      if(traced.has(key)){gutter.type='button';gutter.setAttribute('aria-label',`Toggle breakpoint at ${filename} line ${line}`);gutter.setAttribute('aria-pressed',String(breakpoints.has(key)));gutter.title='Toggle breakpoint on this traced statement';gutter.addEventListener('click',()=>{if(breakpoints.has(key))breakpoints.delete(key);else breakpoints.add(key);row.classList.toggle('has-breakpoint',breakpoints.has(key));gutter.setAttribute('aria-pressed',String(breakpoints.has(key)));updateBreakpointCount();});}
      if(breakpoints.has(key))row.classList.add('has-breakpoint');row.append(gutter);const code=el('code');colorCode(code,text||' ');row.append(code);lineNodes.push(row);fragment.append(row);});
    $('code-window').replaceChildren(fragment);highlightSource(false);
  }
  function updateBreakpointCount(){$('breakpoint-count').textContent=`${breakpoints.size} breakpoint${breakpoints.size===1?'':'s'}`;}
  function highlightSource(scroll=true){const f=frames[index];lineNodes.forEach((row,i)=>{const active=f&&f.file===shownFile&&f.line===i+1;row.classList.toggle('is-current',active);if(active)row.setAttribute('aria-current','step');else row.removeAttribute('aria-current');});
    if(scroll&&f&&f.file===shownFile&&f.line){const row=lineNodes[f.line-1],area=$('code-window');if(!row)return;const r=row.getBoundingClientRect(),a=area.getBoundingClientRect();if(r.top<a.top+30||r.bottom>a.bottom-30)area.scrollTop+=r.top-a.top-area.clientHeight*.35;}}
  function explainResult(d,r) {
    switch(d.engine) {
      case 'base': return r.complete ? `Converted: ${r.values.join(', ')}. Largest: entry ${r.position} (${r.largest}). Ties keep the first entry.` : `Stopped at entry ${r.count+1}: ${r.error==='base'?'base must be 2–9':'a digit is outside its base'}. No largest-value summary was printed.`;
      case 'prime': return `Closest prime: ${r.prime}. Add the returned offset (${r.offset}) to your input.`;
      case 'arrays': return `[${r.join(', ')}]. −999 marks unused slots.`;
      case 'robot': return `${r.crashed?'Crashed':'Finished'} at row ${r.row}, column ${r.col}. Coordinates start at 0.`;
      case 'graph': return `Visit order: ${r.join(' → ')}.`;
      case 'process': return `Dequeued: ${r.join(' → ')}. The first item was also the initial current process.`;
      case 'order': case 'sheep': return `Finished: ${r.completed.join(' → ')}. Total time: ${r.time} minutes.`;
      case 'double': return r.length?`Remaining list: ${r.join(' ⇄ ')}.`:'The list is empty.';
      case 'shapes': return `Areas in order: ${r.join(', ')}. Equal areas are kept once.`;
      case 'fruit': return `Weight traversal: ${r.join(' → ')}.`;
      case 'games': return r.length?`${r.length} matching game${r.length===1?'':'s'}.`:'No matches. Try * in either query.';
      case 'triangle': return `${r} cutouts. Recursion stops at widths of 40 pixels or less.`;
      case 'sort': return `Sorted: ${r.join(' | ')}. Ties keep their original order.`;
      case 'height': return `Shortest to tallest: ${r.map(h=>`${h.value} ${h.unit}`).join(', ')}.`;
      case 'question': return `Copied choices: ${r.copy.join(', ')}. Changing the original left the copy unchanged.`;
      default: return 'Finished.';
    }
  }
  function paint(){
    if(!frames.length)return;const f=frames[index];$('timeline').value=index;$('step-count').textContent=`Step ${index} / ${frames.length-1}`;$('source-location').textContent=f.file?`${f.file}:${f.line}`:'DEMO DRIVER';$('step-note').textContent=f.note;
    $('step-back').disabled=index===0;$('restart').disabled=index===0;$('step-next').disabled=index===frames.length-1;$('finish').disabled=index===frames.length-1;
    if(f.file&&shownFile!==f.file)renderSource(f.file);highlightSource();renderVisual(f.visual);
    const watch=$('variable-watch');watch.replaceChildren();const entries=Object.entries(f.vars);if(!entries.length){watch.append(el('dt','','state'),el('dd','','ready'));}else for(const [key,value]of entries){watch.append(el('dt','',key),el('dd','',typeof value==='string'?value:JSON.stringify(value)));}
    const stack=$('call-stack');stack.replaceChildren();for(const call of (f.stack.length?f.stack:['demo driver']))stack.append(el('li','',call));
    $('result-explanation').textContent=index===frames.length-1?explainResult(demo,runResult):'Press Play or Step. Results appear here when finished.';
    currentOutput=f.output.join('\n');$('console-output').textContent=currentOutput||'// No output yet. Step through the program to continue.';
    $('console-output').scrollTop=$('console-output').scrollHeight;
    if(index===frames.length-1){stop('COMPLETE');}else if(timer===null)$('playback-state').textContent=index===0?'READY':'PAUSED';
  }
  function seek(next){stop();index=Math.max(0,Math.min(frames.length-1,next));paint();}
  function play(){
    if(timer!==null){stop('PAUSED');return;}
    if(index>=frames.length-1)index=0;
    $('play').textContent='Ⅱ Pause';$('playback-state').textContent='PLAYING';
    timer=window.setInterval(()=>{if(index>=frames.length-1){stop('COMPLETE');return;}index++;paint();const f=frames[index];if(breakpoints.has(`${f.file}:${f.line}`))stop('BREAKPOINT');},Number($('speed').value));
  }
  function build(){
    stop();const input=Object.fromEntries([...fieldControls].map(([key,node])=>[key,node.value]));
    try{const result=window.PortfolioLab.run(demo,input);frames=result.frames;runResult=result.result;index=0;traced=new Set(frames.filter(f=>f.file).map(f=>`${f.file}:${f.line}`));$('timeline').max=frames.length-1;shownFile=null;renderSource(frames.find(f=>f.file)?.file||Object.keys(demo.files)[0]);setInputError('');$('input-pending').hidden=true;paint();return true;}
    catch(error){setInputError(error.message);$('input-error').focus();$('playback-state').textContent='CHECK INPUT · PREVIOUS RUN KEPT';return false;}
  }
  function selectDemo(id,updateURL=true){
    stop();demo=catalog.find(d=>d.id===id)||catalog[0];frames=[];index=0;shownFile=null;breakpoints=new Set();traced=new Set();fieldControls.clear();updateBreakpointCount();
    $('demo-picker').value=demo.id;document.querySelectorAll('#lab-navigation a').forEach(link=>{if(link.dataset.demo===demo.id)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
    document.title=`${demo.title} — Ceily Green’s Interactive Lab`;
    $('lab-course').textContent=demo.course;$('lab-title').textContent=demo.title;$('lab-description').textContent=window.LAB_GUIDES[demo.id].summary;$('lab-complexity').textContent=demo.complexity;$('lab-tags').replaceChildren(...demo.tags.map(tag=>el('li','',tag)));
    const guide=window.LAB_GUIDES[demo.id];
    $('lab-instructions').textContent=guide.instructions;$('lab-try').textContent=guide.tryThis;$('lab-output-help').textContent=guide.output;$('lab-example').textContent=guide.example;
    const fields=$('demo-fields');fields.replaceChildren();
    for(const field of demo.fields){const wrapper=el('div','demo-field'),label=el('label','',field.label);label.htmlFor=`field-${field.key}`;let node;
      if(field.key==='mode'){node=el('select');const options=demo.engine==='graph'?['BFS','DFS']:['In-order','Preorder','Postorder'];for(const option of options){const item=el('option','',option);item.value=option;node.append(item);}}
      else{node=el('input');node.type='text';node.maxLength=600;node.spellcheck=false;}
      node.id=`field-${field.key}`;node.name=field.key;node.value=field.value;node.autocomplete='off';node.addEventListener('input',()=>{stop('INPUT CHANGED');$('input-pending').hidden=false;});const help=el('p','field-help',guide.fields[field.key]);help.id=`help-${field.key}`;node.setAttribute('aria-describedby',help.id);wrapper.append(label,node,help);fields.append(wrapper);fieldControls.set(field.key,node);}
    const fileSelect=$('source-file');fileSelect.replaceChildren();for(const filename of Object.keys(demo.files)){const sourceLabel=demo.files[filename].providedBy==='instructor'?`${filename} · instructor`:filename;const option=el('option','',sourceLabel);option.value=filename;fileSelect.append(option);}
    const sourcePath=Object.values(demo.files)[0].path,slug=sourcePath.split('/').at(-2);$('original-assignment').href=demo.course==='CSCE 145'?`csce145.html#${demo.id}`:`csce240.html#${slug}`;
    $('reviewed-lab-note').hidden=demo.course!=='CSCE 240';$('reviewed-source-link').hidden=demo.course!=='CSCE 240';$('reviewed-source-link').href=`cpp-review.html#${slug}`;
    if(updateURL){const url=new URL(location.href);url.searchParams.set('demo',demo.id);history.pushState({demo:demo.id},'',url);}
    $('console-status').textContent='';build();
  }
  for(const course of ['CSCE 145','CSCE 240']){const group=el('div','sidebar-group'),heading=el('h2','',`${course} / ${course==='CSCE 145'?'JAVA':'C++'}`),optgroup=el('optgroup');optgroup.label=heading.textContent;group.append(heading);
    const groupItems = [];
    for(const item of catalog.filter(d=>d.course===course)){const link=el('a','',item.title);link.href=`lab.html?demo=${item.id}`;link.dataset.demo=item.id;link.addEventListener('click',event=>{if(event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();selectDemo(item.id);$('workbench').focus({preventScroll:true});});group.append(link);const option=el('option','',item.title);option.value=item.id;optgroup.append(option);const entry={item,link,option};navigationItems.push(entry);groupItems.push(entry);}
    $('lab-navigation').append(group);$('demo-picker').append(optgroup);navigationGroups.push({group,optgroup,items:groupItems});}
  function filterLabs(){
    const query=$('lab-search').value.trim().toLowerCase(),course=$('course-filter').value||'all';
    let count=0;
    for(const {item,link,option} of navigationItems){
      const text=[item.title,item.course,...item.tags,window.LAB_GUIDES[item.id].summary].join(' ').toLowerCase();
      const visible=(course==='all'||course===item.course)&&text.includes(query);
      link.hidden=!visible;option.hidden=!visible;option.disabled=!visible;if(visible)count++;
    }
    for(const {group,optgroup,items} of navigationGroups){group.hidden=items.every(entry=>entry.link.hidden);optgroup.hidden=group.hidden;}
    $('lab-filter-status').textContent=count?`${count} lab${count===1?'':'s'} found`:'No labs found. Try another search or language.';
    // Retain the active lab when filtering; mobile users can select any match.
    $('demo-picker').value=demo?.id||catalog[0].id;
  }
  $('lab-search').addEventListener('input',filterLabs);
  $('course-filter').addEventListener('change',filterLabs);
  $('run-result').addEventListener('click',()=>{if(build()){seek(frames.length-1);$('result-explanation').focus();}});
  $('demo-picker').addEventListener('change',event=>selectDemo(event.target.value));
  $('demo-form').addEventListener('submit',event=>{event.preventDefault();build();});
  $('restore-example').addEventListener('click',()=>{const values=defaults(demo);fieldControls.forEach((node,key)=>{node.value=values[key];});build();});
  $('restart').addEventListener('click',()=>seek(0));$('step-back').addEventListener('click',()=>seek(index-1));$('step-next').addEventListener('click',()=>seek(index+1));$('finish').addEventListener('click',()=>seek(frames.length-1));$('play').addEventListener('click',play);
  $('timeline').addEventListener('input',event=>seek(Number(event.target.value)));
  $('speed').addEventListener('change',()=>{if(timer!==null){stop();play();}});
  $('source-file').addEventListener('change',event=>{stop('BROWSING SOURCE');renderSource(event.target.value);});
  $('clear-breakpoints').addEventListener('click',()=>{breakpoints.clear();updateBreakpointCount();if(shownFile)renderSource(shownFile);});
  $('copy-output').addEventListener('click',async()=>{try{if(!navigator.clipboard)throw Error('Clipboard unavailable');await navigator.clipboard.writeText(currentOutput);$('console-status').textContent='Console output copied.';}catch{$('console-status').textContent='Could not copy. Select the console text to copy it manually.';}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop('PAUSED');});
  window.addEventListener('popstate',()=>selectDemo(new URLSearchParams(location.search).get('demo'),false));
  try{selectDemo(new URLSearchParams(location.search).get('demo'),false);$('lab-loading').hidden=true;$('lab-content').hidden=false;filterLabs();}
  catch(error){$('lab-loading').textContent=`Could not initialize the lab: ${error.message}`;}
})();

