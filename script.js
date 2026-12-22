
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
document.querySelectorAll('.reason').forEach(c=>c.addEventListener('click',()=>c.classList.toggle('open')));
// Festive site-wide playlist. Audio is synthesized in-browser, no external files needed.
const surpriseButton=document.getElementById('surpriseButton');
const surpriseText=document.getElementById('surpriseText');
if(surpriseButton && surpriseText){
 const predictions=[
  'Пусть удача всегда будет на твоей линии.',
  'Желаю каток без токсиков и жизни без дедлайнов.',
  'Пусть хорошие моменты критуют чаще, чем плохие.',
  'И чтобы Force Staff всегда был под рукой — в игре и вне её.'
 ];
 surpriseButton.addEventListener('click',()=>{
  surpriseText.textContent=predictions[Math.floor(Math.random()*predictions.length)];
 });
}

// Birthday mini-quest
const moodChoices=document.getElementById('moodChoices');
if(moodChoices){
 const messages={
  party:'Тогда желаем вечера, который станет легендой, и воспоминаний, от которых тепло ещё долго. 🥂',
  cozy:'Пусть будет много тихого счастья, любимых песен и людей, рядом с которыми можно выдохнуть. 🌙',
  game:'Пусть каждый драфт будет идеальным, команда — адекватной, а победы — частыми. 🎮'
 };
 moodChoices.querySelectorAll('[data-mood]').forEach(btn=>btn.addEventListener('click',()=>{
  moodChoices.querySelectorAll('[data-mood]').forEach(x=>x.classList.remove('selected'));
  btn.classList.add('selected');
  const result=document.getElementById('moodResult');
  if(result)result.textContent=messages[btn.dataset.mood];
 }));
}
const bonusButton=document.getElementById('bonusButton');
if(bonusButton){
 const bonuses=['+100 к удаче на весь год 🍀','Иммунитет к плохому настроению на один праздничный день ✨','Один бесплатный выход из любой неловкой ситуации 🪄','Легендарный дроп: внезапная радость 💎','Сертификат на вечер без забот и обязательств 🌙'];
 bonusButton.addEventListener('click',()=>{
  const result=document.getElementById('bonusResult');
  if(result)result.textContent=bonuses[Math.floor(Math.random()*bonuses.length)];
 });
}
const giftButton=document.getElementById('giftButton');
if(giftButton){
 let opened=false;
 giftButton.addEventListener('click',()=>{
  if(opened)return;
  opened=true;giftButton.classList.add('opened');giftButton.textContent='💝';
  const result=document.getElementById('giftResult');
  if(result)result.textContent='Главный подарок — пусть впереди будет год, в котором ты чаще счастлива, чем просто занята. С днём рождения! 💗';
 });
}

