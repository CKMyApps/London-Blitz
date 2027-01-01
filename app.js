'use strict';
const $=id=>document.getElementById(id);
const words={
 en:{place:'London Blitz',start:'Start flight',help:'How to play',level:'Difficulty',up:'Climb',down:'Dive',drop:'Drop',best:'Best hits',hits:'Targets hit',time:'Flight time',pause:'Pause',soundOn:'Sound on',soundOff:'Sound off',helpTitle:'How to fly',helpCopy:'Hold ↑/↓ or W/S to climb or dive. Press Space to drop. On a touchscreen, use the three controls below.\n\nAim for the glowing diamonds. Blinking crosses mark incoming bursts. Your flight ends if you touch a burst or fly into the ground.',back:'Back',resume:'Resume',paused:'Flight paused',pauseCopy:'Your flight will continue from here.',menu:'Main menu',replay:'Fly again',report:'Flight report',flak:'You were shot down',low:'You flew too low',bombs:'Bombs dropped',possible:'Targets appeared',levelMinus:'Decrease difficulty',levelPlus:'Increase difficulty',lang:'Switch to Greek',ready:'Flight controls'},
 el:{place:'London Blitz',start:'Έναρξη πτήσης',help:'Οδηγίες',level:'Δυσκολία',up:'Άνοδος',down:'Κάθοδος',drop:'Ρίψη',best:'Ρεκόρ στόχων',hits:'Εύστοχες ρίψεις',time:'Χρόνος πτήσης',pause:'Παύση',soundOn:'Ήχος ενεργός',soundOff:'Ήχος κλειστός',helpTitle:'Χειρισμός',helpCopy:'Με ↑/↓ ή W/S ανεβαίνεις και κατεβαίνεις. Πάτα Space για ρίψη. Στην οθόνη αφής χρησιμοποίησε τα τρία κουμπιά στο κάτω μέρος.\n\nΣτόχευσε τους φωτεινούς ρόμβους. Οι σταυροί που αναβοσβήνουν προειδοποιούν για εκρήξεις. Η πτήση τελειώνει αν σε πετύχει έκρηξη ή αν πέσεις στο έδαφος.',back:'Πίσω',resume:'Συνέχεια',paused:'Πτήση σε παύση',pauseCopy:'Η πτήση σου θα συνεχιστεί από αυτό το σημείο.',menu:'Κύριο μενού',replay:'Νέα πτήση',report:'Απολογισμός πτήσης',flak:'Καταρρίφθηκες',low:'Πέταξες πολύ χαμηλά',bombs:'Βόμβες που έριξες',possible:'Στόχοι που εμφανίστηκαν',levelMinus:'Μείωση δυσκολίας',levelPlus:'Αύξηση δυσκολίας',lang:'Switch to English',ready:'Χειριστήρια πτήσης'}
};
Object.assign(words.en,{settings:'Settings',language:'Language',effects:'Sound effects',music:'Game music',services:'Music services',on:'On',off:'Off',display:'Display',full:'Fullscreen',support:'Support the game',credits:'About & credits',storyTitle:'London under the Blitz',story:'On 29 December 1940, fires lit the sky above London. From a rooftop, Herbert Mason photographed the dome of St Paul’s rising through the smoke. For the people sheltering below, it was another night of waiting for the all-clear.',takeoff:'Take off',normal:'Standard',enter:'Enter',exit:'Exit'});
Object.assign(words.el,{settings:'Ρυθμίσεις',language:'Γλώσσα',effects:'Ηχητικά εφέ',music:'Μουσική παιχνιδιού',services:'Υπηρεσίες μουσικής',on:'Ενεργή',off:'Κλειστή',display:'Εικόνα',full:'Πλήρης οθόνη',support:'Υποστήριξε το παιχνίδι',credits:'Πληροφορίες και συντελεστές',storyTitle:'Το Λονδίνο κάτω από τις βόμβες',story:'Τη νύχτα της 29ης Δεκεμβρίου 1940, οι φωτιές φώτισαν τον ουρανό του Λονδίνου. Από μια ταράτσα, ο Χέρμπερτ Μέισον φωτογράφισε τον τρούλο του Αγίου Παύλου να ξεπροβάλλει μέσα από τον καπνό. Στα καταφύγια, οι κάτοικοι περίμεναν να ακούσουν τη σειρήνα που θα σήμαινε τη λήξη του συναγερμού.',takeoff:'Απογείωση',normal:'Κανονική',enter:'Ενεργοποίηση',exit:'Έξοδος'});
words.el.air='Αναχαιτίσεις';words.en.air='Intercepts';
words.el.helpCopy+='\n\nΗ δυσκολία έχει 10 επίπεδα, από το 1 (εύκολο) έως το 10 (δύσκολο). Όσο ανεβαίνει, αυξάνεται η ταχύτητα του παιχνιδιού και τα εμπόδια εμφανίζονται συχνότερα.';
words.el.helpCopy+='\n\nΜε άμεσο χτύπημα καταστρέφεις και αντιαεροπορικά στον αέρα. Σε μία πτήση, μόνο οι επίγειοι στόχοι μετρούν για το Iron Cross: III στα 10, II στα 17, I στα 30.';
words.en.helpCopy+='\n\nDifficulty ranges from 1 (easiest) to 10 (hardest): higher levels make the arcade flight faster and obstacles more frequent.';
words.en.helpCopy+='\n\nA direct hit also destroys airborne flak. Ground hits alone in one flight earn the Iron Cross: III at 10, II at 17, I at 30.';
Object.assign(words.el,{records:'Στατιστικά',runs:'Ολοκληρωμένες πτήσεις',bestGround:'Ρεκόρ επίγειων στόχων',ground:'Επίγειοι στόχοι',ironCrossI:'Iron Cross I',ironCrossII:'Iron Cross II',ironCrossIII:'Iron Cross III',medalNote:'Η καταμέτρηση των Iron Cross ξεκινά από αυτή την ενημέρωση. Μετρά μόνο η υψηλότερη διάκριση κάθε ολοκληρωμένης πτήσης.'});
Object.assign(words.en,{records:'Statistics',runs:'Completed flights',bestGround:'Best ground hits',ground:'Ground targets hit',ironCrossI:'Iron Cross I',ironCrossII:'Iron Cross II',ironCrossIII:'Iron Cross III',medalNote:'Iron Cross counts start with this update. Each completed flight records only its highest award.'});
Object.assign(words.en,{aircraft:'Aircraft',altitude:'Altitude',capacity:'Hull',combo:'Streak',score:'Score',bestCombo:'Best streak',bestScore:'Best score',longest:'Longest flight',vibration:'Vibration',vibrationUnavailable:'Unavailable on this browser',clear:'Clear',cloudy:'Cloudy',fog:'Fog',rain:'Rain',standard:'Classic',silver:'Silver',midnight:'Midnight',olive:'Olive',selected:'Selected',selectSkin:'Select',locked:'Locked',unlockSilver:'Complete 3 flights',unlockMidnight:'Survive 120 seconds in one flight',unlockOlive:'Reach a streak of 5',unlocked:'New aircraft appearance unlocked',totalScore:'Total score',donateSkin:'Donate via PayPal',donateSkinNote:'Optional donation. Free unlock through play.'});
Object.assign(words.el,{aircraft:'Αεροσκάφη',altitude:'Υψόμετρο',capacity:'Αντοχή',combo:'Σερί',score:'Σκορ',bestCombo:'Ρεκόρ σερί',bestScore:'Ρεκόρ σκορ',longest:'Μεγαλύτερη πτήση',vibration:'Δόνηση',vibrationUnavailable:'Δεν υποστηρίζεται από τον browser',clear:'Αίθριος',cloudy:'Συννεφιά',fog:'Ομίχλη',rain:'Βροχή',standard:'Κλασικό',silver:'Ασημί',midnight:'Μεσονύκτιο',olive:'Λαδί',selected:'Επιλεγμένο',selectSkin:'Επιλογή',locked:'Κλειδωμένο',unlockSilver:'Ολοκλήρωσε 3 πτήσεις',unlockMidnight:'Πέταξε 120 δευτερόλεπτα σε μία πτήση',unlockOlive:'Πέτυχε σερί 5 επιτυχιών',unlocked:'Ξεκλειδώθηκε νέα εμφάνιση',totalScore:'Συνολικό σκορ',donateSkin:'Δωρεά μέσω PayPal',donateSkinNote:'Προαιρετική δωρεά. Δωρεάν ξεκλείδωμα παίζοντας.'});
words.en.helpCopy=words.en.helpCopy.replace('Your flight ends if you touch a burst or fly into the ground.','Damage reduces hull integrity by 34 percentage points. A flight ends when integrity reaches 0% or the aircraft touches the ground.');
words.el.helpCopy=words.el.helpCopy.replace('Η πτήση τελειώνει αν σε πετύχει έκρηξη ή αν πέσεις στο έδαφος.','Κάθε ζημιά μειώνει την αντοχή κατά 34 ποσοστιαίες μονάδες. Η πτήση τελειώνει όταν η αντοχή μηδενιστεί ή το αεροσκάφος ακουμπήσει στο έδαφος.');
words.en.helpCopy+='\n\nAltitude is shown in arcade units. Consecutive successful actions earn increasing score bonuses; misses or damage reset the streak. Unlock new aircraft colours through Statistics milestones, then select them in Aircraft. Weather changes during flight. Vibration is optional on supported browsers.';
words.el.helpCopy+='\n\nΤο υψόμετρο εμφανίζεται σε μονάδες του παιχνιδιού. Οι συνεχόμενες επιτυχίες αυξάνουν το μπόνους σκορ. Αστοχία ή ζημιά μηδενίζει το σερί. Ξεκλείδωσε εμφανίσεις μέσω επιτευγμάτων και επίλεξέ τες στα Αεροσκάφη. Ο καιρός αλλάζει κατά την πτήση. Η δόνηση είναι προαιρετική σε συμβατούς browsers.';
words.en.helpCopy+='\n\nFly through an occasional red heart to repair the aircraft: a full heart restores 34%, and a half-red, half-empty heart restores 17%. Hull integrity never exceeds 100%.';
words.el.helpCopy+='\n\nΠέρασε μέσα από τις καρδιές που εμφανίζονται αραιά στον αέρα για επισκευή. Η ολόκληρη επαναφέρει 34% αντοχή, η μισή κόκκινη και μισή κενή επαναφέρει 17%. Η αντοχή δεν ξεπερνά το 100%.';
function get(key){try{return localStorage.getItem('lb.arcade.'+key)}catch{return null}}
function put(key,v){try{localStorage.setItem('lb.arcade.'+key,String(v))}catch{}}
let lang=get('lang')||(navigator.language.startsWith('el')?'el':'en');if(!words[lang])lang='en';
let sound=get('sound')!=='off',best=Math.max(0,Number(get('best'))||0);
let mode='title',flight=null,difficulty=1;
let vibration=get('vibration')==='on';
const canVibrate=typeof navigator.vibrate==='function';
function vibrate(pattern){if(vibration&&canVibrate){try{navigator.vibrate(pattern)}catch{}}}
const skinRules={standard:()=>true,silver:r=>r.runs>=3,midnight:r=>r.longest>=120,olive:r=>r.bestCombo>=5};
const skinRequirements={silver:'unlockSilver',midnight:'unlockMidnight',olive:'unlockOlive'};
function unlockedSkins(r=readTotals()){return Object.keys(skinRules).filter(k=>skinRules[k](r))}
let selectedSkin=get('skin')||'standard';
if(!unlockedSkins().includes(selectedSkin))selectedSkin='standard';
let justUnlocked=[];
function renderHangar(){
  const availableSkins=unlockedSkins();$('skinChoices').replaceChildren();
  for(const id of Object.keys(skinRules)){
    const unlocked=availableSkins.includes(id),selected=id===selectedSkin;
    const card=document.createElement('div');card.className='aircraftCard';
    const preview=document.createElement('canvas');preview.width=132;preview.height=59;preview.setAttribute('aria-hidden','true');
    if(available(art.plane))preview.getContext('2d').drawImage(aircraftSprite(id),0,0,132,59);
    const name=document.createElement('b');name.textContent=t(id);
    const status=document.createElement('small');status.textContent=id==='standard'?t('standard'):t(skinRequirements[id]);
    const button=document.createElement('button');button.type='button';button.className='secondary';button.disabled=!unlocked||selected;
    button.textContent=selected?t('selected'):unlocked?t('selectSkin'):t('locked');
    button.onclick=()=>{selectedSkin=id;put('skin',id);renderHangar()};
    card.append(preview,name);
    if(id==='olive'){
      const donate=document.createElement('a');donate.className='secondary skinDonate';
      donate.href='https://www.paypal.com/donate/?hosted_button_id=UR3QDVNHJ22GA';donate.target='_blank';donate.rel='noopener noreferrer';donate.textContent=t('donateSkin');
      const note=document.createElement('small');note.className='donateNote';note.textContent=t('donateSkinNote');
      card.append(donate,note);
    }
    card.append(status,button);$('skinChoices').append(card);
  }
}

