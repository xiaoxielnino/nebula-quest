import { PhysicsBody, createPhysicsBody } from '../core/Physics';
import { Renderer } from '../core/Renderer';
import { Vector2 } from '../utils/types';

export abstract class Entity {
  body: PhysicsBody;
  isActive = true;
  facingRight = true;

  constructor(x: number, y: number, width: number, height: number) {
    this.body = createPhysicsBody(x, y, width, height);
  }

  get position(): Vector2 {
    return this.body.position;
  }

  get centerX(): number {
    return this.body.position.x + this.body.width / 2;
  }

  get centerY(): number {
    return this.body.position.y + this.body.height / 2;
  }

  abstract update(dt: number): void;
  abstract render(renderer: Renderer): void;

  destroy(): void {
    this.isActive = false;
  }
}