// Support mini-game: five short tactical situations.
(()=>{
 const root=document.getElementById('supportGame');
 if(!root)return;
 const rounds=[
  {icon:'🌹',status:'Dark Willow · хаос на линии',title:'Врываемся? Конечно, врываемся!',text:'Враг думает, что линия спокойная. Но Даша уже устроила сюрприз: союзник в опасности, а противник не ждёт ответного контроля. Как превратить бардак в красивый мув?',answer:'stun',why:'Вот это внезапность! Dark Willow превращает хаос в контроль — противник вообще не понял, что произошло.'},
  {icon:'💜',status:'Dazzle · спасение под смех команды',title:'Керри уже попрощался с жизнью!',text:'В чате паника, керри пишет «gg». Но Даша не даст катке закончиться так скучно: у тебя есть Shallow Grave. Какой ход спасёт союзника?',answer:'heal',why:'Спасён! Dazzle снова отменяет чужой драматичный финал. Керри жив, команда ликует, а Даша уже шутит в голосовом.'},
  {icon:'❄️',status:'Lich · вечеринка превращается в тимфайт',title:'Все собрались в одной точке!',text:'Враги сгруппировались так удачно, будто сами пришли на праздник. Самое время устроить им ледяной сюрприз. Что нажимаем?',answer:'stun',why:'Ледяная цепная реакция! Враги пришли компанией — и ушли в таверну тоже компанией. Даша умеет задавать настроение.'},
  {icon:'🪄',status:'Rubick · непредсказуемый поворот',title:'Враг нажал ульт — и зря!',text:'Противник только что потратил важное заклинание. Даша видит возможность перевернуть драку одним неожиданным ответом. Что выбираешь?',answer:'stun',why:'Украденный темп, украденная магия, украденная надежда врага. Rubick одобряет этот уровень хаоса.'},
  {icon:'🐂',status:'Spirit Breaker · хаос под контролем',title:'Куда-то пропали все враги…',text:'Команда собирается веселиться дальше, но на карте подозрительно тихо. Чтобы внезапный врыв не испортил праздник, что нужно сделать?',answer:'ward',why:'Вард поставлен — сюрпризы теперь только по расписанию Даши. Даже хаосу нужен хороший обзор!'}
 ];
 const labels={ward:'Поставить вард',heal:'Спасти союзника',stun:'Дать контроль'};
 let index=0,lives=3,score=0,locked=false;
 const $=id=>document.getElementById(id);
 const buttons=[...root.querySelectorAll('[data-action]')];
 function update(){
  $('hearts').textContent='❤️ '.repeat(lives).trim()||'💔';
  $('roundNumber').textContent=`Ситуация ${Math.min(index+1,5)} / 5`;
  $('score').textContent=`Сейвы: ${score}`;
 }
 function finish(){
  buttons.forEach(b=>b.disabled=true);
  $('arenaIcon').textContent=score>=4?'🏆':'💗';
  $('arenaStatus').textContent='Миссия завершена';
  $('scenarioTitle').textContent=score===5?'ХАОС ПОД КОНТРОЛЕМ!':score>=3?'ДУША КОМАНДЫ СПАСЕНА!':'ЛЕГЕНДА НЕ СДАЁТСЯ!';
  $('scenarioText').textContent=score===5?'5 из 5! Идеальный беспорядок: враги в шоке, союзники в восторге, а в голосовом до сих пор смеются.':`Ты набрала ${score} из 5. Но главное достижение Даши — сделать так, чтобы даже сложная катка стала хорошей историей для всей команды!`;
  $('gameFeedback').textContent='Награда разблокирована: +100 к хаосу, +999 к настроению пати и титул «Даша — душа и главный двигатель катки». 🎉';
  $('roundNumber').textContent='Миссия завершена';
 }
 function showRound(){
  locked=false;
  if(index>=rounds.length||lives<=0){finish();return;}
  const r=rounds[index];
  $('arenaIcon').textContent=r.icon;$('arenaStatus').textContent=r.status;
  $('scenarioTitle').textContent=r.title;$('scenarioText').textContent=r.text;
  $('gameFeedback').textContent='Действуй по наитию: хаос — твой стиль, хорошее настроение команды — твоя суперсила. 💜';
  buttons.forEach(b=>{b.disabled=false;b.classList.remove('correct','wrong')});
  update();
 }
 buttons.forEach(btn=>btn.addEventListener('click',()=>{
  if(locked)return;locked=true;
  const r=rounds[index],choice=btn.dataset.action;
  buttons.forEach(b=>{b.disabled=true;if(b.dataset.action===r.answer)b.classList.add('correct');else if(b===btn)b.classList.add('wrong')});
  if(choice===r.answer){score++;$('gameFeedback').textContent='✅ '+r.why;}
  else{lives=Math.max(0,lives-1);$('gameFeedback').textContent=`❌ Не совсем! Лучше было: «${labels[r.answer]}». ${r.why}`;}
  update();
  window.setTimeout(()=>{index++;showRound()},1450);
 }));
 $('restartGame').addEventListener('click',()=>{index=0;lives=3;score=0;showRound()});
 showRound();
})();


