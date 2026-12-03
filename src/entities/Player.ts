import { Entity } from './Entity';
import { Renderer } from '../core/Renderer';
import { Input } from '../core/Input';
import { Platform, applyGravity, moveBody, resolvePlatformCollisions } from '../core/Physics';
import { Rectangle } from '../utils/types';

export class Player extends Entity {
  private input: Input;
  private platforms: Platform[] = [];

  maxHp = 100;
  hp = 100;
  
  private moveSpeed = 250;
  private jumpForce = -500;
  private canJump = true;

  private attackCooldown = 0;
  private attackCooldownMax = 0.3;
  private isAttacking = false;
  private attackTimer = 0;
  private attackDuration = 0.2;
  private attackDamage = 10;
  private attackRange = 60;

  private skillCooldown = 0;
  private skillCooldownMax = 3;
  private skillDamage = 25;
  skillCooldownPercent = 0;

  projectiles: { x: number; y: number; vx: number; damage: number; life: number }[] = [];

  invincibleTime = 0;
  private blinkTimer = 0;

  collectedItems: string[] = [];

  constructor(input: Input, x: number, y: number) {
    super(x, y, 40, 56);
    this.input = input;
  }

  setPlatforms(platforms: Platform[]): void {
    this.platforms = platforms;
  }

  update(dt: number): void {
    const inputState = this.input.getState();

    if (inputState.left) {
      this.body.velocity.x = -this.moveSpeed;
      this.facingRight = false;
    } else if (inputState.right) {
      this.body.velocity.x = this.moveSpeed;
      this.facingRight = true;
    } else {
      this.body.velocity.x *= 0.8;
      if (Math.abs(this.body.velocity.x) < 1) this.body.velocity.x = 0;
    }

    if (inputState.jump && this.body.isGrounded && this.canJump) {
      this.body.velocity.y = this.jumpForce;
      this.body.isGrounded = false;
      this.canJump = false;
    }
    if (!inputState.jump) {
      this.canJump = true;
    }

    applyGravity(this.body, 1200, dt);
    moveBody(this.body, dt);
    resolvePlatformCollisions(this.body, this.platforms, dt);

    if (this.attackCooldown > 0) {
      this.attackCooldown -= dt;
    }
    if (this.input.consumeAttack() && this.attackCooldown <= 0) {
      this.isAttacking = true;
      this.attackTimer = this.attackDuration;
      this.attackCooldown = this.attackCooldownMax;
    }
    if (this.isAttacking) {
      this.attackTimer -= dt;
      if (this.attackTimer <= 0) {
        this.isAttacking = false;
      }
    }

    if (this.skillCooldown > 0) {
      this.skillCooldown -= dt;
    }
    this.skillCooldownPercent = Math.max(0, this.skillCooldown / this.skillCooldownMax);

    if (this.input.consumeSkill() && this.skillCooldown <= 0) {
      this.fireSkill();
      this.skillCooldown = this.skillCooldownMax;
    }

    for (const proj of this.projectiles) {
      proj.x += proj.vx * dt;
      proj.life -= dt;
    }
    this.projectiles = this.projectiles.filter(p => p.life > 0);

    if (this.invincibleTime > 0) {
      this.invincibleTime -= dt;
      this.blinkTimer += dt;
    }
  }

  private fireSkill(): void {
    const vx = this.facingRight ? 600 : -600;
    this.projectiles.push({
      x: this.centerX + (this.facingRight ? 30 : -30),
      y: this.centerY,
      vx,
      damage: this.skillDamage,
      life: 1.5,
    });
  }

  getAttackHitbox(): Rectangle | null {
    if (!this.isAttacking) return null;
    const x = this.facingRight
      ? this.position.x + this.body.width
      : this.position.x - this.attackRange;
    return {
      x,
      y: this.position.y,
      width: this.attackRange,
      height: this.body.height,
    };
  }

  getAttackDamage(): number {
    return this.attackDamage;
  }

  takeDamage(damage: number): void {
    if (this.invincibleTime > 0) return;
    this.hp = Math.max(0, this.hp - damage);
    this.invincibleTime = 1.0;
  }

  collectItem(itemType: string): void {
    this.collectedItems.push(itemType);
  }

  render(renderer: Renderer): void {
    if (this.invincibleTime > 0 && Math.floor(this.blinkTimer * 10) % 2 === 0) {
      return;
    }

    const x = this.position.x;
    const y = this.position.y;

    renderer.drawRect(x + 8, y, 24, 56, '#3a7bd5', true);
    
    renderer.drawCircle(x + 20, y + 10, 12, '#ffd6b3', true);
    
    renderer.drawRect(x + 10, y + 2, 20, 8, '#4a9fff', true);

    if (this.isAttacking) {
      const swordX = this.facingRight ? x + 40 : x - 30;
      const swordColor = '#00ffff';
      renderer.drawRect(swordX, y + 20, 30, 6, swordColor, true);
      renderer.drawRect(swordX + (this.facingRight ? 25 : -5), y + 15, 6, 16, '#ffffff', true);
    }

    for (const proj of this.projectiles) {
      renderer.drawCircle(proj.x, proj.y, 10, '#00ffff', true);
      renderer.drawCircle(proj.x, proj.y, 6, '#ffffff', true);
    }
  }
}
