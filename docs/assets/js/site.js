(function(){
function init(){var d=document,$=function(i){return d.getElementById(i)};
var ps=$('ps');if(ps){var S=[
['Sound',14,76,'Smooth walls, a full opening and tight joints. A line like this clears easily and stays clear.','Cleaning handles most clogs, and a camera look every few years is plenty.',0],
['Light scale',14,68,'A thin crust of rust and deposits starts to form, mostly along the bottom and sides.','Drains still work but may slow after heavy use. Cleaning helps, and the clogs may return sooner.',0],
['Heavy scale',12,54,'Thick bumps of scale narrow the opening a lot and catch grease and paper.','Repeat clogs are likely. A camera shows whether cleaning, lining or replacement fits.',0],
['Thin wall',5,60,'The metal itself has worn thin, with scale inside and rust outside.','The pipe may not hold a liner or take hard cleaning. A plumber will want to see the camera video before choosing a method.',0],
['Cracked',5,58,'A crack runs through the wall, so water and soil can pass in or out.','A leak or a broken section usually needs a spot repair or replacement. Cleaning will not fix it.',1]];
var cur=0,bs=ps.querySelectorAll('button');
function show(k){var s=S[k];$('pb').setAttribute('r',90-s[1]);$('pf').setAttribute('r',s[2]);$('pc').setAttribute('opacity',s[5]?'1':'0');
$('pa').textContent=Math.round(Math.pow(s[2]/76,2)*100)+'%';
$('po').innerHTML='<b>'+s[0]+'.</b> '+s[3]+' '+s[4]}
bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');show(parseInt(b.dataset.k,10))}});show(0)}
var k1=$('k1');if(k1){var F=['k1','k2','k3','k4','k5'];
var fm=function(x){return (x<0?'-':'')+'$'+Math.abs(Math.round(x)).toLocaleString('en-US')};
var calc=function(){var v=F.map(function(i){return parseFloat($(i).value)}),o=['a1','a2','a3','a4'];
var bad=function(m){$('big').textContent='Check the numbers';o.forEach(function(i){$(i).textContent='-'});$('vd').textContent=m};
if(v.some(isNaN)||v[0]<5||v[0]>300||v[1]<1||v[1]>2000||v[2]<1||v[2]>2000||v[3]<0||v[3]>5000||v[4]<0||v[4]>100000){bad('Enter a length from 5 to 300 feet, prices per foot from 1 to 2,000 dollars, a camera cost from 0 to 5,000 and restoration from 0 to 100,000.');return}
var li=v[0]*v[1]+v[3],re=v[0]*v[2]+v[3]+v[4],pc=li/re*100;
$('a1').textContent=fm(li);$('a2').textContent=fm(re);$('a3').textContent=fm(re-li);$('a4').textContent=pc.toFixed(1)+'%';
if(pc<=50){$('big').textContent='Lining costs much less here';$('vd').textContent='Lining comes to half of the replacement total or less in these numbers. Ask a plumber whether your pipe can host a liner at all.'}
else if(pc<100){$('big').textContent='Lining costs somewhat less here';$('vd').textContent='Lining is cheaper but not by a wide margin. Compare warranties, what each method fixes and how long each should last.'}
else{$('big').textContent='Replacement costs the same or less';$('vd').textContent='In these numbers replacement is no more expensive than lining. Check that both quotes cover the same length and the same work.'}};
F.forEach(function(i){$(i).addEventListener('input',calc)});
d.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){var v=b.dataset.p.split(',');F.forEach(function(id,j){$(id).value=v[j]});d.querySelectorAll('[data-p]').forEach(function(x){x.classList.remove('on')});b.classList.add('on');calc()}});calc()}
var cf=$('cf');if(cf){var m=$('msg'),ct=$('cnt');m.addEventListener('input',function(){ct.textContent=m.value.length+' / 800'});
var tp='Question about a guide';d.querySelectorAll('.chips.tp button').forEach(function(b){b.onclick=function(){d.querySelectorAll('.chips.tp button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');tp=b.textContent}});
cf.addEventListener('submit',function(ev){ev.preventDefault();var ok=true,nm=$('nm').value.trim(),em=$('em').value.trim(),ms=m.value.trim();
var s=function(i,t){$(i).textContent=t;if(t)ok=false};
s('e1',nm.length<2?'Please enter your name.':'');s('e2',/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(em)?'':'Please enter a valid email address.');s('e3',ms.length<10?'Please write at least 10 characters.':'');
if(ok){$('who').textContent=nm;$('tpc').textContent=tp;$('sent').classList.add('show');cf.reset();ct.textContent='0 / 800'}})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
