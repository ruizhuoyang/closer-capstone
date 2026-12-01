'use strict';

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const scenarios = {
  A: {
    setting: 'A CAFE / TWO INDEPENDENT CHOICES',
    description: 'She notices him first. A buzz creates curiosity. Two likes make the interest mutual.',
    takeaway: 'A reciprocal signal can make the first conversation easier. It cannot promise chemistry.',
    titles: ['She notices him', 'Tap to discover', 'Choose his photo', 'Send an anonymous like', 'His band buzzes', 'He notices her', 'He sends a like back', "It's a mutual match", 'Their eyes finally meet'],
    descriptions: [
      "Maya notices Alex across the cafe. He is looking down and hasn't noticed her yet.",
      'She presses the round button on her black sports wristband to start nearby discovery.',
      'Her phone shows nearby profile photos. She chooses the face she has noticed in the room.',
      'After viewing an illustrative compatibility score, Maya chooses to send an anonymous like.',
      "Alex feels a private buzz. He learns that someone nearby likes him, with a score but no sender's identity.",
      'Alex looks toward Maya from a different table. She is looking down at her phone and does not meet his gaze.',
      'Alex independently chooses her photo and sends a like. He has not been told that she was the sender.',
      'Two independent likes create a mutual match. Both profiles are now revealed.',
      'They finally meet each other\'s eyes and smile. The reciprocal signal makes a first hello easier.'
    ]
  },
  B: {
    setting: 'A GALLERY / AN INVITATION WITH NO GUARANTEE',
    description: 'Maya sends a like and chooses to approach before receiving a reciprocal signal. Alex politely declines.',
    takeaway: 'An approach can be welcome or declined. A compatibility score does not create an obligation.',
    titles: ["He hasn't noticed her", 'Tap the round button', 'A promising score', 'One like sent', 'An anonymous buzz', 'Still no like back', 'She takes the first step', 'A polite no', 'Giving each other space'],
    descriptions: [
      'At a gallery, Maya notices Alex while he is looking at the art.',
      'She presses the round physical button to search for nearby product users.',
      'Maya selects his photo and sees a promising example score. The score cannot predict attraction.',
      'She sends an anonymous like and considers what to do next.',
      "His wristband buzzes. The notification doesn't identify Maya.",
      'No reciprocal like arrives. Maya still does not have confirmed mutual interest.',
      'Rather than wait, she approaches him and asks whether he would like a coffee.',
      'Alex politely says no. A sent like never guarantees a positive response.',
      'Maya respects his answer. They return to the exhibition and give each other space.'
    ]
  },
  C: {
    setting: 'THREE PEOPLE / ATTRACTION DOES NOT FOLLOW THE SIGNAL',
    description: 'Ben likes Maya. Maya likes Alex. Alex likes Ben. An anonymous buzz is not proof of who sent it.',
    takeaway: 'Curiosity can become a mistaken assumption. The mismatch is the story; nobody\'s orientation is the punchline.',
    titles: ['Someone likes Maya', 'Maya notices Alex', 'She sends Alex a like', 'Alex gets a buzz', 'Alex notices Ben', 'He skips the app', 'Maya realizes', 'Ben likes Maya', 'Three crushes, no match'],
    descriptions: [
      'Maya feels a buzz: somebody at this location likes her. The sender is Ben, but she does not know that.',
      'Looking around, Maya notices Alex and hopes the signal might have come from him.',
      'She selects Alex\'s photo and sends a like based on her own interest.',
      'Alex receives an anonymous buzz. He does not know that Maya sent it.',
      'Alex notices Ben across the room and is attracted to him.',
      'He skips browsing photos and walks over to Ben, without confirming mutual interest in the app.',
      'Watching Alex approach Ben, Maya looks disappointed, surprised and ruefully amused: “Oh... he likes him.”',
      'Ben explains he was hoping to meet Maya. His interest points in a different direction.',
      'Ben → Maya → Alex → Ben. None of the likes are reciprocal; no profiles unlock through a mutual match.'
    ]
  },
  D: {
    setting: 'A BOOKSHOP / THE FREEDOM TO KEEP YOUR OWN COMPANY',
    description: 'A like goes unanswered. Maya chooses her book, switches discovery off and enjoys the afternoon.',
    takeaway: 'No response is not a failed day. Being able to leave discovery should feel as easy as entering it.',
    titles: ['She notices him reading', 'Tap to discover', 'A photo and a score', 'A quiet first move', 'A buzz, then back to reading', 'No like comes back', 'She chooses a book', 'Discovery off', 'A peaceful afternoon'],
    descriptions: [
      'In a bookshop, Maya notices Alex sitting with a book.',
      'She taps the round wristband button to discover nearby product users.',
      'She chooses his photo and views an illustrative compatibility score.',
      'Maya sends a like without interrupting him.',
      'Alex feels a buzz and then returns to his book. He does not owe a response.',
      'No like comes back. Their profiles remain hidden and no match is created.',
      'Maya picks up a book and decides to enjoy the afternoon for herself.',
      'She switches Discovery OFF. She no longer appears in new nearby scans.',
      'Both continue their day. The product supports connection and the freedom not to pursue it.'
    ]
  }
};

