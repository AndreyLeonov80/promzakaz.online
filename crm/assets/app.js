
(function(){
var list=document.getElementById('list');
if(list){var q=document.getElementById('q'),seg=document.getElementById('seg'),so=document.getElementById('sort'),cnt=document.getElementById('cnt'),pr='';
function run(){var t=q.value.toLowerCase(),s=seg.value,items=[].slice.call(list.children);
items.sort(function(a,b){return so.value=='n'?a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent,'ru'):b.dataset.s-a.dataset.s}).forEach(function(x){list.appendChild(x)});
var n=0;items.forEach(function(x){var ok=(!t||x.dataset.t.indexOf(t)>-1)&&(!s||x.dataset.seg.split(' ').indexOf(s)>-1)&&(!pr||x.dataset.p==pr);x.style.display=ok?'':'none';if(ok)n++});cnt.textContent='Показано: '+n+' из '+items.length}
[q,seg,so].forEach(function(el){el.addEventListener('input',run)});
document.getElementById('pf').addEventListener('click',function(e){if(e.target.tagName!='BUTTON')return;pr=e.target.dataset.p;[].forEach.call(this.children,function(b){b.classList.toggle('on',b===e.target)});run()});
run();
if(location.hash){var el=document.querySelector(location.hash);if(el){var d=el.querySelector('details');if(d)d.open=true;setTimeout(function(){el.scrollIntoView({block:'center'})},100);el.style.outline='3px solid #ff6b35'}}}
[].forEach.call(document.querySelectorAll('.copy'),function(b){b.addEventListener('click',function(){var t=b.previousElementSibling.textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='Скопировано ✓'},function(){var r=document.createRange();r.selectNode(b.previousElementSibling);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Выделено — нажмите Ctrl+C'})})});
var trk=document.getElementById('trk');
if(trk){var K='investscore-tracker',D={};try{D=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}}
[].forEach.call(trk.querySelectorAll('tbody tr'),function(tr){var id=tr.dataset.id;D[id]=D[id]||{};[].forEach.call(tr.querySelectorAll('[data-f]'),function(f){if(D[id][f.dataset.f])f.value=D[id][f.dataset.f];f.addEventListener('input',function(){D[id][f.dataset.f]=f.value;save()})})});
document.getElementById('exp').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D,null,2)],{type:'application/json'}));a.download='tracker.json';a.click()};
document.getElementById('clr').onclick=function(){if(confirm('Очистить все заметки?')){D={};save();location.reload()}}}
})();
