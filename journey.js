'use strict';

// The Panel 04 encounter is a scripted concept with local, reversible controls.
const encounter = {
  beat:0, paired:false, scanned:false, discovery:true,
  mayaLiked:false, alexLiked:false, alexBrowsing:false,
  choices:{weekend:'Spontaneous',energy:'Quiet'}
};
const beats=$$('.journey-beat');
const sceneData=[
  ['A01',"MAYA / BEFORE THE ENCOUNTER",'Another match. Another conversation to keep alive.'],
  ['A02',"MAYA / PREPARATION",'A few preferences. A choice about when to be open.'],
  ['A01',"MAYA / A CHANCE ENCOUNTER",'He catches her eye. He has not noticed her yet.'],
  ['A01',"MAYA / NEARBY DISCOVERY",'A familiar wristband. A face she can recognize.'],
  ['A03',"MAYA / COMPATIBILITY AS A CUE",'Some context for a choice she still makes herself.'],
  ['A04',"MAYA / EXPRESSING INTEREST",'One like can open a possibility. It cannot promise a response.'],
  ['A06',"ALEX / AN ANONYMOUS SIGNAL",'He looks over. She is still looking down.'],
  ['A08',"MAYA + ALEX / RECIPROCAL INTEREST",'Only two independent likes reveal the match.'],
  ['D09',"MAYA / HER AFTERNOON, HER CHOICE",'Open to possibilities. Free to enjoy your own company.']
];
const progress=$('#journey-progress');
const progressNames=['App fatigue','Word-pair preparation','Notice someone','Tap and discover','Compatibility cue',"Maya's choice","Alex's perspective",'Reciprocal likes','Visibility control'];
progressNames.forEach((name,index)=>{const button=document.createElement('button');button.textContent=String(index+1).padStart(2,'0');button.setAttribute('aria-label',`Moment ${index+1}: ${name}`);button.addEventListener('click',()=>goToBeat(index));progress.append(button);});