const landmarks = [
  ['Tinder','https://tinder.com/faq/?lang=en','App','Location-based discovery','Person likes profiles','Profile + preferences','Mutual likes → chat'],
  ['Hinge','https://help.hinge.co/hc/en-us/articles/360011090134-How-Do-I-Match-with-Someone-and-Start-Chatting','App','Profile discovery','Person likes / responds','Photos + prompts','Like / match → chat'],
  ['OkCupid','https://okcupid-app.zendesk.com/hc/en-us/articles/22770910347803-Match-Questions','App / web','Profile discovery','Person + recommendations','Match questions','Match % + profile'],
  ['eharmony','https://www.eharmony.com/tour/faq/how-do-you-match-on-eharmony/','App / web','Recommended profiles','Service + person','Compatibility quiz','Compatibility + introductions'],
  ['Breeze','https://www.breeze.social/faq','App + venue','Planned date','Person likes suggestions','Profile + preferences','Match → arranged date'],
  ['Thursday','https://www.thursday.com/','Events + web','Organized singles event','Attendees meet in person','Event / audience context','Attend → conversation'],
  ['Coffee Meets Bagel','https://help.ww.coffeemeetsbagel.com/hc/en-us/articles/33782916143635-About-Coffee-Meets-Bagel','App','Daily curated batch','Person likes suggestions','Profile + preferences','Like → match / chat'],
  ['Sitch','https://download.joinsitch.com/cities','AI matchmaking app','Curated introductions','AI-supported curation','Preferences / introduction context','Suggested connection'],
  ['Amata','https://www.amata.ai/faq/','AI matchmaking app','Arranged introduction','AI suggestions + person','Conversational preferences','Agree → scheduled date'],
  ['happn','https://www.happn.com/','App','Crossed paths','People browse / choose','Profile + crossing context','Local discovery'],
  ['Bond Touch','https://bond-touch.com/','Paired touch wearable','Existing relationship','Known connected people','Paired accounts','Touch → remote vibration'],
  ['totwoo','https://totwoo.com/','Paired touch jewelry','Existing relationship','Known connected people','Paired accounts','Touch → light / vibration']
];
const rows = $('#landmark-rows');
for (const [name,url,...values] of landmarks) {
  const row = document.createElement('tr');
  const nameCell = document.createElement('th'); nameCell.scope = 'row';
  const link = document.createElement('a'); link.textContent = name + ' ↗'; link.href = url; link.target = '_blank'; link.rel = 'noopener'; nameCell.append(link); row.append(nameCell);
  values.forEach(value => { const cell=document.createElement('td'); cell.textContent=value; row.append(cell); }); rows.append(row);
}
const proposal = document.createElement('tr'); proposal.className='proposal-row';
['Closer / proposed','Wristband + app','Someone already nearby','Person chooses; AI assists','Stored word-pair preferences','Anonymous buzz → reciprocal reveal'].forEach((text,index)=>{const cell=document.createElement(index===0?'th':'td'); if(index===0) cell.scope='row'; cell.textContent=text; proposal.append(cell);}); rows.append(proposal);