let sfx=null,runClock=0,prev=0,acc=0,crashClock=0;
const held={up:new Set(),down:new Set()};
const t=k=>words[lang][k];
const pad=n=>String(n).padStart(2,'0');
const formatTime=n=>pad(Math.floor(n/60))+':'+pad(Math.floor(n%60));
function activateAudio(){
  if(!sound&&!musicEnabled)return;
  try{if(!sfx){const C=window.AudioContext||window.webkitAudioContext;if(C)sfx=new C()}if(sfx?.state==='suspended')sfx.resume().catch(()=>{})}catch{}
}
function tone(frequency,to,duration,wave='triangle',vol=.04,delay=0,musicNote=false){
  if((musicNote?!musicEnabled:!sound)||sfx?.state!=='running')return;
  const at=sfx.currentTime+delay,o=sfx.createOscillator(),gain=sfx.createGain();
  o.type=wave;o.frequency.setValueAtTime(frequency,at);o.frequency.exponentialRampToValueAtTime(to,at+duration);
  gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(vol,at+.012);gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
  o.connect(gain);gain.connect(sfx.destination);o.start(at);o.stop(at+duration+.02);
}
function playCue(event){
  if(event==='start'){tone(277,392,.12);tone(392,494,.17,'triangle',.04,.10)}
  if(event==='drop')tone(540,110,.24,'triangle',.043);
  if(event==='miss')tone(76,42,.12,'sawtooth',.025);
  if(event==='hit'){tone(104,47,.23,'sawtooth',.055);tone(659,880,.1,'triangle',.038,.08)}
  if(event==='end'){tone(175,33,.5,'sawtooth',.06);vibrate([100,60,120])}
  if(event==='damage'){tone(135,57,.19,'sawtooth',.045);vibrate(80)}
  if(event==='hit')vibrate(25);
  if(event==='combo')tone(880,1046,.09,'triangle',.025);
  if(event==='repair'){tone(523,659,.10,'sine',.035);tone(659,880,.15,'triangle',.028,.1);vibrate(35)}
}
function clearHeld(){for(const set of Object.values(held))set.clear();for(const id of ['up','down','drop'])$(id).classList.remove('held')}
function layoutMode(){
  $('stage').dataset.mode=mode;
  $('menu').hidden=mode!=='title';
  $('hud').hidden=mode!=='playing';
  $('dialog').hidden=!['report','help','paused'].includes(mode);
  for(const id of ['up','down','drop'])$(id).setAttribute('aria-disabled',mode==='playing'?'false':'true');
  if(!$('dialog').hidden)renderDialog();
}
function switchMode(next){mode=next;clearHeld();acc=0;layoutMode();resize()}
function renderLanguage(){
  document.documentElement.lang=lang;for(const id of ['up','down'])$(id).setAttribute('aria-label',t(id));
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
  $('audioText').textContent=t(sound?'soundOn':'soundOff');$('sound').setAttribute('aria-pressed',String(sound));
  $('lang').textContent=lang==='en'?'ΕΛ':'EN';$('lang').setAttribute('aria-label',t('lang'));
  $('minus').setAttribute('aria-label',t('levelMinus'));$('plus').setAttribute('aria-label',t('levelPlus'));
  $('best').textContent=pad(best);layoutMode();
}
function renderDialog(){
  const report=mode==='report',pause=mode==='paused',help=mode==='help';
  $('dialogKicker').textContent=report?t('report'):t('place');
  $('dialogTitle').textContent=report?'Game Over':t(pause?'paused':'helpTitle');
  $('dialogCopy').hidden=false;
  $('dialogCopy').textContent=t(report?flight.cause:pause?'pauseCopy':'helpCopy');
  $('medalReport').hidden=!report||!flight.medal;
  if(report&&flight.medal)$('medalReport').querySelector('b').textContent='Iron Cross '+flight.medal;
  $('stats').hidden=!report;$('stats').replaceChildren();
  $('unlockReport').hidden=!report||!justUnlocked.length;
  if(report&&justUnlocked.length)$('unlockReport').textContent=t('unlocked')+' — '+justUnlocked.map(t).join(', ');
  if(report){
    for(const [k,val] of [['ground',flight.hit],['air',flight.intercepts],['possible',flight.sights],['bombs',flight.dropped],['time',formatTime(flight.elapsed)],['score',flight.score],['bestCombo',flight.bestCombo]]){
      const box=document.createElement('div'),label=document.createElement('small'),n=document.createElement('b');
      label.textContent=t(k);n.textContent=val;box.append(label,n);$('stats').append(box);
    }
  }
  $('dialogPrimary').textContent=t(report?'replay':pause?'resume':'back');
  $('dialogSecondary').hidden=help;$('dialogSecondary').textContent=t('menu');
}
function updateLevel(change){difficulty=clamp(1,difficulty+change,10);$('levelNumber').textContent=pad(difficulty);$('minus').disabled=difficulty===1;$('plus').disabled=difficulty===10}
function resize(){
  const b=$('stage').getBoundingClientRect();
  const w=Math.max(175,Math.round(232*b.width/Math.max(1,b.height)));
  if(canvas.width!==w||canvas.height!==232){canvas.width=w;canvas.height=232;if(flight)flight.resize(w)}
}
function home(){flight=null;switchMode('title');$('start').focus({preventScroll:true})}
function start(){
  activateAudio();playCue('start');resize();
  flight=new Flight(canvas.width,difficulty);flight.skin=selectedSkin;justUnlocked=[];crashClock=0;switchMode('playing');updateHud();document.activeElement?.blur();
}
function pauseGame(){if(mode!=='playing'||flight.cause)return;switchMode('paused');$('dialogPrimary').focus({preventScroll:true})}
function resume(){switchMode('playing');document.activeElement?.blur();activateAudio()}
function report(){
  if(mode==='report')return;
  const totals=readTotals(),prior=unlockedSkins(totals);
  totals.runs++;totals.ground+=flight.hit;totals.air+=flight.intercepts;
  if(['I','II','III'].includes(flight.medal))totals['ironCross'+flight.medal]++;
  totals.bombs+=flight.dropped;totals.time+=flight.elapsed;
  totals.totalScore+=flight.score;totals.bestScore=Math.max(totals.bestScore,flight.score);
  totals.bestCombo=Math.max(totals.bestCombo,flight.bestCombo);totals.longest=Math.max(totals.longest,flight.elapsed);
  justUnlocked=unlockedSkins(totals).filter(id=>!prior.includes(id));
  put('totals',JSON.stringify(totals));
  best=Math.max(best,flight.hit);put('best',best);$('best').textContent=pad(best);switchMode('report');$('dialogPrimary').focus({preventScroll:true});
}
function updateHud(){ $('airCount').textContent=pad(flight.intercepts);
  $('medalHud').hidden=!flight.medal;
  $('medalHud').querySelector('b').textContent=flight.medal;
  $('hitCount').textContent=pad(flight.hit);$('flightTime').textContent=formatTime(flight.elapsed);
  $('altitudeCount').textContent=pad(flight.altitude);
  $('healthCount').textContent=flight.health+'%';$('healthMeter').value=flight.health;
  $('comboCount').textContent=flight.combo;$('scoreCount').textContent=flight.score;
  $('weatherLabel').textContent=t(weatherAt(flight.elapsed).name);
}
function dropBomb(){if(mode==='playing'){activateAudio();flight.drop()}}
function readTotals(){
  const result={runs:0,ground:0,air:0,bombs:0,time:0,totalScore:0,bestScore:0,bestCombo:0,longest:0,ironCrossI:0,ironCrossII:0,ironCrossIII:0};
  try{const saved=JSON.parse(get('totals'));for(const key of Object.keys(result))if(Number.isFinite(saved?.[key])&&saved[key]>=0)result[key]=saved[key]}catch{}
  return result;
}
$('records').onclick=()=>{
  $('totals').replaceChildren();
  for(const [key,value] of Object.entries({...readTotals(),bestGround:best})){
    const label=document.createElement('dt'),number=document.createElement('dd');
    label.textContent=t(key);number.textContent=['time','longest'].includes(key)?formatTime(value):value;
    $('totals').append(label,number);
  }
  $('ledger').showModal();
};
$('closeLedger').onclick=()=>$('ledger').close();
$('aircraft').onclick=()=>{renderHangar();$('prefs').close();$('hangar').showModal();$('closeHangar').focus()};
$('closeHangar').onclick=()=>$('hangar').close();
$('hangar').addEventListener('close',()=>{if(!$('prefs').open){prefLabels();$('prefs').showModal();$('aircraft').focus()}});
art.plane.addEventListener('load',()=>{if($('hangar').open)renderHangar()});

