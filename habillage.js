/* HABILLAGE CLAIR DE L'ADMIN — ne change que l'apparence. Pour revenir en arrière : retirer habillage.css et habillage.js de index.html. */
(function(){
'use strict';
var COUL={g0:'#66727f',g1:'#2F6FE0',g2:'#16906A',g3:'#B9770E',g4:'#CC3B50'};   // simple filet de couleur du groupe
var EMO=/[\u2300-\u27BF\u2B00-\u2BFF]|\p{Extended_Pictographic}/u;
var MOT={'Imprimer scorecards de ce WOD':'Imprimer','Configurer les tiebreaks':'Tiebreak','Dupliquer':'Dupliquer','Supprimer':'Supprimer','Éditer en détail':'Modifier','Ouvrir la fiche du bénévole':'Fiche complète','Inverser':'Échanger','Retirer du live':'Retirer','Monter':'Monter','Descendre':'Descendre','Qui a modifié ce score ?':'Historique'};
var DES={'🔄':'Actualiser','✓':'Présent','⏰':'Retard','✗':'Absent','🗑':'Supprimer','⧉':'Dupliquer','✏':'Modifier','✏️':'Modifier'};
var HORS='#mail-choix,#ben-modal,#ben-modal *,.acc-hero,.acc-steps,.acc-jx,.bande,#build,#guide,#trophees,.an-vues,script,style,option,svg,canvas,iframe';
var FORT='#1F5FCC';   // boutons et choix actifs : bleu partout
/* Étiquettes et textes : on garde la teinte d'origine, en version douce (fond pâle) ou foncée (texte lisible) */
function pale(x){return 'hsl('+Math.round(x.h)+',75%,92%)';}
function fonce(x){return 'hsl('+Math.round(x.h)+',75%,'+(x.h>25&&x.h<200?25:x.h<300?34:30)+'%)';}
var T='g0', OBS=null, attente=new Set(), prevu=0;
function H(c){var m=(c||'').match(/[\d.]+/g);if(!m)return{a:0,l:0,s:0,h:0,d:0};var r=m[0]/255,g=m[1]/255,b=m[2]/255,a=m[3]===undefined?1:+m[3],M=Math.max(r,g,b),n=Math.min(r,g,b),d=M-n,l=(M+n)/2,h=0;if(d)h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;return{h:h*60,s:d?d/(1-Math.abs(2*l-1)):0,l:l,a:a,d:d};}
function nom(t){return t.replace(/[^\p{L} ]/gu,'').trim();}
/* On retient le style d'origine : si l'appli change une couleur (bouton choisi, juge absent…), on repart de sa valeur. */
function rend(e){var s=e._hs;if(s){for(var k in s){if(e.style.getPropertyValue(k)===s[k].v&&e.style.getPropertyPriority(k)==='important'){if(s[k].o)e.style.setProperty(k,s[k].o,s[k].p);else e.style.removeProperty(k);}}if(s.background&&s.background.t&&e.style.background===''){e.style.background=s.background.t;}}e._hs=null;e._hd=undefined;e.classList&&e.classList.remove('carte');}
function pose(e,k,v){var s=e._hs||(e._hs={}),o=e.style.getPropertyValue(k),p=e.style.getPropertyPriority(k);e.style.setProperty(k,v,'important');s[k]={o:o,p:p,v:e.style.getPropertyValue(k)};}
function mots(R){R.querySelectorAll('button').forEach(function(e){var t=e.textContent.trim();if(!t||/\p{L}{2}/u.test(t)||e.closest('#build,#guide,#trophees'))return;var m=MOT[e.title]||DES[t.replace('\uFE0F','')];if(!m)return;e.textContent=(/^[✓⏰✗]/.test(t)?t+' ':'')+m;e.classList.add('mot');});}
function bande(S){if(S.id==='guide'||S.querySelector('.acc-hero'))return;var b=S.querySelector(S.id==='printcenter'?':scope>div':':scope>div:first-child');
 if(S.getBoundingClientRect().left<10&&!S.dataset.marge){S.dataset.marge=1;S.classList.add('marge');}
 var TIT={config:'Configuration'}[S.id];
 if(TIT){var t=[].find.call(S.querySelectorAll('*'),function(e){return e.offsetWidth&&![].some.call(e.children,function(c){return c.children.length;})&&nom(e.textContent.replace(/['’]/g,' '))===nom(TIT.replace(/['’]/g,' '));});while(t&&t.parentElement!==S&&t.parentElement.children.length===1)t=t.parentElement;if(!t)return;b=t;while(b.parentElement!==S&&b.offsetWidth<S.offsetWidth*.55)b=b.parentElement;t.classList.add('t1');if(t.nextElementSibling)t.nextElementSibling.classList.add('t2');b.classList.add('cfg');}
 else{var h=b&&b.firstElementChild;if(h&&/font-size:\s*20px/.test(h.getAttribute('style')||''))h=b;if(!h||h.children.length<2||!/font-size:\s*20px/.test(h.children[0].getAttribute('style')||''))return;h.children[0].classList.add('t1');h.children[1].classList.add('t2');}
 b.querySelectorAll('.t1').forEach(function(t){var k=t.firstChild;if(k&&k.nodeType===3)k.nodeValue=k.nodeValue.replace(/^[^\p{L}\d]+/u,'');});b.classList.add('bande');var V={config:'rack',build:'rack',programme:'barres',categories:'couloirs',benevoles:'gradins',sponsors:'ecran',planning:'gradins','planning-juge':'couloirs','planning-hj':'couloirs',synoptique:'rack',printcenter:'regie',mailcenter:'regie',qrcodes:'ecran',jourj:'regie','classement-admin':'podium',analyse:'podium'}[S.id]||'barres';b.style.setProperty('--vue','url('+new URL('assets/vue-'+V+'.webp',document.baseURI).href+')');var L=[].slice.call(document.querySelectorAll('.tabs .tab')),n=L[L.findIndex(function(x){return x.classList.contains('active');})+1];
 if(n&&/g[123]/.test(T)&&!b.querySelector('.suite')){var z=document.createElement('button');z.type='button';z.className='suite no-print';z.textContent='Suivant : '+nom(n.textContent)+' →';z.onclick=function(){n.click();window.scrollTo(0,0);};b.appendChild(z);}}
function liste(R){return [R].concat([].slice.call(R.querySelectorAll('*'))).filter(function(e){return e.style&&!e.closest(HORS);});}
function peint(R){
 var racine=R.closest('.sheet.active,.modal');if(!racine)return;
 var E=liste(R);E.forEach(rend);mots(R);E=E.filter(function(e){return e.isConnected&&e!==racine&&e.offsetWidth;});
 var D=E.map(function(e){var c=getComputedStyle(e),bg=c.backgroundColor;if(/gradient/.test(c.backgroundImage)){var m=c.backgroundImage.match(/rgba?\([^)]+\)/);if(m)bg=m[0];}return{e:e,b:H(bg),c:H(c.color),q:H(c.borderTopColor),w:e.offsetWidth,h:e.offsetHeight,f:parseFloat(c.fontSize),t:(e.textContent||'').trim().slice(0,80),n:e.textContent.length};});
 D.forEach(function(x){var e=x.e,b=x.b,t=x.t;if(b.a<.03)return;var B=e.tagName==='BUTTON',gros=x.w>220&&x.h>40&&!/^(BUTTON|TD|TR|TH|THEAD|INPUT|TEXTAREA|SELECT)$/.test(e.tagName);
  function F(c,s){pose(e,'background',c);e._hd=s;}
  if(/^(TR|TD|TH|THEAD)$/.test(e.tagName))return F(b.l>.985?'#fff':'#F4F7FB',0);
  if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)){if(!/color|checkbox|radio|range|file/.test(e.type))F('#fff',0);return;}
  if(!x.n&&b.s>.3&&b.a>.5&&(x.h<=40&&x.w<=40||x.h<=10))return; /* pastilles et barres : couleur de la catégorie */
  var vert=b.h>90&&b.h<175&&b.s>.25,rouge=(b.h<14||b.h>350)&&b.s>.4,cat=b.h>272&&b.h<346&&/^HEAT|^\d+$/.test(t);
  if(b.a<.45||b.l>.82){if(gros){if(e.parentElement.closest('.carte')||racine.classList.contains('modal'))F(b.d>.02||b.l<.97?'#F4F7FB':'#fff',0);else{e.classList.add('carte');e._hd=0;}}else F(vert&&b.d>.04?'#DDF3E7':rouge&&b.d>.03?'#FCE4E4':b.s>.3&&b.d>.03&&x.n<60?pale(b):'#EEF2F8',0);}
  else if(/\d+\s*\/\s*2$/.test(t)&&x.n<40&&(b.h<50||b.h>350)&&b.s>.5){var n=parseInt(e.lastElementChild?e.lastElementChild.textContent.trim():'0',10)||0;F(n?'#FFB637':'#C8283C',n?0:1);}
  else if(/PAUSE/.test(t)&&x.n<30)F('#FFE3AE',0);
  else if(/^H\d+ ?✓$/.test(t))F('#16805C',1);
  else if(B&&/Retard/.test(t))F('#FFA22E',2);
  else if(cat)F('hsl('+Math.round(b.h)+',78%,42%)',1);
  else if(B&&/^\s*[+＋➕]/.test(t))F('#FF6A1A',2);
  else if(vert)F(B&&!/[✓✔]|Valid|Présent/.test(t)?'var(--c)':'#16805C',1);
  else if(rouge&&B&&b.l>.3&&!/Jour/.test(t))F('#C8283C',1);
  else if(gros){if(racine.classList.contains('modal'))F('#fff',0);else{F('#fff',0);e.classList.add('carte');}}
  else if(!B&&b.s>.35&&b.l>.2&&x.n<60)F(fonce(b),1);
  else if(!B&&x.h>80&&x.w>120)F('#1b232c',1);
  else if(b.s>.2||b.l<.3)F('var(--c)',1);});
 D.forEach(function(x){var e=x.e,c=x.c,a=e,d=0;while(a&&a!==racine){if(a._hd!==undefined){d=a._hd;break;}a=a.parentElement;}
  if(/^(INPUT)$/.test(e.tagName)&&/color|checkbox|radio|range/.test(e.type))return;
  var vert=c.h>90&&c.h<175&&c.s>.3,rouge=(c.h<14||c.h>350)&&c.s>.5,mot=e.classList.contains('mot');
  pose(e,'color',d===2?'#1E0B00':d?'#fff':mot&&x.t==='Supprimer'?'#B01E31':vert?'#08683F':rouge?'#B01E31':c.s>.4&&c.l>.22&&c.l<.75&&c.d>.2?fonce(c):(c.l<.32||x.f>12.5)?'#101A2E':'#34425C');
  if([].some.call(e.childNodes,function(k){return k.nodeType===3&&EMO.test(k.nodeValue);})){pose(e,'font-family','BCicones,'+getComputedStyle(e).fontFamily);}
  if(x.q.a>0)pose(e,'border-color','#DCE3EE');
  if(!mot&&x.f<12&&!/^\W*$/.test(x.t))pose(e,'font-size',x.f<11?'11.5px':'12px');
  if(e.tagName==='BUTTON'||!e.classList.contains('carte'))pose(e,'box-shadow','none');});}
