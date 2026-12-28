import Phaser from 'phaser';
import type { GameStats } from '../types/gameStats';

type EventName = 'hit' | 'hazard' | 'miss' | 'tick' | 'gameover';
type EventPayload = Partial<GameStats> & { x?: number; y?: number; label?: string };

export class CyberReflexScene extends Phaser.Scene {
  private onEvent?: (name: EventName, payload: EventPayload) => void;
  private targets: Phaser.GameObjects.Arc[] = [];
  private trail: Phaser.Math.Vector2[] = [];
  private elapsed = 0;
  constructor(onEvent?: (name: EventName, payload: EventPayload) => void) { super('CyberReflexScene'); this.onEvent = onEvent; }
  create() { this.drawGrid(); this.input.on('pointerdown', (p: Phaser.Input.Pointer) => { this.trail = [new Phaser.Math.Vector2(p.x,p.y)]; }); this.input.on('pointermove', (p: Phaser.Input.Pointer) => { if (!p.isDown) return; this.trail.push(new Phaser.Math.Vector2(p.x,p.y)); if (this.trail.length > 10) this.trail.shift(); }); }
  update(_: number, delta: number) { this.elapsed += delta; if (this.elapsed >= 1000) { this.elapsed -= 1000; this.onEvent?.('tick', { timeLeft: 45 }); } }
  private drawGrid() { const g = this.add.graphics(); g.lineStyle(1,0x00a8ff,.18); for(let x=0;x<900;x+=45)g.lineBetween(x,0,x,540); for(let y=0;y<540;y+=45)g.lineBetween(0,y,900,y); }
  spawnFloatingText(x: number, y: number, label: string, colorHex: string, isMilestone = false) { const text=this.add.text(x,y,label,{fontFamily:'monospace',fontStyle:'bold',fontSize:isMilestone?'22px':'18px',color:colorHex,stroke:'#061329',strokeThickness:5,shadow:{offsetX:2,offsetY:2,color:'#000000',blur:4,fill:true}}).setDepth(20); this.tweens.add({targets:text,y:y-48,alpha:0,scale:isMilestone?1.2:1.05,duration:900,onComplete:()=>text.destroy()}); }
}
