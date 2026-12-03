export interface Vector2 {
  x: number;
  y: number;
}

export interface Rectangle {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface InputState {
  left: boolean;
  right: boolean;
  jump: boolean;
  attack: boolean;
  skill: boolean;
}

export interface GameConfig {
  width: number;
  height: number;
  gravity: number;
  debug: boolean;
}

export const DEFAULT_CONFIG: GameConfig = {
  width: 800,
  height: 600,
  gravity: 1200,
  debug: false,
};
