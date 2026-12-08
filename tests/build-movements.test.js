const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({args:['--no-sandbox']});
  const p = await b.newPage();
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route('**/*', r => { const u=r.request().url();
    if(u.startsWith('file://')) return r.continue();
    if(/googleapis\.com\/css/.test(u)) return r.fulfill({status:200,contentType:'text/css',body:''});
    if(/gstatic|\.woff|\.ttf|\.png|\.jpg|\.svg|\.ico/.test(u)) return r.abort();
    return r.fulfill({status:200,contentType:'application/javascript',body:'/*s*/'});
  });
  await p.goto('file://'+path.join('/home/claude/delta','index.html'),{waitUntil:'domcontentloaded'});
  await p.waitForTimeout(300);
  const res = await p.evaluate(() => {
    const CID='c1';
    function mv(nom,type,kg,tgt,unit){return {nom:nom,type:type||'reps',qty:10,ergoTarget:tgt||0,ergoUnit:unit||'',poids:(kg!=null)?{['cat_'+CID]:kg}:{}};}
    // classify ONE movement -> return which bucket it lands in
    function bucket(nom,type,kg,tgt,unit){
      const eq=_buildEquipForCat({mouvements:[mv(nom,type,kg,tgt,unit)]}, CID);
      if(eq.ergos.length) return 'ergo';
      if(eq.corridors.length && !eq.gear.length && !eq.stations.length) return 'corridor';
      if(eq.corridors.length) return 'corridor+'+(eq.gear.map(g=>g.type).concat(eq.stations.map(s=>s.key)).join(','));
      if(eq.gear.length) return eq.gear.map(g=>g.type).join(',');
      if(eq.stations.length) return 'station:'+eq.stations.map(s=>s.key).join(',');
      return 'NONE';
    }
    // expected buckets
    const cases = [
      // movement, type, kg, tgt, unit, expected
      // --- ERGOS ---
      ['Row','ergo',null,500,'m','ergo'],
      ['Cal Row','ergo',null,20,'cal','ergo'],
      ['Assault Bike','ergo',null,20,'cal','ergo'],
      ['Echo Bike','ergo',null,15,'cal','ergo'],
      ['BikeErg','ergo',null,1000,'m','ergo'],
      ['SkiErg','ergo',null,500,'m','ergo'],
      ['Ski','ergo',null,500,'m','ergo'],
      ['Rameur','ergo',null,1000,'m','ergo'],
      // --- RUN / moves ---
      ['Run','run',null,400,'m','corridor'],
      ['Shuttle run','run',null,10,'m','corridor'],
      ['400m Run','reps',null,400,'m','corridor'],
      ['Sprint','reps',null,0,'','corridor'],
      ['Sled push','reps','80kg',15,'m','corridor+sled_sled push'],
      ['Sled pull','reps','60kg',15,'m','corridor+sled_sled pull'],
      ['Farmers carry','reps','2x24kg',20,'m','corridor+sled_farmers carry'],
      ['Sandbag carry','reps','50kg',20,'m','corridor+sled_sandbag carry'],
      ['Yoke carry','reps','150kg',10,'m','corridor+sled_yoke carry'],
      // --- RIG (bar gymnastics), even weighted ---
      ['Pull-up','reps',null,0,'','station:rig'],
      ['Pull up','reps',null,0,'','station:rig'],
      ['Chin-up','reps',null,0,'','station:rig'],
      ['Weighted pull-up','reps','16kg',0,'','station:rig'],
      ['Chest-to-bar','reps',null,0,'','station:rig'],
      ['Bar Muscle-up','reps',null,0,'','station:rig'],
      ['Toes-to-bar','reps',null,0,'','station:rig'],
      ['T2B','reps',null,0,'','station:rig'],
      ['Knee-to-elbow','reps',null,0,'','station:rig'],
      ['Kipping pull-up','reps',null,0,'','station:rig'],
      // --- RINGS ---
      ['Ring muscle-up','reps',null,0,'','station:rings'],
      ['Ring dip','reps',null,0,'','station:rings'],
      ['Ring row','reps',null,0,'','station:rings'],
      // --- ROPE climb ---
      ['Rope climb','reps',null,0,'','station:rope'],
      ['Legless rope climb','reps',null,0,'','station:rope'],
      ['Montée de corde','reps',null,0,'','station:rope'],
      // --- WALL ---
      ['Wall ball','reps','9kg',0,'','wb'],
      ['Wall walk','reps',null,0,'','station:wall_mur'],
      ['Handstand push-up','reps',null,0,'','station:wall_mur'],
      ['HSPU','reps',null,0,'','station:wall_mur'],
      ['Handstand walk','reps',null,10,'m','station:wall_mur'],
      // --- BOX / GHD / skip / battle ---
      ['Box jump','reps',null,0,'','station:box'],
      ['Box jump over','reps',null,0,'','station:box'],
      ['Step-up','reps',null,0,'','station:box'],
      ['GHD sit-up','reps',null,0,'','station:ghd'],
      ['Back extension','reps',null,0,'','station:ghd'],
      ['Double under','reps',null,0,'','station:rope_skip'],
      ['Single under','reps',null,0,'','station:rope_skip'],
      ['Battle rope','reps',null,0,'','station:battle'],
      // --- KB / DB ---
      ['KB swing','reps','24kg',0,'','kb'],
      ['Kettlebell swing','reps','24kg',0,'','kb'],
      ['Russian swing','reps','32kg',0,'','kb'],
      ['Goblet squat','reps','24kg',0,'','kb'],
      ['DB snatch','reps','22.5kg',0,'','db'],
      ['Dumbbell thruster','reps','2x22.5kg',0,'','db'],
      ['Devil press','reps','2x22.5kg DB',0,'','db'],
      // --- BARBELL (charged) ---
      ['Thruster','reps','43kg',0,'','bar'],
      ['Snatch','reps','60kg',0,'','bar'],
      ['Clean','reps','70kg',0,'','bar'],
      ['Clean and jerk','reps','80kg',0,'','bar'],
      ['Deadlift','reps','100kg',0,'','bar'],
      ['Back squat','reps','80kg',0,'','bar'],
      ['Front squat','reps','70kg',0,'','bar'],
      ['Overhead squat','reps','50kg',0,'','bar'],
      ['Push press','reps','50kg',0,'','bar'],
      ['Push jerk','reps','60kg',0,'','bar'],
      ['Strict press','reps','40kg',0,'','bar'],
      ['Power clean','reps','60kg',0,'','bar'],
      ['Hang snatch','reps','50kg',0,'','bar'],
      ['Good morning','reps','40kg',0,'','bar'],
      // --- BARBELL movement, NO charge -> TOUJOURS une barre (charge à définir) ---
      ['Snatch','reps',null,0,'','bar'],
      ['Thruster','reps',null,0,'','bar'],
      ['Overhead squat','reps',null,0,'','bar'],
      // --- BODYWEIGHT -> mat ---
      ['Burpee','reps',null,0,'','station:bw_burpee'],
      ['Burpee over bar','reps',null,0,'','station:bw_burpee over bar'],
      ['Air squat','reps',null,0,'','station:bw_air squat'],
      ['Push-up','reps',null,0,'','station:bw_push-up'],
      ['Sit-up','reps',null,0,'','station:bw_sit-up'],
      ['Walking lunge','reps',null,0,'','corridor+sled_walking lunge'], // lunge walk -> moves
      ['Pistol','reps',null,0,'','station:bw_pistol'],
      ['Mountain climber','reps',null,0,'','station:bw_mountain climber'],
      ['Plank','reps',null,0,'','station:bw_plank'],
      ['V-up','reps',null,0,'','station:bw_v-up'],
      ['Hollow hold','reps',null,0,'','station:bw_hollow hold']
    ];
    const out=[];
    cases.forEach(c=>{
      const got=bucket(c[0],c[1],c[2],c[3],c[4]);
      const exp=c[5];
      const ok = got===exp || (exp.indexOf('corridor')===0 && got.indexOf('corridor')===0);
      out.push({mv:c[0], charge:c[2]||'', exp:exp, got:got, ok:ok});
    });
    return out;
  });
  const fails = res.filter(r=>!r.ok);
  console.log('TOTAL', res.length, 'PASS', res.length-fails.length, 'FAIL', fails.length);
  if(fails.length){ console.log('--- FAILURES ---'); fails.forEach(f=>console.log(`  [${f.mv}] charge="${f.charge}"  expected=${f.exp}  got=${f.got}`)); }
  console.log('ERRS:', errs.length?errs.join('|'):'(none)');
  await b.close();
  process.exit(fails.length?1:0);
})();
