import { Platform } from '../core/Physics';
import { EnemyConfig } from '../entities/Enemy';

export interface LevelData {
  name: string;
  width: number;
  height: number;
  playerStart: { x: number; y: number };
  platforms: Platform[];
  enemies: EnemyConfig[];
}

export const level1: LevelData = {
  name: '晶蓝星域 1-1',
  width: 2400,
  height: 600,

  playerStart: { x: 100, y: 400 },

  platforms: [
    { x: 0, y: 550, width: 600, height: 50, type: 'solid' },
    { x: 700, y: 550, width: 400, height: 50, type: 'solid' },
    { x: 1200, y: 550, width: 600, height: 50, type: 'solid' },
    { x: 1900, y: 550, width: 500, height: 50, type: 'solid' },

    { x: 200, y: 450, width: 150, height: 20, type: 'one-way' },
    { x: 450, y: 380, width: 120, height: 20, type: 'one-way' },
    { x: 650, y: 300, width: 100, height: 20, type: 'one-way' },

    { x: 850, y: 420, width: 180, height: 30, type: 'solid' },
    { x: 1050, y: 350, width: 100, height: 20, type: 'one-way' },

    { x: 1300, y: 450, width: 200, height: 20, type: 'one-way' },
    { x: 1550, y: 380, width: 150, height: 20, type: 'one-way' },
    { x: 1750, y: 300, width: 120, height: 20, type: 'one-way' },

    { x: 1950, y: 420, width: 150, height: 30, type: 'solid' },
    { x: 2150, y: 350, width: 100, height: 20, type: 'one-way' },
  ],

  enemies: [
    {
      x: 400,
      y: 500,
      hp: 30,
      damage: 5,
      speed: 60,
      patrolRange: 80,
      dropType: 'star_shard',
    },
    {
      x: 900,
      y: 370,
      hp: 30,
      damage: 5,
      speed: 50,
      patrolRange: 60,
      dropType: 'star_shard',
    },
    {
      x: 1400,
      y: 500,
      hp: 40,
      damage: 8,
      speed: 70,
      patrolRange: 100,
      dropType: 'star_shard',
    },
  ],
};
