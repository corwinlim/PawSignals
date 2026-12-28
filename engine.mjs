// Deterministic arcade logic; no provider or AI model is used.
export const ACTIONS = Object.freeze([
  {id:'feed', label:'Feed', emoji:'🥣'},
  {id:'guide', label:'Guide Home', emoji:'🏠'},
  {id:'rest', label:'Give Rest', emoji:'🛏️'}
]);
export const SIGNALS = Object.freeze([
  {id:'hungry', title:'Hungry Paws', detail:'A pup is sniffing the empty bowl.', answer:'feed', emoji:'🐕'},
  {id:'lost', title:'Lost Paws', detail:'A small dog circles a street sign.', answer:'guide', emoji:'🐾'},
  {id:'tired', title:'Sleepy Paws', detail:'A pup yawns and slows down.', answer:'rest', emoji:'🐶'},
  {id:'empty-bowl', title:'Empty Bowl', detail:'Dinner time, but there is no food.', answer:'feed', emoji:'🐩'},
  {id:'wrong-turn', title:'Wrong Turn', detail:'A dog cannot find the park gate.', answer:'guide', emoji:'🦮'},
  {id:'long-walk', title:'Long Walk', detail:'This dog needs a quiet break.', answer:'rest', emoji:'🐕‍🦺'}
]);
export function nextSeed(seed){ return ((Math.imul(seed >>> 0, 1664525) + 1013904223) >>> 0); }
export function nextSignal(seed, previousId = '') {
  let state=nextSeed(seed);
  let idx=state%SIGNALS.length;
  if(SIGNALS[idx].id===previousId){state=nextSeed(state);idx=(idx+1)%SIGNALS.length;}
  return {seed:state,signal:SIGNALS[idx]};
}
export function startGame(seed=123456789){
  const first=nextSignal(seed);
  return {seed:first.seed,signal:first.signal,remaining:45,score:0,streak:0,correct:0,attempts:0,status:'playing',last:null};
}
export function answer(game,choice){
  if(game.status!=='playing') return game;
  if(!ACTIONS.some(a=>a.id===choice)) return game;
  const correct=choice===game.signal.answer;
  const next=nextSignal(game.seed,game.signal.id);
  const streak=correct?game.streak+1:0;
  const score=Math.max(0,game.score+(correct?10+Math.min(streak,5)*2:-5));
  return {...game,seed:next.seed,signal:next.signal,remaining:Math.max(0,game.remaining-(correct?0:2)),score,streak,correct:game.correct+(correct?1:0),attempts:game.attempts+1,status:game.remaining-(correct?0:2)<=0?'finished':'playing',last:correct?'Great call! +'+(10+Math.min(streak,5)*2):'Not quite! −5 points, −2 seconds'};
}
export function pauseGame(game){
  if(game.status!=='playing') return game;
  return {...game,status:'paused',last:'Paused. Press Resume or P to continue.'};
}
export function resumeGame(game){
  if(game.status!=='paused') return game;
  return {...game,status:'playing',last:'Back in action!'};
}
export function tick(game,seconds=1){
  if(game.status!=='playing')return game;
  const remaining=Math.max(0,game.remaining-Math.max(0,Math.floor(seconds)));
  return {...game,remaining,status:remaining===0?'finished':'playing'};
}
export function cleanNickname(n){return String(n||'').trim().replace(/[^\p{L}\p{N} _-]/gu,'').slice(0,18)||'Player';}
export function addScore(board,entry){
  if(!Array.isArray(board))board=[];
  return [...board,{name:cleanNickname(entry.name),score:Math.max(0,Math.floor(Number(entry.score)||0)),date:String(entry.date||'').slice(0,10)}]
    .sort((a,b)=>b.score-a.score).slice(0,10);
}
