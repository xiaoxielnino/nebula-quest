import { Rectangle, Vector2 } from '../utils/types';

export interface PhysicsBody {
  position: Vector2;
  velocity: Vector2;
  width: number;
  height: number;
  isGrounded: boolean;
  gravityScale: number;
}

export function createPhysicsBody(
  x: number,
  y: number,
  width: number,
  height: number
): PhysicsBody {
  return {
    position: { x, y },
    velocity: { x: 0, y: 0 },
    width,
    height,
    isGrounded: false,
    gravityScale: 1,
  };
}

export function getBodyRect(body: PhysicsBody): Rectangle {
  return {
    x: body.position.x,
    y: body.position.y,
    width: body.width,
    height: body.height,
  };
}

export function rectIntersects(a: Rectangle, b: Rectangle): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

export function rectContainsPoint(rect: Rectangle, point: Vector2): boolean {
  return (
    point.x >= rect.x &&
    point.x <= rect.x + rect.width &&
    point.y >= rect.y &&
    point.y <= rect.y + rect.height
  );
}

export interface Platform {
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'solid' | 'one-way';
}

export function applyGravity(body: PhysicsBody, gravity: number, dt: number): void {
  if (!body.isGrounded) {
    body.velocity.y += gravity * body.gravityScale * dt;
  }
}

export function moveBody(body: PhysicsBody, dt: number): void {
  body.position.x += body.velocity.x * dt;
  body.position.y += body.velocity.y * dt;
}

export function resolvePlatformCollisions(
  body: PhysicsBody,
  platforms: Platform[],
  _dt: number
): void {
  body.isGrounded = false;

  for (const platform of platforms) {
    const bodyRect = getBodyRect(body);
    const platRect: Rectangle = {
      x: platform.x,
      y: platform.y,
      width: platform.width,
      height: platform.height,
    };

    if (!rectIntersects(bodyRect, platRect)) continue;

    const overlapLeft = bodyRect.x + bodyRect.width - platRect.x;
    const overlapRight = platRect.x + platRect.width - bodyRect.x;
    const overlapTop = bodyRect.y + bodyRect.height - platRect.y;
    const overlapBottom = platRect.y + platRect.height - bodyRect.y;

    const minOverlapX = Math.min(overlapLeft, overlapRight);
    const minOverlapY = Math.min(overlapTop, overlapBottom);

    if (platform.type === 'one-way') {
      if (body.velocity.y >= 0 && overlapTop < 20 && overlapTop < minOverlapX) {
        body.position.y = platRect.y - body.height;
        body.velocity.y = 0;
        body.isGrounded = true;
      }
    } else {
      if (minOverlapY < minOverlapX) {
        if (overlapTop < overlapBottom) {
          body.position.y = platRect.y - body.height;
          body.velocity.y = 0;
          body.isGrounded = true;
        } else {
          body.position.y = platRect.y + platRect.height;
          body.velocity.y = 0;
        }
      } else {
        if (overlapLeft < overlapRight) {
          body.position.x = platRect.x - body.width;
          body.velocity.x = 0;
        } else {
          body.position.x = platRect.x + platRect.width;
          body.velocity.x = 0;
        }
      }
    }
  }
}

export function distanceBetween(a: Vector2, b: Vector2): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}