var nb=0;
function passe(){prevu=0;nb++;if(OBS)OBS.disconnect();try{var R=[].slice.call(attente);attente.forEach(function(x){});R=Array.from(attente);attente.clear();
  R=R.filter(function(e){return e.isConnected;});R=R.filter(function(e){return !R.some(function(p){return p!==e&&p.contains(e);});});
  var a=document.querySelector('.tabs .tab.active');if(a){T=(a.closest('.tab-gr').className.match(/g\d/)||['g0'])[0];document.documentElement.style.setProperty('--c',FORT);document.documentElement.style.setProperty('--g',COUL[T]);}
  R.forEach(function(e){if(e.classList.contains('sheet')){if(!e.classList.contains('active'))return;bande(e);}peint(e);});
 }catch(x){if(window.console)console.warn('habillage',x);}ecoute();}
function demande(e){attente.add(e);if(!prevu)prevu=requestAnimationFrame(passe);}
function ecoute(){OBS.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style']});}
OBS=new MutationObserver(function(L){L.forEach(function(m){var e=m.target;if(e.nodeType!==1)e=e.parentElement;if(!e||!e.closest)return;if(e.classList.contains('sheet')&&m.type==='attributes')return demande(e);if(e.classList.contains('modal-bg')){e=e.querySelector('.modal');if(!e)return;}if(e.closest('.sheet.active,.modal')&&!e.closest(HORS))demande(e);});});
function tout(){document.querySelectorAll('.sheet.active,.modal').forEach(demande);}
/* À l'impression, on rend les couleurs d'origine : les feuilles ne changent pas. */
window.__hab={passes:function(){return nb;}};
window.addEventListener('beforeprint',function(){OBS.disconnect();document.querySelectorAll('.sheet *,.modal *').forEach(function(e){if(e._hs)rend(e);});});
window.addEventListener('afterprint',function(){ecoute();tout();});
ecoute();tout();
})();