// Scenario tabs and independently selectable comic frames.
let currentScenario='A';
let dialogScene=0;
let documentOpen=false;
const dialog=$('#image-dialog');
function sceneId(group,index){return group+String(index+1).padStart(2,'0');}
function renderScenario(group){
  currentScenario=group; const data=scenarios[group];
  $$('.scenario-tab').forEach(tab=>{const active=tab.dataset.scenario===group;tab.classList.toggle('active',active);tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;});
  $('#scenario-content').setAttribute('aria-labelledby','tab-'+group);
  $('#scenario-setting').textContent=data.setting;
  $('#scenario-description').textContent=data.description;
  $('#scenario-takeaway').textContent=data.takeaway;
  const fragment=document.createDocumentFragment();
  data.titles.forEach((title,index)=>{
    const id=sceneId(group,index),button=document.createElement('button');
    button.className='comic-tile';button.setAttribute('aria-label',`${id}: ${title}. Open image.`);
    const label=document.createElement('span');label.className='comic-title';const number=document.createElement('span');number.textContent=id;label.append(number,document.createTextNode(title));
    const art=document.createElement('span');art.className='comic-art';const img=document.createElement('img');img.src=`assets/scenes/${id}.webp`;img.alt=data.descriptions[index];img.loading='lazy';img.width=533;img.height=340;art.append(img);button.append(label,art);button.addEventListener('click',()=>openScene(index));fragment.append(button);
  });$('#comic-grid').replaceChildren(fragment);
  window.onScenarioChange?.(group);
}
function populateDialog(index){
  dialogScene=index; const data=scenarios[currentScenario];const id=sceneId(currentScenario,index);
  $('#dialog-title').textContent=`${id} / ${data.titles[index]}`;
  $('#dialog-image').src=`assets/scenes/${id}.webp`;$('#dialog-image').alt=data.descriptions[index];
  $('#dialog-description').textContent=data.descriptions[index];$('#dialog-counter').textContent=`${index+1} / 9`;
  $('#dialog-prev').disabled=index===0;$('#dialog-next').disabled=index===8;
}
function openScene(index){documentOpen=false;dialog.classList.remove('document-view');$('.dialog-navigation').hidden=false;populateDialog(index);dialog.showModal();document.body.classList.add('modal-open');}
function closeDialog(){dialog.close();}
$('#dialog-close').addEventListener('click',closeDialog);
dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));
dialog.addEventListener('click',event=>{if(event.target===dialog){const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)closeDialog();}});
$('#dialog-prev').addEventListener('click',()=>populateDialog(Math.max(0,dialogScene-1)));
$('#dialog-next').addEventListener('click',()=>populateDialog(Math.min(8,dialogScene+1)));
dialog.addEventListener('keydown',event=>{if(documentOpen)return;if(event.key==='ArrowLeft'){event.preventDefault();populateDialog(Math.max(0,dialogScene-1));}if(event.key==='ArrowRight'){event.preventDefault();populateDialog(Math.min(8,dialogScene+1));}});
$$('.archive-link').forEach(button=>button.addEventListener('click',()=>{documentOpen=true;dialog.classList.add('document-view');$('.dialog-navigation').hidden=true;$('#dialog-title').textContent=button.dataset.title;$('#dialog-image').src=button.dataset.document;$('#dialog-image').alt=button.dataset.title;$('#dialog-description').textContent='Original process artifact. Some ideas shown here have changed in the current proposal.';dialog.showModal();document.body.classList.add('modal-open');}));
$$('.scenario-tab').forEach((tab,index)=>{tab.addEventListener('click',()=>renderScenario(tab.dataset.scenario));tab.addEventListener('keydown',event=>{let target;if(event.key==='ArrowRight')target=(index+1)%4;if(event.key==='ArrowLeft')target=(index+3)%4;if(event.key==='Home')target=0;if(event.key==='End')target=3;if(target!==undefined){event.preventDefault();const next=$$('.scenario-tab')[target];renderScenario(next.dataset.scenario);next.focus();}});});
renderScenario('A');

