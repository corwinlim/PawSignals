import { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { CyberReflexScene } from './game/CyberReflexScene';
import { CyberAudio } from './game/CyberAudio';
import { EMPTY_STATS, type GameStats } from './types/gameStats';

const audio = new CyberAudio();
export default function App() {
  const host = useRef<HTMLDivElement>(null); const gameRef = useRef<Phaser.Game | null>(null); const [stats,setStats] = useState<GameStats>(EMPTY_STATS); const [muted,setMuted] = useState(false); const [started,setStarted] = useState(false);
  useEffect(() => { if (!host.current) return; const scene = new CyberReflexScene((name,payload) => setStats(s => ({...s,...payload, ...(name === 'gameover' ? {isGameOver:true} : {})}))); gameRef.current = new Phaser.Game({type:Phaser.AUTO,width:900,height:540,parent:host.current,backgroundColor:'#071326',scene}); return () => { gameRef.current?.destroy(true); gameRef.current = null; }; }, []);
  const startRound = () => { audio.unlock(); setStats(EMPTY_STATS); setStarted(true); const active = gameRef.current?.scene.getScene('CyberReflexScene'); if (active) { gameRef.current?.scene.stop('CyberReflexScene'); gameRef.current?.scene.start('CyberReflexScene'); } };
  const toggleMute = () => { const next=!muted; audio.setMuted(next); setMuted(next); };
  return <main><header><h1>Cloud9 <span>Overclock Arena</span></h1><button title={muted?'Unmute game sound':'Mute game sound'} aria-label={muted?'Unmute game sound':'Mute game sound'} onClick={toggleMute}>{muted?'🔇 Sound Off':'🔊 Sound On'}</button></header><section className="hud"><strong>{stats.score}</strong><strong>×{stats.combo}</strong><strong>{stats.timeLeft}s</strong></section><div ref={host} aria-label="Overclock Arena game canvas" />{!started && <button onClick={startRound}>▶ Start Arena</button>}{stats.isGameOver && <section role="dialog"><h2>Run complete</h2><p>Score {stats.score} · Max combo {stats.maxCombo} · {stats.accuracy}% precision · {stats.apm} APM</p><button onClick={startRound}>Replay</button></section>}</main>;
}
