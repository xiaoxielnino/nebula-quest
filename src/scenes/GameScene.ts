import { Renderer } from '../core/Renderer';
import { Input } from '../core/Input';
import { Player } from '../entities/Player';
import { Enemy } from '../entities/Enemy';
import { Item, ItemType } from '../entities/Item';
import { LevelData } from '../maps/level1';
import { HUD } from '../ui/HUD';
import { TouchControls } from '../ui/TouchControls';
import { getBodyRect, rectIntersects } from '../core/Physics';

export class GameScene {
  private renderer: Renderer;
  private input: Input;
  private player: Player;
  private enemies: Enemy[] = [];
  private items: Item[] = [];
  private hud: HUD;
  private touchControls: TouchControls;
  private levelData: LevelData;

  private gameOver = false;
  private gameOverTimer = 0;

  constructor(renderer: Renderer, input: Input, levelData: LevelData) {
    this.renderer = renderer;
    this.input = input;
    this.levelData = levelData;

    this.player = new Player(
      input,
      levelData.playerStart.x,
      levelData.playerStart.y
    );
    this.player.setPlatforms(levelData.platforms);

    for (const enemyConfig of levelData.enemies) {
      const enemy = new Enemy(enemyConfig);
      enemy.setPlatforms(levelData.platforms);
      this.enemies.push(enemy);
    }

    this.hud = new HUD(this.player);
    this.touchControls = new TouchControls(input, renderer.width, renderer.height);
  }

  update(dt: number): void {
    if (this.gameOver) {
      this.gameOverTimer += dt;
      if (this.gameOverTimer > 3) {
        this.restart();
      }
      return;
    }

    this.player.update(dt);

    for (const enemy of this.enemies) {
      if (enemy.isActive) {
        enemy.update(dt);
      }
    }

    for (const item of this.items) {
      if (item.isActive) {
        item.update(dt);
      }
    }

    this.checkCombat();
    this.checkItemCollection();

    this.renderer.cameraTarget = {
      x: this.player.centerX,
      y: this.player.centerY,
    };
    this.renderer.updateCamera(this.levelData.width, dt);

    if (this.player.hp <= 0) {
      this.gameOver = true;
      this.gameOverTimer = 0;
    }
  }

  private checkCombat(): void {
    const attackHitbox = this.player.getAttackHitbox();
    if (attackHitbox) {
      for (const enemy of this.enemies) {
        if (enemy.isActive && enemy.checkCollision(attackHitbox)) {
          enemy.takeDamage(this.player.getAttackDamage());
          if (!enemy.isActive) {
            this.spawnDrop(enemy);
          }
        }
      }
    }

    for (const proj of this.player.projectiles) {
      const projRect = { x: proj.x - 10, y: proj.y - 10, width: 20, height: 20 };
      for (const enemy of this.enemies) {
        if (enemy.isActive && rectIntersects(projRect, enemy.getHitbox())) {
          enemy.takeDamage(proj.damage);
          proj.life = 0;
          if (!enemy.isActive) {
            this.spawnDrop(enemy);
          }
          break;
        }
      }
    }

    const playerRect = getBodyRect(this.player.body);
    for (const enemy of this.enemies) {
      if (enemy.isActive && rectIntersects(playerRect, enemy.getHitbox())) {
        this.player.takeDamage(enemy.damage);
      }
    }
  }

  private spawnDrop(enemy: Enemy): void {
    const dropType = enemy.dropType as ItemType;
    const item = new Item({
      x: enemy.position.x,
      y: enemy.position.y - 20,
      type: dropType,
    });
    this.items.push(item);
  }

  private checkItemCollection(): void {
    const playerRect = getBodyRect(this.player.body);
    for (const item of this.items) {
      if (item.isActive && item.checkCollision(playerRect)) {
        this.player.collectItem(item.type);
        
        if (item.type === 'health_orb') {
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + 20);
        }
        
        item.destroy();
      }
    }
    this.items = this.items.filter(item => item.isActive);
  }

  private restart(): void {
    this.player = new Player(
      this.input,
      this.levelData.playerStart.x,
      this.levelData.playerStart.y
    );
    this.player.setPlatforms(this.levelData.platforms);

    this.enemies = [];
    for (const enemyConfig of this.levelData.enemies) {
      const enemy = new Enemy(enemyConfig);
      enemy.setPlatforms(this.levelData.platforms);
      this.enemies.push(enemy);
    }

    this.items = [];
    this.hud = new HUD(this.player);
    this.gameOver = false;
    this.gameOverTimer = 0;
  }

  render(): void {
    this.renderer.clear();
    this.renderer.drawBackground(this.levelData.width);

    this.renderPlatforms();

    for (const item of this.items) {
      if (item.isActive) {
        item.render(this.renderer);
      }
    }

    for (const enemy of this.enemies) {
      if (enemy.isActive) {
        enemy.render(this.renderer);
      }
    }

    this.player.render(this.renderer);

    this.hud.render(this.renderer);
    this.touchControls.render(this.renderer);

    this.renderLevelName();

    if (this.gameOver) {
      this.renderGameOver();
    }
  }

  private renderPlatforms(): void {
    for (const platform of this.levelData.platforms) {
      const color = platform.type === 'solid' ? '#4a5568' : '#6b7280';
      const highlightColor = platform.type === 'solid' ? '#5a6578' : '#7b8290';
      
      this.renderer.drawRect(
        platform.x,
        platform.y,
        platform.width,
        platform.height,
        color,
        true
      );

      this.renderer.drawRect(
        platform.x,
        platform.y,
        platform.width,
        4,
        highlightColor,
        true
      );

      if (platform.type === 'solid') {
        this.renderer.drawRect(
          platform.x + 2,
          platform.y + 2,
          platform.width - 4,
          2,
          '#6a7588',
          true
        );
      }
    }
  }

  private renderLevelName(): void {
    this.renderer.drawText(
      this.levelData.name,
      this.renderer.width / 2,
      30,
      'rgba(255, 255, 255, 0.7)',
      'bold 20px Arial',
      'center'
    );
  }

  private renderGameOver(): void {
    this.renderer.drawRect(
      0,
      0,
      this.renderer.width,
      this.renderer.height,
      'rgba(0, 0, 0, 0.7)',
      false
    );

    this.renderer.drawText(
      '游戏结束',
      this.renderer.width / 2,
      this.renderer.height / 2 - 30,
      '#ff4444',
      'bold 48px Arial',
      'center'
    );

    this.renderer.drawText(
      '即将重新开始...',
      this.renderer.width / 2,
      this.renderer.height / 2 + 30,
      '#ffffff',
      '24px Arial',
      'center'
    );
  }

  resize(width: number, height: number): void {
    this.touchControls.updateSize(width, height);
    this.input.updateCanvasSize(height);
  }
}
