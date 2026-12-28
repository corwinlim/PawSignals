import test from 'node:test';import assert from 'node:assert/strict';
import {ACTIONS,SIGNALS,nextSeed,nextSignal,startGame,answer,tick,addScore,cleanNickname,pauseGame,resumeGame} from './engine.mjs';
test('has exactly 3 unique actions',()=>assert.equal(new Set(ACTIONS.map(x=>x.id)).size,3));
test('each signal has a valid answer',()=>SIGNALS.forEach(s=>assert.ok(ACTIONS.some(a=>a.id===s.answer))));
test('seeded signal deterministic',()=>assert.deepEqual(nextSignal(123),nextSignal(123)));
test('seed changes',()=>assert.notEqual(nextSeed(1),1));
test('starts at 45 seconds',()=>assert.equal(startGame().remaining,45));
test('correct answer gains score and streak',()=>{const g=startGame();const x=answer(g,g.signal.answer);assert.equal(x.score,12);assert.equal(x.correct,1);assert.equal(x.streak,1)});
test('wrong answer costs time',()=>{const g=startGame();const wrong=ACTIONS.find(x=>x.id!==g.signal.answer).id;const x=answer(g,wrong);assert.equal(x.remaining,43);assert.equal(x.streak,0)});
test('ignored unknown action',()=>{const g=startGame();assert.deepEqual(answer(g,'unsupported'),g)});
test('time clamped and game finishes',()=>{let g=tick(startGame(),50);assert.equal(g.remaining,0);assert.equal(g.status,'finished');assert.deepEqual(answer(g,'feed'),g)});
test('leaderboard sorted and capped',()=>{const b=Array.from({length:12},(_,i)=>({name:`P${i}`,score:i})).reduce(addScore,[]);assert.equal(b.length,10);assert.equal(b[0].score,11)});
test('nickname sanitized and trimmed',()=>assert.equal(cleanNickname('<script>🐶 Alice!'), 'script Alice'));
test('negative score clamped',()=>assert.equal(addScore([],{name:'x',score:-20})[0].score,0));

test('pause stops timer and accepts no answers',()=>{const g=pauseGame(startGame());assert.equal(g.status,'paused');assert.deepEqual(tick(g,10),g);assert.deepEqual(answer(g,g.signal.answer),g);});
test('resume restores playing without resetting score or time',()=>{let g=answer(startGame(),startGame().signal.answer);g=pauseGame(g);const r=resumeGame(g);assert.equal(r.status,'playing');assert.equal(r.score,g.score);assert.equal(r.remaining,g.remaining);});
test('cannot resume finished game or pause already paused',()=>{const f=tick(startGame(),45);assert.deepEqual(resumeGame(f),f);const p=pauseGame(startGame());assert.deepEqual(pauseGame(p),p);});
test('zero elapsed time leaves playing state unchanged',()=>{const g=startGame();assert.deepEqual(tick(g,0),g);});