// Retained for the first version; V2 uses the Panel 04 journey in journey.js.
if (document.querySelector('.demo-grid')) {
// A scripted demonstrator, not a Bluetooth or AI implementation.
let discovery=true;
let demoStep=0;
let alexBrowsing=false;
let buzzTimer;
const stepContent=[
  {person:"MAYA'S PERSPECTIVE",title:'Notice someone.<br>Tap to discover.',copy:'Maya spots someone at the cafe. A press of her wristband starts a nearby search for other product users with Discovery ON.',action:'Tap to discover'},
  {person:"MAYA'S PERSPECTIVE",title:'A familiar face.<br>No personal details.',copy:'The phone shows photos only. Maya selects the person she noticed in real life. Names and personal information remain hidden.',action:'Choose his photo'},
  {person:"MAYA'S PERSPECTIVE",title:'A score is a cue.<br>You make the choice.',copy:'The proposed model compares stored questionnaire profiles. Maya sees an illustrative 82% and decides whether to send a like. It is not a probability of relationship success.',action:'Send an anonymous like'},
  {person:"ALEX'S PERSPECTIVE",title:'A private buzz.<br>Someone here likes you.',copy:'Alex sees an anonymous like and its score, with no accept or decline. He looks around and can independently like someone who catches his eye.',action:'Browse nearby photos'},
  {person:'A RECIPROCAL SIGNAL',title:'Two independent likes.<br>One easier hello.',copy:'Alex chooses Maya too. Both profiles unlock. Mutual interest is clearer, and the next step is a real conversation—if they both want one.',action:'Replay the experience'}
];
const alexPhoto='<img src="assets/alex.webp" alt="Alex\'s profile photo">';
const mayaPhoto='<img src="assets/maya.webp" alt="Maya\'s profile photo">';
function nearbyMarkup(recipient=false){return `<p class="phone-eyebrow">DISCOVERY ON · CAFE</p><h4>Look around.</h4><p class="phone-copy">Only photos. Choose the face that catches your eye.</p><div class="nearby-grid"><button class="nearby-photo" data-phone-action="${recipient?'reciprocate':'select'}" aria-label="Choose the ${recipient?'woman':'man'} in the first photo">${recipient?mayaPhoto:alexPhoto}<span class="photo-hint">${recipient?'CHOOSE A FACE':'THE PERSON YOU NOTICED'}</span></button><button class="nearby-photo" data-phone-action="other" aria-label="Explore a different nearby photo"><span class="photo-placeholder" aria-hidden="true"></span></button><button class="nearby-photo" data-phone-action="other" aria-label="Explore another nearby photo"><span class="photo-placeholder" aria-hidden="true"></span></button></div><p class="phone-mini-note" id="nearby-note">No names. No bios. Just nearby faces.</p>`;}
function renderDemo(){
  const data=stepContent[demoStep];
  $('#discovery-toggle').setAttribute('aria-checked',String(discovery));
  $('#discovery-label').textContent=discovery?'Open to possibilities':'A little time for yourself';
  $('#discovery-description').textContent=discovery?'Discovery ON. Your photo can appear to nearby product users.':'Discovery OFF. You do not appear in new nearby scans.';
  $('.demo-stage').classList.toggle('is-off',!discovery);
  $$('.step-dot').forEach((dot,index)=>{dot.classList.toggle('active',index===demoStep);dot.classList.toggle('complete',index<demoStep);dot.disabled=!discovery;dot.setAttribute('aria-current',index===demoStep?'step':'false');});
  $('#step-perspective').textContent=discovery?data.person:'YOUR VISIBILITY, YOUR CHOICE';
  $('#step-title').innerHTML=discovery?data.title:'Not today?<br>That is a choice, too.';
  $('#step-description').textContent=discovery?data.copy:'Turn discovery off when you do not want to be found by new nearby scans. Wearing the band alone does not tell people whether discovery is on.';
  $('#next-step').innerHTML=(discovery?(demoStep===3&&alexBrowsing?'Like the chosen photo':data.action):'Turn discovery on')+' <span aria-hidden="true">→</span>';
  $('#stage-person').textContent=demoStep===3?"ALEX'S PHONE":demoStep===4?'MAYA + ALEX':"MAYA'S PHONE";
  $('#band-hint').textContent=!discovery?'DISCOVERY OFF':demoStep===3?'BUZZ → A PRIVATE LIKE':demoStep===4?'A RECIPROCAL SIGNAL':'PRESS → DISCOVER';
  let markup;
  if(!discovery)markup='<div class="phone-off"><p class="phone-eyebrow">YOUR AFTERNOON, YOUR WAY</p><div class="phone-big-symbol" aria-hidden="true">☾</div><h4>Time for yourself.</h4><p class="phone-copy">You are hidden from new nearby scans.</p><button class="phone-button" data-phone-action="on">Turn discovery on</button></div>';
  else if(demoStep===0)markup='<div class="phone-logo">closer.</div><div class="phone-intro"><p class="phone-eyebrow">YOU\'RE OPEN TO MEETING SOMEONE</p><h4>Already here.<br>Maybe a spark.</h4><div class="phone-big-symbol" aria-hidden="true">✳</div><p class="phone-copy">Notice someone? Press the button on your band, or try it below.</p><button class="phone-button" data-phone-action="discover">Discover nearby</button><p class="phone-mini-note">Preferences set · Discovery ON</p></div>';
  else if(demoStep===1)markup=nearbyMarkup();
  else if(demoStep===2)markup=`<p class="phone-eyebrow">YOUR CHOSEN PHOTO</p><h4>A possible connection.</h4><img class="score-photo" src="assets/alex.webp" alt="The man Maya selected"><p class="phone-score">82<span>%</span></p><p class="score-interpretation">ILLUSTRATIVE COMPATIBILITY</p><div class="score-categories"><span>Lifestyle</span><span>Values</span><span>Preferences</span></div><button class="phone-button" data-phone-action="send">Send an anonymous like ♡</button><p class="phone-mini-note">A cue, not a promise. Personal details stay hidden.</p>`;
  else if(demoStep===3&&alexBrowsing)markup=nearbyMarkup(true);
  else if(demoStep===3)markup='<div class="phone-anonymous"><p class="phone-eyebrow">PRIVATE LIKE / THIS LOCATION</p><div class="anonymous-icon" aria-hidden="true">♡</div><h4>Someone here<br>likes you.</h4><p class="phone-copy">Look around. Who catches your eye?</p><p class="phone-score">82<span>%</span></p><p class="phone-mini-note">Example score · Sender stays anonymous</p><button class="phone-button" data-phone-action="browse">Browse nearby photos</button><p class="phone-mini-note">No accept. No decline. Your own choice.</p></div>';
  else markup=`<div class="phone-match"><p class="phone-eyebrow">YOU BOTH CHOSE EACH OTHER</p><div class="match-portraits">${mayaPhoto}${alexPhoto}</div><h4>The feeling<br>is mutual.</h4><div class="unlocked-profile"><b>Maya + Alex</b><span>Profiles revealed · Same cafe</span></div><p class="phone-copy">Maybe start with a hello?</p><button class="phone-button" data-phone-action="story">See their story ↗</button><p class="phone-mini-note">An invitation to talk, at your own pace.</p></div>`;
  $('#phone-content').innerHTML=markup;
}
function setDemoStep(index){demoStep=index;alexBrowsing=false;renderDemo();if(index===3){$('.demo-stage').classList.add('is-buzzing');clearTimeout(buzzTimer);buzzTimer=setTimeout(()=>$('.demo-stage').classList.remove('is-buzzing'),1500);}else $('.demo-stage').classList.remove('is-buzzing');}
function advanceDemo(){if(!discovery){discovery=true;setDemoStep(0);return;}if(demoStep===3&&!alexBrowsing){alexBrowsing=true;renderDemo();return;}setDemoStep(demoStep===4?0:demoStep+1);}
$('#next-step').addEventListener('click',advanceDemo);
$('#reset-demo').addEventListener('click',()=>setDemoStep(0));
$('#discovery-toggle').addEventListener('click',()=>{discovery=!discovery;setDemoStep(0);});
$$('.step-dot').forEach(button=>button.addEventListener('click',()=>{if(discovery)setDemoStep(Number(button.dataset.step));}));
$('#phone-content').addEventListener('click',event=>{
  const button=event.target.closest('[data-phone-action]');if(!button)return;
  const action=button.dataset.phoneAction;
  if(action==='other'){const note=$('#nearby-note');if(note)note.textContent='Another choice could lead to a different story. This demo follows Maya and Alex.';return;}
  if(action==='story'){renderScenario('A');$('#stories').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return;}
  advanceDemo();
});
renderDemo();
}

