import {startGame,answer,tick,pauseGame,resumeGame,addScore,ACTIONS} from './engine.mjs';
const $=id=>document.getElementById(id);const storageKey='coai-signal-sprint-leaderboard-v1';
let game=null,timer=null,lastTick=0,partialSeconds=0;
const clock=()=>performance.now();
function loadBoard(){try{return JSON.parse(localStorage.getItem(storageKey))||[]}catch{return []}}
function showBoard(){const board=loadBoard(),el=$('leaderboard');el.replaceChildren();if(board.length===0){const li=document.createElement('li');li.textContent='No scores yet';el.append(li);return;}board.forEach((entry,i)=>{const li=document.createElement('li'),name=document.createElement('span'),score=document.createElement('b');name.textContent=`${i+1}. ${entry.name}`;score.textContent=String(entry.score);li.append(name,score);el.append(li);});}
function render(){if(!game)return;$('timer').textContent=game.remaining+'s';$('score').textContent=String(game.score);$('streak').textContent=String(game.streak);$('timeBar').style.width=(game.remaining/45*100)+'%';$('emoji').textContent=game.signal.emoji;$('signalTitle').textContent=game.signal.title;$('signalDetail').textContent=game.signal.detail;$('feedback').textContent=game.status==='paused'?'Paused. Press Resume or P to continue.':game.last||'Choose the best care response!';$('pause').disabled=game.status==='finished';$('pause').textContent=game.status==='paused'?'▶ Resume (P)':'⏸ Pause (P)';document.querySelectorAll('[data-answer]').forEach(b=>b.disabled=game.status!=='playing');if(game.status==='finished')finish();}
function finish(){clearInterval(timer);timer=null;$('gameOver').hidden=false;$('finalScore').textContent=String(game.score);$('accuracy').textContent=`${game.correct} right answers from ${game.attempts} attempts`;$('nickname').focus();}
function heartbeat(){
  if(!game||game.status!=='playing')return;
  const now=clock();
  const elapsed=Math.max(0,now-lastTick)/1000;
  lastTick=now;
  partialSeconds+=elapsed;
  const whole=Math.floor(partialSeconds);
  if(whole){partialSeconds-=whole;game=tick(game,whole);render();}
}
function start(){
  clearInterval(timer);
  $('gameOver').hidden=true;
  game=startGame((Date.now() ^ Math.floor(Math.random()*0xffffffff))>>>0);
  lastTick=clock();partialSeconds=0;
  $('start').textContent='↻ Restart Game';
  render();timer=setInterval(heartbeat,200);
}
function togglePause(){
  if(!game||game.status==='finished')return;
  if(game.status==='playing'){heartbeat();if(game.status!=='playing')return;game=pauseGame(game);}
  else{game=resumeGame(game);lastTick=clock();}
  render();
}

function choose(id){if(!game||game.status!=='playing')return;heartbeat();if(game.status!=='playing')return;game=answer(game,id);render()}
$('start').addEventListener('click',start);$('pause').addEventListener('click',togglePause);document.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.answer)));
document.addEventListener('keydown',e=>{if(e.target instanceof HTMLInputElement)return;if(e.repeat)return;if(e.key.toLowerCase()==='p'){togglePause();return;}const i=Number(e.key)-1;if(i>=0&&i<ACTIONS.length)choose(ACTIONS[i].id)});
$('saveScore').addEventListener('click',()=>{const board=addScore(loadBoard(),{name:$('nickname').value,score:game?.score,date:new Date().toISOString().slice(0,10)});try{localStorage.setItem(storageKey,JSON.stringify(board))}catch{}showBoard();start()});
$('clear').addEventListener('click',()=>{if(confirm('Delete local leaderboard scores?')){localStorage.removeItem(storageKey);showBoard()}});
showBoard();

// Avoid silent time loss when the browser tab loses focus.
document.addEventListener('visibilitychange',()=>{if(document.hidden&&game?.status==='playing'){heartbeat();if(game?.status==='playing'){game=pauseGame(game);render();}}});
