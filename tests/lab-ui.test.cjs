const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.join(__dirname,'..');
const ids=new Map(),timers=new Map();let timerId=0;
class Element{
 constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.attrs={};this.dataset={};this.listeners={};this._text='';this._className='';this.style={};this.hidden=false;this.value='';this.scrollTop=0;this.clientHeight=400;this.scrollHeight=1000;this.classList={add:c=>this._setClass(c,true),remove:c=>this._setClass(c,false),toggle:(c,on)=>{if(on===undefined)on=!this._className.split(' ').includes(c);this._setClass(c,on);}};}
 _setClass(c,on){const s=new Set(this._className.split(' ').filter(Boolean));on?s.add(c):s.delete(c);this._className=[...s].join(' ');}
 set className(v){this._className=v;}get className(){return this._className;}
 set id(v){this._id=v;ids.set(v,this);}get id(){return this._id;}
 set textContent(v){this._text=String(v);this.children=[];}get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
 append(...nodes){for(let n of nodes){if(typeof n==='string'){const t=new Element('#text');t.textContent=n;n=t;}if(n.tagName==='#FRAGMENT'){this.append(...n.children);continue;}this.children.push(n);n.parentElement=this;}}
 replaceChildren(...nodes){this.children=[];this._text='';this.append(...nodes);}
 setAttribute(k,v){this.attrs[k]=String(v);if(k==='class')this.className=v;}getAttribute(k){return this.attrs[k]??null;}removeAttribute(k){delete this.attrs[k];}
 addEventListener(n,f){(this.listeners[n]??=[]).push(f);}
 fire(n,event={}){for(const f of this.listeners[n]||[])f({target:this,preventDefault(){},button:0,...event});}
 getBoundingClientRect(){return {top:0,bottom:300};}focus(){this.focused=true;}
}
const source=fs.readFileSync(path.join(root,'lab.html'),'utf8');for(const m of source.matchAll(/id="([^"]+)"/g)){const e=new Element();e.id=m[1];}
ids.get('speed').value='650';
function descendants(e){return e.children.flatMap(n=>[n,...descendants(n)]);}
const docListeners={},winListeners={},location={href:'http://localhost/lab.html',get search(){return new URL(this.href).search;}};
const document={createElement:t=>new Element(t),createElementNS:(ns,t)=>new Element(t),createTextNode:s=>{const t=new Element('#text');t.textContent=s;return t;},createDocumentFragment:()=>new Element('#fragment'),getElementById:id=>ids.get(id),querySelectorAll:q=>q==='#lab-navigation a'?descendants(ids.get('lab-navigation')).filter(n=>n.tagName==='A'):[],addEventListener:(n,f)=>docListeners[n]=f};
const window={document,matchMedia:()=>({matches:false}),setInterval:f=>{const id=++timerId;timers.set(id,f);return id;},clearInterval:id=>timers.delete(id),addEventListener:(n,f)=>winListeners[n]=f};
const context=vm.createContext({window,document,location,history:{pushState:(state,title,url)=>location.href=String(url)},navigator:{clipboard:{writeText:async()=>{}}},URL,URLSearchParams,console});
for(const file of ['lab-data.js','lab-guides.js','lab-engine.js','lab-ui.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
const $=id=>ids.get(id),tick=()=>[...timers.values()].forEach(f=>f());
assert.equal($('lab-loading').hidden,true);assert.equal($('lab-content').hidden,false);assert.equal($('lab-title').textContent,'Robot command queue');
for(const demo of window.LAB_CATALOG){$('demo-picker').value=demo.id;$('demo-picker').fire('change');assert.equal($('lab-title').textContent,demo.title);assert.equal($('reviewed-source-link').hidden,demo.course!=='CSCE 240');assert.equal($('input-error').textContent,'');assert($('lab-instructions').textContent.length>20);assert($('lab-output-help').textContent.length>20);for(const field of demo.fields){assert($('help-'+field.key).textContent.length>10);assert.equal($('field-'+field.key).getAttribute('aria-describedby'),'help-'+field.key);}$('finish').fire('click');assert.equal($('playback-state').textContent,'COMPLETE');assert($('result-explanation').textContent.length>0);assert($('step-count').textContent.length>0);assert($('structure-view').children.length>0);$('restart').fire('click');assert.equal($('playback-state').textContent,'READY');}
$('demo-picker').value='cpp-base';$('demo-picker').fire('change');$('step-next').fire('click');assert.equal($('playback-state').textContent,'PAUSED');$('step-back').fire('click');assert.equal($('playback-state').textContent,'READY');
const breakpoint=descendants($('code-window')).find(e=>e.tagName==='BUTTON'&&e.className.includes('line-number'));assert(breakpoint);breakpoint.fire('click');assert.equal($('breakpoint-count').textContent,'1 breakpoint');$('play').fire('click');for(let i=0;i<30&&timers.size;i++)tick();assert.equal($('playback-state').textContent,'BREAKPOINT');$('clear-breakpoints').fire('click');assert.equal($('breakpoint-count').textContent,'0 breakpoints');
$('play').fire('click');tick();$('play').fire('click');assert.equal(timers.size,0);
$('timeline').value='2';$('timeline').fire('input');assert.equal($('step-count').textContent.split(' /')[0],'Step 2');
$('field-numbers').value='111:2,77:8';$('field-numbers').fire('input');assert.equal($('input-pending').hidden,false);$('demo-form').fire('submit');$('finish').fire('click');assert($('console-output').textContent.startsWith('7\n63\n'));assert($('console-output').textContent.includes('2nd value entered (63)'));assert($('result-explanation').textContent.includes('entry 2 (63)'));
$('field-numbers').value='invalid';$('demo-form').fire('submit');assert($('input-error').textContent.includes('value:base'));$('restore-example').fire('click');assert.equal($('input-error').textContent,'');
$('demo-picker').value='java-games';$('demo-picker').fire('change');$('field-records').value='<img src=x>:PC';$('demo-form').fire('submit');$('finish').fire('click');assert($('console-output').textContent.includes('<img src=x>'));assert(!descendants($('structure-view')).some(n=>n.tagName==='IMG'));
$('play').fire('click');document.hidden=true;docListeners.visibilitychange();assert.equal(timers.size,0);
console.log('PASS: UI initializes all 16 labs; step/back/end/restart; input rebuild and errors; breakpoints; play/pause; timeline; visibility pause; untrusted text rendered without HTML execution');

// Search narrows navigation without interrupting the current lab.
$('lab-search').value='zz-no-match';$('lab-search').fire('input');
assert($('lab-filter-status').textContent.startsWith('No labs found'));
assert(descendants($('lab-navigation')).filter(n=>n.tagName==='A').every(n=>n.hidden));
$('lab-search').value='';$('lab-search').fire('input');
$('course-filter').value='CSCE 240';$('course-filter').fire('change');
assert.equal($('lab-filter-status').textContent,'5 labs found');
$('course-filter').value='CSCE 145';$('course-filter').fire('change');
assert.equal($('lab-filter-status').textContent,'11 labs found');
$('lab-search').value='graph';$('lab-search').fire('input');
assert.equal($('lab-filter-status').textContent,'1 lab found');
$('demo-picker').value='cpp-base';$('demo-picker').fire('change');
$('field-numbers').value='111:2,77:8';$('field-numbers').fire('input');$('run-result').fire('click');
assert.equal($('playback-state').textContent,'COMPLETE');
assert($('console-output').textContent.includes('2nd value entered (63)'));
assert.equal($('input-pending').hidden,true);
const previousOutput=$('console-output').textContent;
$('field-numbers').value='invalid';$('run-result').fire('click');
assert.equal($('console-output').textContent,previousOutput);
assert($('input-error').textContent.length>0);
assert($('input-error').focused);
console.log('PASS: search, language filters, empty results, run-to-result applies edited inputs, invalid inputs retain previous results');