(()=>{
 const tracks=[
  {name:'Праздничный фанфары',style:'fanfare',bpm:118,notes:[523,659,784,659,587,698,880,698,523,659,784,1047,880,784,659,523]},
  {name:'Танцы на кухне',style:'dance',bpm:126,notes:[392,494,587,494,440,554,659,554,392,494,587,784,659,587,494,392]},
  {name:'Золотое конфетти',style:'sparkle',bpm:112,notes:[659,784,988,784,698,880,1047,880,587,698,880,1047,988,880,784,659]},
  {name:'Пати без тильта',style:'party',bpm:132,notes:[440,554,659,554,523,659,784,659,494,587,740,587,523,659,784,880]},
  {name:'Тёплый финал',style:'warm',bpm:96,notes:[392,494,587,659,587,494,440,523,659,698,659,523,392,440,523,392]}
 ];
 const dock=document.createElement('section');
 dock.className='music-dock';
 dock.innerHTML=`
  <div class="music-dock-top"><span class="music-dock-icon">♫</span><div class="music-dock-meta"><strong id="playlistTrack">Праздничный фанфары</strong><small id="playlistState">Плейлист Даши · готов к запуску</small></div><button class="music-play" id="playlistPlay" type="button" aria-label="Включить музыку">▶</button></div>
  <div class="music-dock-controls"><button id="playlistPrev" type="button" aria-label="Предыдущий трек">⏮</button><button id="playlistNext" type="button" aria-label="Следующий трек">⏭</button><label class="music-auto"><input id="playlistAuto" type="checkbox" checked> Автосмена</label><select id="playlistSelect" aria-label="Выбрать трек"></select></div>
 </section>`;
 document.body.appendChild(dock);
 const $=id=>document.getElementById(id);
 tracks.forEach((t,i)=>{const o=document.createElement('option');o.value=i;o.textContent=t.name;$('playlistSelect').appendChild(o)});
 let ctx=null, playing=false, trackIndex=0, noteIndex=0, timer=null, autoTimer=null, startedAt=0;
 const beatMs=60000/tracks[0].bpm;
 function stopTimers(){if(timer)clearInterval(timer);if(autoTimer)clearTimeout(autoTimer);timer=autoTimer=null}
 function note(freq,duration,when,kind='sine',volume=.045){
  const osc=ctx.createOscillator(),gain=ctx.createGain();
  osc.type=kind;osc.frequency.setValueAtTime(freq,when);
  gain.gain.setValueAtTime(.0001,when);
  gain.gain.exponentialRampToValueAtTime(volume,when+.025);
  gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
  osc.connect(gain);gain.connect(ctx.destination);osc.start(when);osc.stop(when+duration+.02);
 }
 function playBeat(){
  if(!ctx||!playing)return;
  const t=tracks[trackIndex], n=t.notes[noteIndex%t.notes.length], now=ctx.currentTime;
  note(n,.28,now,t.style==='warm'?'triangle':'sine',.04);
  if(noteIndex%4===0)note(n/2,.65,now,'triangle',.018);
  if(t.style==='sparkle')note(n*2,.12,now+.04,'sine',.012);
  if(t.style==='dance'||t.style==='party'){
   if(noteIndex%2===0)note(110,.08,now,'square',.009);
   note(n*1.5,.1,now+.13,'sine',.009);
  }
  noteIndex++;
 }
 function update(){
  $('playlistTrack').textContent=tracks[trackIndex].name;
  $('playlistSelect').value=String(trackIndex);
  $('playlistState').textContent=playing?'Сейчас играет · праздничный режим':'Плейлист Даши · пауза';
  $('playlistPlay').textContent=playing?'Ⅱ':'▶';
  $('playlistPlay').setAttribute('aria-label',playing?'Поставить на паузу':'Включить музыку');
 }
 function startTrack(){
  if(!ctx)ctx=new(window.AudioContext||window.webkitAudioContext)();
  ctx.resume();
  stopTimers();noteIndex=0;playing=true;startedAt=Date.now();
  playBeat();timer=setInterval(playBeat,60000/tracks[trackIndex].bpm/2);
  if($('playlistAuto').checked)autoTimer=setTimeout(()=>changeTrack(1),36000);
  update();
 }
 function pause(){
  stopTimers();playing=false;
  if(ctx)ctx.suspend();
  update();
 }
 function changeTrack(delta){
  trackIndex=(trackIndex+delta+tracks.length)%tracks.length;
  if(playing)startTrack();else update();
 }
 $('playlistPlay').addEventListener('click',()=>playing?pause():startTrack());
 $('playlistPrev').addEventListener('click',()=>changeTrack(-1));
 $('playlistNext').addEventListener('click',()=>changeTrack(1));
 $('playlistSelect').addEventListener('change',e=>{
  trackIndex=Number(e.target.value);
  if(playing)startTrack();else update();
 });
 $('playlistAuto').addEventListener('change',()=>{
  if(autoTimer){clearTimeout(autoTimer);autoTimer=null}
  if(playing&&$('playlistAuto').checked)autoTimer=setTimeout(()=>changeTrack(1),36000);
 });
 update();
})();
