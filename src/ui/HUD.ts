import { Renderer } from '../core/Renderer';
import { Player } from '../entities/Player';

export class HUD {
  private player: Player;

  constructor(player: Player) {
    this.player = player;
  }

  render(renderer: Renderer): void {
    this.renderHealthBar(renderer);
    this.renderSkillIcon(renderer);
    this.renderCollectedItems(renderer);
    this.renderInstructions(renderer);
  }

  private renderHealthBar(renderer: Renderer): void {
    const x = 20;
    const y = 20;
    const width = 200;
    const height = 20;
    const hpPercent = this.player.hp / this.player.maxHp;

    renderer.drawRoundedRect(x - 2, y - 2, width + 4, height + 4, 5, 'rgba(0,0,0,0.5)');
    
    renderer.drawRoundedRect(x, y, width, height, 3, '#333333');
    
    const hpColor = hpPercent > 0.5 ? '#44ff44' : hpPercent > 0.25 ? '#ffff44' : '#ff4444';
    if (hpPercent > 0) {
      renderer.drawRoundedRect(x, y, width * hpPercent, height, 3, hpColor);
    }
    
    renderer.drawText(
      `HP: ${this.player.hp}/${this.player.maxHp}`,
      x + width / 2,
      y + 15,
      '#ffffff',
      'bold 14px Arial',
      'center'
    );
  }

  private renderSkillIcon(renderer: Renderer): void {
    const x = 20;
    const y = 50;
    const size = 50;

    renderer.drawRoundedRect(x, y, size, size, 8, 'rgba(0,0,0,0.5)');
    
    const cooldownPercent = this.player.skillCooldownPercent;
    if (cooldownPercent > 0) {
      renderer.drawRoundedRect(x, y, size, size * cooldownPercent, 8, 'rgba(0,0,0,0.7)');
    }
    
    renderer.drawCircle(x + size / 2, y + size / 2, 15, cooldownPercent > 0 ? '#666666' : '#00ffff');
    renderer.drawCircle(x + size / 2, y + size / 2, 8, cooldownPercent > 0 ? '#444444' : '#ffffff');

    if (cooldownPercent > 0) {
      renderer.drawText(
        Math.ceil(cooldownPercent * 3).toString(),
        x + size / 2,
        y + size / 2 + 5,
        '#ffffff',
        'bold 16px Arial',
        'center'
      );
    }

    renderer.drawText('K / X', x + size / 2, y + size + 15, '#aaaaaa', '12px Arial', 'center');
  }

  private renderCollectedItems(renderer: Renderer): void {
    const x = 20;
    const y = 130;

    const shardCount = this.player.collectedItems.filter(i => i === 'star_shard').length;
    
    renderer.drawCircle(x + 15, y + 10, 12, 'rgba(0, 200, 255, 0.3)');
    renderer.drawCircle(x + 15, y + 10, 8, '#00d4ff');
    renderer.drawCircle(x + 15, y + 10, 4, '#ffffff');
    
    renderer.drawText(
      `x ${shardCount}`,
      x + 35,
      y + 15,
      '#00d4ff',
      'bold 16px Arial',
      'left'
    );
  }

  private renderInstructions(renderer: Renderer): void {
    const y = renderer.height - 30;
    
    renderer.drawText(
      '移动: A/D 或 ←/→ | 跳跃: Space/W | 攻击: J/Z | 技能: K/X',
      renderer.width / 2,
      y,
      'rgba(255,255,255,0.5)',
      '12px Arial',
      'center'
    );
  }
}