$('start').onclick=showHistory;$('help').onclick=()=>{switchMode('help');$('dialogPrimary').focus()};
$('dialogPrimary').onclick=()=>{if(mode==='report')showHistory();else if(mode==='paused')resume();else home()};
$('dialogSecondary').onclick=home;$('pause').onclick=pauseGame;
$('minus').onclick=()=>updateLevel(-1);$('plus').onclick=()=>updateLevel(1);
$('lang').onclick=()=>{lang=lang==='en'?'el':'en';put('lang',lang);renderLanguage();prefLabels()};
$('sound').onclick=()=>{sound=!sound;put('sound',sound?'on':'off');if(sound){activateAudio();tone(466,587,.12)}renderLanguage()};
for(const id of ['up','down','drop']){
  const btn=$(id);
  btn.onpointerdown=e=>{
    if(mode!=='playing')return;
    e.preventDefault();btn.setPointerCapture(e.pointerId);btn.classList.add('held');
    if(id==='drop')dropBomb();else held[id].add(e.pointerId);
  };
  const release=e=>{if(id!=='drop')held[id].delete(e.pointerId);if(id==='drop'||held[id].size===0)btn.classList.remove('held')};
  btn.onpointerup=release;btn.onpointercancel=release;btn.onlostpointercapture=release;
  btn.onclick=e=>{if(e.detail===0&&mode==='playing'){if(id==='drop')dropBomb();else{held[id].add('assist');setTimeout(()=>held[id].delete('assist'),150)}}};
}
const flightKeys={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',Space:'drop'};
window.addEventListener('keydown',e=>{
  if($('history').open||$('ledger').open||$('prefs').open||$('hangar').open||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='Escape'||e.code==='KeyP'){if(e.repeat)return;if(mode==='playing')pauseGame();else if(mode==='paused')resume();else if(mode==='help')home();return}
  if(mode!=='playing')return;
  if(flightKeys[e.code]){
    e.preventDefault();if(e.repeat)return;
    const id=flightKeys[e.code];
    $(id).classList.add('held');
    if(id==='drop')dropBomb();else held[id].add(e.code);
  }
});
window.addEventListener('keyup',e=>{const id=flightKeys[e.code];if(!id)return;if(id!=='drop')held[id].delete(e.code);if(id==='drop'||held[id].size===0)$(id).classList.remove('held')});
window.addEventListener('blur',()=>{clearHeld();pauseGame()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearHeld();pauseGame()}prev=0});
function frame(ts){
  const dt=prev?Math.min((ts-prev)/1000,.08):0;prev=ts;
  if(mode==='playing'){
    runClock+=dt;musicTick();
    if(!flight.cause){
      acc+=dt;
      while(acc>=1/120&&!flight.cause){flight.step(1/120,Number(held.down.size>0)-Number(held.up.size>0));acc-=1/120}
      for(const event of flight.events)playCue(event);flight.events.length=0;
    }else{
      crashClock+=dt;
      for(const b of flight.bursts)b.t=Math.min(.54,b.t+dt);
      if(crashClock>.62)report();
    }
    updateHud();
  }else if(mode==='title'||mode==='help')runClock+=dt;
  scene(runClock,flight,mode,mode==='playing'?Math.min(1,acc*120):1,selectedSkin);requestAnimationFrame(frame);
}
let musicEnabled=get('music')==='on',noteIndex=0,nextNote=0;
$('scoreMusic').onclick=()=>{musicEnabled=!musicEnabled;put('music',musicEnabled?'on':'off');activateAudio();prefLabels()};
function musicTick(){
  if(!musicEnabled||mode!=='playing'||flight.cause||!sfx||sfx.state!=='running'||sfx.currentTime<nextNote)return;
  const scale=[146.83,220,261.63,196,164.81,220,174.61,196];
  const f=scale[noteIndex++%scale.length];tone(f,f,.64,'sine',.025,0,true);nextNote=sfx.currentTime+.78;
}
function showHistory(){ $('history').showModal();$('takeoff').focus() }
$('takeoff').onclick=()=>{$('history').close();start()};
$('cancelStory').onclick=()=>$('history').close();
$('vibration').onclick=()=>{if(!canVibrate)return;vibration=!vibration;put('vibration',vibration?'on':'off');if(vibration)vibrate(35);prefLabels()};
function prefLabels(){
  $('aircraft').textContent=t(selectedSkin)+' ›';$('aircraft').setAttribute('aria-label',t('aircraft')+' — '+t(selectedSkin));
  $('vibration').textContent=t(vibration&&canVibrate?'on':'off');$('vibration').disabled=!canVibrate;
  $('vibration').setAttribute('aria-pressed',String(vibration&&canVibrate));$('vibrationHint').textContent=canVibrate?'':t('vibrationUnavailable');
  $('scoreMusic').textContent=t(musicEnabled?'on':'off');
  const enabled=get('crt')==='on';
  document.body.classList.toggle('crt',enabled);
  $('crt').textContent=enabled?'CRT':t('normal');
  $('fullRow').hidden=!document.documentElement.requestFullscreen || !document.fullscreenEnabled;
  $('full').textContent=t(document.fullscreenElement?'exit':'enter');
}
$('settings').onclick=()=>{if(mode==='playing'){if(flight.cause)return;pauseGame()}prefLabels();$('prefs').showModal()};
$('done').onclick=()=>$('prefs').close();
$('crt').onclick=()=>{put('crt',get('crt')==='on'?'off':'on');prefLabels()};
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}prefLabels()};
document.addEventListener('fullscreenchange',prefLabels);
prefLabels();
new ResizeObserver(resize).observe($('stage'));resize();updateLevel(0);renderLanguage();requestAnimationFrame(frame);