function renderEncounter(){
  const state=encounter, beat=state.beat, scene=sceneData[beat], stage=$('#journey-stage');
  let picture=scene[0];
  if(beat===7&&!state.alexLiked)picture='A06';
  if(beat===7&&state.alexLiked)picture='A09';
  if(beat===3&&state.scanned)picture='A03';
  const image=$('#journey-image');
  const src=`assets/scenes/${picture}.webp`;
  if(image.getAttribute('src')!==src)image.src=src;
  image.alt=(scenarios[picture[0]]?.descriptions[Number(picture.slice(1))-1])||scene[2];
  $('#stage-person').textContent=scene[1];$('#scene-thought').textContent=scene[2];stage.dataset.beat=String(beat);
  stage.classList.toggle('is-off',!state.discovery);
  $('#journey-count').textContent=`${String(beat+1).padStart(2,'0')} / 09`;
  $('#discovery-toggle').setAttribute('aria-checked',String(state.discovery));
  $('#discovery-label').textContent=state.discovery?'On, when you choose':'Off. Time for yourself.';
  $('#discovery-description').textContent=state.discovery?(beat===6?'Alex gets a score, not the sender. He chooses independently.':'Concept simulation. The wristband controls and phone are interactive.'):'Discovery OFF. Hidden from new nearby scans.';
  $('#band-hint').textContent=!state.discovery?'DISCOVERY OFF':beat===6?'A PRIVATE BUZZ':'PRESS THE ROUND BUTTON';
  $('#saved-preferences').textContent=`${state.choices.weekend} · ${state.choices.energy}`;
  $('#pair-status').textContent=state.paired?'Band paired in this demo. Your example choices are saved for this visit.':'Two example questions. The full question set is still being explored.';
  $('#after-like').hidden=!state.mayaLiked;
  $('[data-action="send"]').innerHTML=state.mayaLiked?'Like sent <span aria-hidden="true">✓</span>':'Send an anonymous like <span aria-hidden="true">♡</span>';
  $('#match-action').textContent=state.alexLiked?'See their first moment together ↗':"Try Alex's independent choice →";
  $('[data-action="visibility"]').innerHTML=(state.discovery?'Try discovery off':'Open to possibilities again')+' <span aria-hidden="true">↗</span>';
  beats.forEach((node,index)=>node.classList.toggle('active',index===beat));
  $$('#journey-progress button').forEach((button,index)=>{button.classList.toggle('active',index===beat);button.classList.toggle('past',index<beat);if(index===beat)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');});
  let phone;
  if(!state.discovery){
    phone='<div class="phone-off"><p class="phone-eyebrow">YOUR AFTERNOON, YOUR WAY</p><div class="phone-big-symbol" aria-hidden="true">☾</div><h4>Time for yourself.</h4><p class="phone-copy">You are hidden from new nearby scans.</p><button class="phone-button" data-action="visibility">Turn discovery on</button><p class="phone-mini-note">A choice you can change.</p></div>';
  }else if(beat===0){
    phone='<div class="phone-logo">Another conversation.</div><p class="phone-eyebrow">THE FAMILIAR LOOP</p><h4>Same chat.<br>Different week.</h4><div class="phone-messages"><span>Coffee this week?</span><span>Thursday maybe?</span><span>I\'m working late...</span><span>What about next week?</span><small>Two weeks later</small><span>Hey, how have you been?</span></div>';
  }else if(beat===1){
    phone=`<p class="phone-eyebrow">YOUR PREFERENCES</p><h4>A little about you.</h4><p class="phone-copy">A word-pair questionnaire is one proposed starting point.</p><div class="phone-profile-words"><div><span>A TYPICAL WEEKEND</span><b>${state.choices.weekend}</b></div><div><span>SOCIAL ENERGY</span><b>${state.choices.energy}</b></div></div><p class="phone-pair-state">${state.paired?'✓ Band paired in this demo':'Round-button band · Ready to pair'}</p><button class="phone-button" data-action="pair">${state.paired?'Preferences saved':'Pair the band'}</button><p class="phone-mini-note">Your answers stay in this browser session.</p>`;
  }else if(beat===2){
    phone='<div class="phone-logo">closer.</div><p class="phone-eyebrow">A NEIGHBORHOOD CAFE</p><h4>Someone<br>caught your eye?</h4><div class="phone-big-symbol" aria-hidden="true">✳</div><p class="phone-copy">Recognize the band? Discovery still needs to be on.</p><button class="phone-button" data-action="scan">Find nearby faces</button><p class="phone-mini-note">No public “single” status light.</p>';
  }else if(beat===3){
    phone=state.scanned?encounterPhotos(false):'<div class="phone-logo">closer.</div><p class="phone-eyebrow">DISCOVERY ON</p><h4>Tap into<br>the moment.</h4><div class="phone-big-symbol" aria-hidden="true">↗</div><p class="phone-copy">Press your band to find nearby users of the same product.</p><button class="phone-button" data-action="scan">Tap to discover</button><p class="phone-mini-note">Simulated nearby search.</p>';
  }else if(beat===4){
    phone=encounterScore();
  }else if(beat===5){
    phone=state.mayaLiked?'<div class="phone-waiting"><p class="phone-eyebrow">YOUR LIKE IS ANONYMOUS</p><div class="anonymous-icon" aria-hidden="true">♡</div><h4>A little<br>possibility.</h4><p class="phone-copy">You can wait for a like back, or choose to say hello first.</p><button class="phone-button" data-action="wait">Wait for a like back</button><button class="phone-text-button" data-action="approach">Explore taking the first step</button><p class="phone-mini-note">Interest may not be mutual.</p></div>':encounterScore();
  }else if(beat===6){
    phone=state.alexBrowsing?encounterPhotos(true):'<div class="phone-anonymous"><p class="phone-eyebrow">A PRIVATE LIKE / THIS CAFE</p><div class="anonymous-icon" aria-hidden="true">♡</div><h4>Someone here<br>likes you.</h4><p class="phone-copy">Who catches your eye?</p><p class="phone-score">82<span>%</span></p><p class="phone-mini-note">Example score · Sender stays anonymous</p><button class="phone-button" data-action="browse">Browse nearby photos</button><p class="phone-mini-note">No accept or decline.</p></div>';
  }else if(beat===7){
    phone=state.alexLiked?'<div class="phone-match"><p class="phone-eyebrow">YOU BOTH CHOSE EACH OTHER</p><div class="match-portraits"><img src="assets/maya.webp" alt="Maya"><img src="assets/alex.webp" alt="Alex"></div><h4>The feeling<br>is mutual.</h4><div class="unlocked-profile"><b>Maya + Alex</b><span>Profiles revealed · Same cafe</span></div><p class="phone-copy">Maybe start with a hello?</p><button class="phone-button" data-action="finish">See their moment ↗</button></div>':'<div class="phone-pending"><p class="phone-eyebrow">TWO CHOICES MAKE A MATCH</p><div class="phone-big-symbol" aria-hidden="true">↔</div><h4>Interest needs<br>to go both ways.</h4><p class="phone-copy">Profiles stay hidden until both people independently send a like.</p><button class="phone-button" data-action="browse">Try Alex\'s choice</button><p class="phone-mini-note">No confirmed mutual match yet.</p></div>';
  }else{
    phone='<div class="phone-off"><p class="phone-eyebrow">YOUR VISIBILITY, YOUR CHOICE</p><div class="phone-big-symbol" aria-hidden="true">✳</div><h4>Open to<br>possibilities.</h4><p class="phone-copy">Your photo can appear in nearby scans while discovery is on.</p><button class="phone-button" data-action="visibility">Take time for yourself</button></div>';
  }
  $('#phone-content').innerHTML=phone;
}
function encounterScore(){return '<p class="phone-eyebrow">YOUR CHOSEN PHOTO</p><h4>A possible connection.</h4><img class="score-photo" src="assets/alex.webp" alt="The man Maya selected"><p class="phone-score">82<span>%</span></p><p class="score-interpretation">ILLUSTRATIVE COMPATIBILITY</p><div class="score-categories"><span>Lifestyle</span><span>Values</span><span>Preferences</span></div><button class="phone-button" data-action="send">Send an anonymous like ♡</button><p class="phone-mini-note">A cue, not a relationship-success probability.</p>';}
function encounterPhotos(recipient){return `<p class="phone-eyebrow">NEARBY / PHOTOS ONLY</p><h4>Look around.</h4><p class="phone-copy">Choose someone who catches your eye.</p><div class="nearby-grid"><button class="nearby-photo" data-action="${recipient?'choose-maya':'choose-alex'}" aria-label="Choose the ${recipient?'woman':'man'} in the first photo"><img src="assets/${recipient?'maya':'alex'}.webp" alt="A nearby person's profile photo"></button><button class="nearby-photo" data-action="other" aria-label="Explore a different nearby photo"><span class="photo-placeholder" aria-hidden="true"></span></button><button class="nearby-photo" data-action="other" aria-label="Explore another nearby photo"><span class="photo-placeholder" aria-hidden="true"></span></button></div><p class="phone-mini-note" id="nearby-note">No names. No bios. ${recipient?'The sender is still unknown.':'Choose the face you noticed.'}</p>`;}

function setBeat(index){if(encounter.beat===index)return;encounter.beat=index;if(index===6)encounter.mayaLiked=true;renderEncounter();if(index===6&&!encounter.alexBrowsing)buzzBand();}
function readingLine(){if(matchMedia('(max-width:650px)').matches){return Math.min(innerHeight*.84,78+$('.journey-sticky').offsetHeight+70);}return innerHeight*.46;}
function goToBeat(index){
  setBeat(index);const top=beats[index].getBoundingClientRect().top+scrollY;
  scrollTo({top:Math.max(0,top-readingLine()+45),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
}
let scrollFrame=0;
function updateFromScroll(){scrollFrame=0;const line=readingLine();let next=0;for(let index=0;index<beats.length;index++){if(beats[index].getBoundingClientRect().top<=line)next=index;}setBeat(next);}
function requestScrollUpdate(){if(!scrollFrame)scrollFrame=requestAnimationFrame(updateFromScroll);}
addEventListener('scroll',requestScrollUpdate,{passive:true});addEventListener('resize',requestScrollUpdate);
let buzzTimeout;
function buzzBand(){const stage=$('#journey-stage');stage.classList.remove('is-buzzing');void stage.offsetWidth;stage.classList.add('is-buzzing');clearTimeout(buzzTimeout);buzzTimeout=setTimeout(()=>stage.classList.remove('is-buzzing'),1200);}
function startScan(){if(!encounter.discovery){$('#discovery-description').textContent='Discovery is off. Switch it on when you want to be discoverable.';return;}encounter.scanned=true;if(encounter.beat>=6&&encounter.beat<=7){encounter.alexBrowsing=true;goToBeat(6);}else goToBeat(3);renderEncounter();}
function handleEncounterAction(action){
  if(action==='visibility'){encounter.discovery=!encounter.discovery;renderEncounter();return;}
  if(action==='pair'){encounter.paired=true;renderEncounter();return;}
  if(action==='scan'){startScan();return;}
  if(!encounter.discovery){$('#discovery-description').textContent='Switch discovery on to explore nearby faces again.';return;}
  if(action==='choose-alex'){goToBeat(4);return;}
  if(action==='send'){encounter.mayaLiked=true;goToBeat(5);renderEncounter();return;}
  if(action==='wait'){goToBeat(6);return;}
  if(action==='approach'){renderScenario('B');$('#stories').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});return;}
  if(action==='browse'){encounter.mayaLiked=true;encounter.alexBrowsing=true;goToBeat(6);renderEncounter();return;}
  if(action==='choose-maya'){encounter.alexLiked=true;encounter.mayaLiked=true;$('#alex-choice-status').textContent='Alex independently chose her photo and sent his own like.';goToBeat(7);renderEncounter();return;}
  if(action==='other'){const note=$('#nearby-note');if(note)note.textContent='Another choice could lead to another story. Explore B, C or D below.';return;}
  if(action==='finish'){if(!encounter.alexLiked){handleEncounterAction('browse');return;}renderScenario('A');renderFilm(8);$('#film').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});}
}
$('.journey-shell').addEventListener('click',event=>{const action=event.target.closest('[data-action]');if(action)handleEncounterAction(action.dataset.action);const jump=event.target.closest('[data-jump]');if(jump)goToBeat(Number(jump.dataset.jump));});
$$('[data-quiz]').forEach(button=>button.addEventListener('click',()=>{encounter.choices[button.dataset.quiz]=button.dataset.value;$$(`[data-quiz="${button.dataset.quiz}"]`).forEach(choice=>choice.setAttribute('aria-pressed',String(choice===button)));renderEncounter();}));
$('#band-button').addEventListener('click',startScan);
$('#discovery-toggle').addEventListener('click',()=>handleEncounterAction('visibility'));
$('#reset-journey').addEventListener('click',()=>{encounter.scanned=false;encounter.mayaLiked=false;encounter.alexLiked=false;encounter.alexBrowsing=false;encounter.discovery=true;$('#alex-choice-status').textContent='Browse nearby photos, then choose someone yourself.';goToBeat(0);renderEncounter();});
addEventListener('beforeunload',()=>{clearTimeout(buzzTimeout);if(scrollFrame)cancelAnimationFrame(scrollFrame);});
renderEncounter();requestScrollUpdate();