// Scenario A has a local concept film. Other scenarios retain their storyboards.
let filmIndex=0;
let filmPlaying=false;
let filmTimer;
let viewerMode='video';
let conceptFilmUnavailable=false;
const conceptVideo=$('#demo-video');
const filmProgress=$('#film-progress');
for(let index=0;index<9;index++){const button=document.createElement('button');button.setAttribute('aria-label',`Go to storyboard scene ${index+1}`);button.addEventListener('click',()=>{stopFilm();renderFilm(index);});filmProgress.append(button);}
function renderFilm(index){
  filmIndex=index; const data=scenarios[currentScenario];
  $('#film-image').src=`assets/scenes/${sceneId(currentScenario,index)}.webp`;$('#film-image').alt=data.descriptions[index];
  $('#film-badge').textContent=`ANIMATED STORYBOARD / SCENARIO ${currentScenario}`;
  $('#film-scene-number').textContent=`${String(index+1).padStart(2,'0')} / 09`;
  $('#film-caption-title').textContent=data.titles[index]+'.';$('#film-caption-copy').textContent=data.descriptions[index];$('#film-time').textContent=`${String(index+1).padStart(2,'0')} / 09`;
  $$('#film-progress button').forEach((button,i)=>{button.classList.toggle('active',i===index);button.classList.toggle('complete',i<index);button.setAttribute('aria-current',i===index?'step':'false');});
}
function stopFilm(){filmPlaying=false;clearInterval(filmTimer);$('#film-player').classList.remove('playing');$('#film-play').innerHTML='<span aria-hidden="true">▶</span>';$('#film-play').setAttribute('aria-label','Play the nine-scene storyboard');}
function playFilm(){if(filmIndex===8)renderFilm(0);filmPlaying=true;$('#film-player').classList.add('playing');$('#film-play').innerHTML='<span aria-hidden="true">Ⅱ</span>';$('#film-play').setAttribute('aria-label','Pause the storyboard');filmTimer=setInterval(()=>{if(filmIndex>=8){stopFilm();return;}renderFilm(filmIndex+1);},4500);}
$('#film-play').addEventListener('click',()=>filmPlaying?stopFilm():playFilm());
$('#film-previous').addEventListener('click',()=>{stopFilm();renderFilm(Math.max(0,filmIndex-1));});$('#film-next').addEventListener('click',()=>{stopFilm();renderFilm(Math.min(8,filmIndex+1));});
function filmDurationLabel(){if(!Number.isFinite(conceptVideo.duration))return '';const seconds=Math.round(conceptVideo.duration);return ` / ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;}
function setViewerMode(mode){
  stopFilm();
  const isA=currentScenario==='A';
  viewerMode=(mode==='video'&&isA&&!conceptFilmUnavailable)?'video':'storyboard';
  const useVideo=viewerMode==='video';
  if(!useVideo)conceptVideo.pause();
  conceptVideo.hidden=!useVideo;
  $('#film-player').classList.toggle('video-mode',useVideo);
  $('#viewer-modes').hidden=!isA;
  $('#view-concept-film').disabled=conceptFilmUnavailable;
  $('#view-concept-film').setAttribute('aria-pressed',String(useVideo));
  $('#view-storyboard').setAttribute('aria-pressed',String(!useVideo));
  $('#viewer-format').textContent=useVideo?'SCENARIO A / CONCEPT FILM'+filmDurationLabel():`SCENARIO ${currentScenario} / NINE-FRAME STORYBOARD`;
  for(const selector of ['#film-previous','#film-progress','#film-next','#film-time'])$(selector).hidden=useVideo;
  $('#open-concept-film').hidden=!isA;
  $('#video-status').textContent=useVideo?'Scenario A · AI-generated concept film. Press play when you’re ready.':isA&&conceptFilmUnavailable?'The concept film could not load in this browser. You can explore the storyboard or open the MP4 directly.':isA?'The original nine-frame storyboard for Scenario A. Switch back to Concept film to watch the animation.':`Scenario ${currentScenario} · Illustrated storyboard. Use the arrows or play the frames in sequence.`;
}
$('#view-concept-film').addEventListener('click',()=>setViewerMode('video'));
$('#view-storyboard').addEventListener('click',()=>setViewerMode('storyboard'));
conceptVideo.addEventListener('loadedmetadata',()=>{if(conceptVideo.videoWidth&&conceptVideo.videoHeight)$('#film-player').style.setProperty('--video-aspect',`${conceptVideo.videoWidth}/${conceptVideo.videoHeight}`);if(viewerMode==='video')$('#viewer-format').textContent='SCENARIO A / CONCEPT FILM'+filmDurationLabel();});
conceptVideo.addEventListener('error',()=>{conceptFilmUnavailable=true;if(currentScenario==='A')setViewerMode('storyboard');});
$$('[data-watch-concept]').forEach(link=>link.addEventListener('click',()=>{renderScenario('A');setViewerMode('video');}));
dialog.addEventListener('toggle',()=>{if(dialog.open)conceptVideo.pause();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopFilm();conceptVideo.pause();}});
window.addEventListener('beforeunload',()=>clearInterval(filmTimer));
renderFilm(0);
setViewerMode('video');
window.onScenarioChange=()=>{renderFilm(0);setViewerMode(currentScenario==='A'?'video':'storyboard');};

const menuToggle=$('.menu-toggle');menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));$('#main-nav').classList.toggle('open',open);});
$$('#main-nav a').forEach(link=>link.addEventListener('click',()=>{menuToggle.setAttribute('aria-expanded','false');$('#main-nav').classList.remove('open');}));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){menuToggle.setAttribute('aria-expanded','false');$('#main-nav').classList.remove('open');}});
if('IntersectionObserver' in window){const navObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{const link=$(`#main-nav a[href="#${entry.target.id}"]`);if(link)link.classList.toggle('active',entry.isIntersecting);});},{rootMargin:'-20% 0px -55% 0px'});$$('#question,#research,#experience,#stories').forEach(section=>navObserver.observe(section));}
