import { Entity } from './Entity';
import { Renderer } from '../core/Renderer';
import { Platform, applyGravity, moveBody, resolvePlatformCollisions, getBodyRect, rectIntersects } from '../core/Physics';
import { Rectangle } from '../utils/types';

export interface EnemyConfig {
  x: number;
  y: number;
  hp: number;
  damage: number;
  speed: number;
  patrolRange: number;
  dropType: string;
}

export class Enemy extends Entity {
  private platforms: Platform[] = [];
  
  maxHp: number;
  hp: number;
  damage: number;
  
  private speed: number;
  private patrolRange: number;
  private startX: number;
  private direction = 1;

  dropType: string;

  private hurtTimer = 0;

  constructor(config: EnemyConfig) {
    super(config.x, config.y, 40, 40);
    this.maxHp = config.hp;
    this.hp = config.hp;
    this.damage = config.damage;
    this.speed = config.speed;
    this.patrolRange = config.patrolRange;
    this.startX = config.x;
    this.dropType = config.dropType;
  }

  setPlatforms(platforms: Platform[]): void {
    this.platforms = platforms;
  }

  update(dt: number): void {
    this.body.velocity.x = this.speed * this.direction;

    if (this.position.x > this.startX + this.patrolRange) {
      this.direction = -1;
      this.facingRight = false;
    } else if (this.position.x < this.startX - this.patrolRange) {
      this.direction = 1;
      this.facingRight = true;
    }

    applyGravity(this.body, 1200, dt);
    moveBody(this.body, dt);
    resolvePlatformCollisions(this.body, this.platforms, dt);

    if (this.hurtTimer > 0) {
      this.hurtTimer -= dt;
    }
  }

  takeDamage(damage: number): void {
    this.hp -= damage;
    this.hurtTimer = 0.1;
    if (this.hp <= 0) {
      this.destroy();
    }
  }

  getHitbox(): Rectangle {
    return getBodyRect(this.body);
  }

  checkCollision(rect: Rectangle): boolean {
    return rectIntersects(this.getHitbox(), rect);
  }

  render(renderer: Renderer): void {
    const x = this.position.x;
    const y = this.position.y;

    const bodyColor = this.hurtTimer > 0 ? '#ff6666' : '#8b00ff';
    
    renderer.drawRect(x + 5, y + 10, 30, 25, bodyColor, true);
    
    renderer.drawRect(x + 2, y + 5, 36, 15, bodyColor, true);
    
    const eyeX1 = this.facingRight ? x + 25 : x + 10;
    const eyeX2 = this.facingRight ? x + 32 : x + 17;
    renderer.drawCircle(eyeX1, y + 12, 4, '#ff0000', true);
    renderer.drawCircle(eyeX2, y + 12, 4, '#ff0000', true);

    const hpPercent = this.hp / this.maxHp;
    renderer.drawRect(x, y - 10, 40, 5, '#333333', true);
    renderer.drawRect(x, y - 10, 40 * hpPercent, 5, '#ff3333', true);
  }
}
