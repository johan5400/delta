/* BOX CREW — animation d'ouverture du juge (entry.html et judge.html). Première chose visible, rien n'est lu ni écrit dans la base.
   Un toucher la ferme ; un heat en cours ou qui part la coupe. Dite sur l'accueil, elle n'est pas répétée juste après dans l'appli juge ; un nouveau scan la relance toujours. */
(function(){
var DEBUT=[
  'Sans toi, pas de score. Sans score, pas de podium.','Aujourd’hui, chaque rep compte. Et c’est toi qui les comptes.','Les athlètes donnent tout. Ils comptent sur ton œil.',
  'Même standard pour tous, du premier au dernier heat.','Un no-rep juste vaut mieux qu’une rep offerte.','Ils s’entraînent depuis des mois pour ces quelques minutes.',
  'Un bon juge, on lui fait confiance dès la première rep.','Le chrono donne le temps. Toi, tu donnes la vérité.','Ta ligne, ton athlète, ton regard.',
  'Derrière chaque podium, il y a un juge qui a bien compté.','Ta voix claire vaut mille gestes.','Une compétition juste commence par toi.',
  'Ils soulèvent la barre. Toi, tu tiens le niveau.','Tu es au meilleur endroit de la box : au bord de l’action.','Le plus beau des « up ! », c’est celui que tu valides.',
  'Calme, précis, bienveillant : voilà un grand juge.','Un regard affûté, et tout le monde se dépasse.','Aujourd’hui, tu fais partie de leur meilleur souvenir.',
  'Ton exigence, c’est ton respect pour leur effort.','Chaque « bien joué » de ta part leur redonne du souffle.','Les règles sont claires, ton œil aussi.',
  'Ils se battent contre le chrono. Toi, tu veilles sur le jeu.','Les reps passent, la justesse reste.','Quand tout s’accélère, c’est toi qui gardes le cap.',
  'Une rep propre se voit. Et toi, tu la vois.','Tu ne comptes pas des chiffres, tu comptes des efforts.','Le public regarde le show. Toi, tu le rends juste.',
  'Un heat bien jugé, c’est un athlète qui repart fier.','La box vibre, et tu es en plein milieu.','Chaque ligne a besoin de quelqu’un de solide. C’est toi.',
  'Ton attention fait gagner tout le monde.','Un mot d’encouragement, et la dernière rep passe.','La fatigue monte pour eux. Ta concentration les porte.',
  'Avec toi au bord de la ligne, la compétition est entre de bonnes mains.','Du premier « go » à la dernière seconde, tu fais la différence.','Les grands moments ont toujours un témoin. Aujourd’hui, c’est toi.',
  'Tu connais les standards. Fais-toi confiance.','On se souvient des bons juges. Surtout les athlètes.','Une belle journée de compétition, ça se construit rep par rep.',
  'Le sport est plus beau quand il est bien jugé.'];
var FIN=['À toi de jouer !','Bon judging !','Régale-toi !','On compte sur toi !','C’est parti !','Montre-leur la voie !','Belle journée à toi !','Garde l’œil ouvert !','Fais-toi plaisir !','Allez, on y va !',
  'Tu vas assurer !','Place au spectacle !','La ligne est à toi !','Merci d’être là !','En avant !','Donne le ton !','Savoure chaque heat !','Que la fête commence !','On est ensemble !','Fais vibrer ta ligne !'];
var E=null, tm=null, t0=0, tNom=0, surFin=null;
function h(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
// Phrase du jour : 40 × 20 = 800. Le premier passage du jour (heat + ligne) est propre à chaque juge → jamais la même pour deux juges.
function phrase(liste,id,jour){
  var c=0, L=(liste||[]).filter(function(a){ return a&&a.globalNum>0&&(!jour||!a.jour||String(a.jour)===String(jour)); }).sort(function(a,b){ return a.globalNum-b.globalNum; });
  if(L.length) c=(+L[0].globalNum)*12+(parseInt(L[0].lane,10)||0);
  else { var t=String(id||'')+new Date().toDateString(); for(var i=0;i<t.length;i++) c=(c*31+t.charCodeAt(i))%1000003; }
  var n=(c*273)%800; return [DEBUT[n%40],FIN[Math.floor(n/40)]];
}
function deja(){ return /(?:^|; )bcBonjour=1/.test(document.cookie); }
function fin(){
  clearInterval(tm); if(!E) return; var e=E, f=surFin; E=null; surFin=null;
  e.style.pointerEvents='none'; e.style.transition='opacity .3s'; e.style.opacity='0'; setTimeout(function(){ e.remove(); },320); if(f) try{ f(); }catch(x){}
}
// le nom et la phrase entrent quand le logo est en place
function nomme(prenom,ph){
  if(!E||E.dataset.nom) return; E.dataset.nom='1'; prenom=String(prenom||'').trim();
  E.querySelector('.b').innerHTML='<h1><span>Bonjour</span>'+(prenom?'<span style="font-size:min('+Math.max(9,Math.min(22,Math.round(200/Math.max(1,prenom.length))))+'vw,88px)">'+h(prenom)+'</span>':'')+'</h1><p>'+h(ph[0])+'<br>'+h(ph[1])+'</p>';
  var d=Math.max(0,1600-(t0?Date.now()-t0:0)); setTimeout(function(){ if(E){ E.classList.add('nom'); tNom=Date.now(); } },d);
}
function ouvre(o){   // o.presse() : vrai = pas le moment ; o.fin : appelé à la fermeture
  o=o||{}; if(E||(deja()&&!o.toujours)||(o.presse&&o.presse())) return false;
  try{ document.cookie='bcBonjour=1;max-age=180;path=/;SameSite=Lax'; }catch(x){}
  var calme=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  E=document.createElement('div'); E.id='ji'; surFin=o.fin||null; t0=0; tNom=0;
  E.innerHTML='<style>@font-face{font-family:BCBebas;src:url(assets/bebas-neue.woff2);font-display:block}@property --ji{syntax:"<angle>";inherits:true;initial-value:0deg}'
    +'#ji{position:fixed;inset:0;z-index:99998;background:#000;overflow:hidden;color:#fff;text-align:center}#ji .l *,#ji .l,#ji .f{animation-play-state:paused}#ji.go .l,#ji.go .l *,#ji.go .f{animation-play-state:running}'
    +'#ji .l{position:absolute;left:50%;top:40%;width:350px;height:266px;margin:-106px 0 0 -175px;animation:jimonte .7s 1.45s cubic-bezier(.2,.8,.2,1) both}'
    +'#ji .t{position:absolute;inset:0;--ji:0deg;animation:jitour 1.1s .1s cubic-bezier(.45,.05,.35,1) both}'
    +'#ji img{width:100%;height:100%;display:block;-webkit-mask:conic-gradient(from 0deg at 49.5% 40%,#000 var(--ji),transparent var(--ji));mask:conic-gradient(from 0deg at 49.5% 40%,#000 var(--ji),transparent var(--ji))}'
    +'#ji .h{position:absolute;left:50%;top:40%;width:4px;height:185px;margin:-185px 0 0 -2px;transform-origin:50% 100%;transform:rotate(var(--ji));background:linear-gradient(#F0C466,#C4983A 60%,transparent);border-radius:4px;animation:jifin .2s 1.15s both}'
    +'#ji .f{position:absolute;left:50%;top:40%;width:900px;height:900px;margin:-450px 0 0 -450px;border-radius:50%;background:radial-gradient(circle,#F6D68A 0,rgba(196,152,58,.55) 28%,transparent 65%);animation:jiflash .75s 1.15s ease-out both}'
    +'#ji .b{position:absolute;left:20px;right:20px;top:43%;opacity:0}#ji.nom .b{opacity:1}#ji h1{font:400 min(22vw,88px)/.95 BCBebas,Impact,sans-serif;letter-spacing:0;text-transform:uppercase;margin:0;color:#fff}'
    +'#ji h1 span{display:block;white-space:nowrap}#ji.nom h1 span{animation:jimot .5s cubic-bezier(.15,.85,.25,1) both}#ji h1 span+span{color:#D9AC4A}#ji.nom h1 span+span{animation-delay:.15s}'
    +'#ji p{font:600 22px/1.32 Barlow,Arial,sans-serif;margin:18px auto 0;max-width:330px;text-wrap:balance;color:#fff}#ji.nom p{animation:jidoux .5s .55s ease-out both}'
    +'@keyframes jitour{from{--ji:0deg}to{--ji:360deg}}@keyframes jifin{to{opacity:0}}@keyframes jiflash{0%{opacity:0;transform:scale(.2)}25%{opacity:.95}100%{opacity:0;transform:scale(1.25)}}'
    +'@keyframes jimonte{to{transform:translateY(-150px) scale(.72)}}@keyframes jimot{from{opacity:0;transform:translateY(45px) scale(.9)}}@keyframes jidoux{from{opacity:0;transform:translateY(12px)}}@keyframes jifondu{from{opacity:0}}'
    +'@media(max-height:620px){#ji .l,#ji .f{top:30%}#ji h1{font-size:60px}#ji .b{top:46%}#ji p{font-size:19px;margin-top:10px}@keyframes jimonte{to{transform:translateY(-70px) scale(.6)}}}'
    // téléphone réglé sur « animations réduites » (parfois l'économie de batterie) : même écran, en simple fondu
    +(calme?'#ji .t{animation:none;--ji:360deg}#ji .h,#ji .f{display:none}#ji .l{animation:jifondu .8s both;transform:translateY(-150px) scale(.72)}#ji.nom h1 span,#ji.nom p{animation-name:jifondu}':'')
    +'</style><div class="l"><div class="t"><img alt="BOX CREW"><i class="h"></i></div></div><div class="f"></div><div class="b"></div>';
  E.onclick=fin; document.body.appendChild(E);
  var ouvert=Date.now(), im=E.querySelector('img');
  function go(){ if(!t0&&E){ t0=Date.now(); E.classList.add('go'); } }
  im.onload=go; im.onerror=function(){ im.style.visibility='hidden'; go(); }; im.src='assets/logo-juge-3d.webp';
  clearInterval(tm); tm=setInterval(function(){
    var t=Date.now(); if(!t0&&t-ouvert>1200) go();                         // logo lent : on n'attend pas
    if(o.presse&&o.presse()) return fin();
    if(E&&!E.dataset.nom&&t0&&t-t0>4000) nomme(o.prenom||'',phrase(null,''));   // nom pas encore arrivé : bonjour quand même
    if(tNom&&t-tNom>4200) fin();
  },120);
  return true;
}
function oublie(){ try{ document.cookie='bcBonjour=;max-age=0;path=/;SameSite=Lax'; }catch(x){} }
window.BCbonjour={ouvre:ouvre,oublie:oublie,nomme:nomme,fin:fin,deja:deja,phrase:phrase,enCours:function(){ return !!E; }};
})();
