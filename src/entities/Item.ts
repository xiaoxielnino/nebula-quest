import { Entity } from './Entity';
import { Renderer } from '../core/Renderer';
import { getBodyRect, rectIntersects } from '../core/Physics';
import { Rectangle } from '../utils/types';

export type ItemType = 'star_shard' | 'health_orb';

export interface ItemConfig {
  x: number;
  y: number;
  type: ItemType;
}

export class Item extends Entity {
  type: ItemType;
  private floatOffset = 0;
  private floatSpeed = 3;
  private baseY: number;

  constructor(config: ItemConfig) {
    super(config.x, config.y, 24, 24);
    this.type = config.type;
    this.baseY = config.y;
    this.body.gravityScale = 0;
  }

  update(dt: number): void {
    this.floatOffset += this.floatSpeed * dt;
    this.body.position.y = this.baseY + Math.sin(this.floatOffset) * 5;
  }

  getHitbox(): Rectangle {
    return getBodyRect(this.body);
  }

  checkCollision(rect: Rectangle): boolean {
    return rectIntersects(this.getHitbox(), rect);
  }

  render(renderer: Renderer): void {
    const x = this.position.x + this.body.width / 2;
    const y = this.position.y + this.body.height / 2;

    if (this.type === 'star_shard') {
      renderer.drawCircle(x, y, 14, 'rgba(0, 200, 255, 0.3)', true);
      renderer.drawCircle(x, y, 10, '#00d4ff', true);
      renderer.drawCircle(x, y, 5, '#ffffff', true);
      
      const sparkle = Math.sin(this.floatOffset * 2) * 0.5 + 0.5;
      renderer.drawCircle(x - 5, y - 5, 3 * sparkle, '#ffffff', true);
    } else if (this.type === 'health_orb') {
      renderer.drawCircle(x, y, 14, 'rgba(255, 100, 100, 0.3)', true);
      renderer.drawCircle(x, y, 10, '#ff4444', true);
      renderer.drawCircle(x, y, 5, '#ffaaaa', true);
    }
  }
}
