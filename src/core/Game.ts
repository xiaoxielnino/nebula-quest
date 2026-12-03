import { Renderer } from './Renderer';
import { Input } from './Input';
import { GameScene } from '../scenes/GameScene';
import { level1 } from '../maps/level1';
import { GameConfig, DEFAULT_CONFIG } from '../utils/types';

export class Game {
  private canvas: HTMLCanvasElement;
  private renderer: Renderer;
  private input: Input;
  private scene: GameScene;
  private config: GameConfig;

  private lastTime = 0;
  private running = false;

  constructor(canvas: HTMLCanvasElement, config: Partial<GameConfig> = {}) {
    this.canvas = canvas;
    this.config = { ...DEFAULT_CONFIG, ...config };

    this.resize();
    window.addEventListener('resize', () => this.resize());

    this.renderer = new Renderer(canvas);
    this.input = new Input(canvas);
    this.scene = new GameScene(this.renderer, this.input, level1);
  }

  private resize(): void {
    const container = this.canvas.parentElement;
    if (!container) return;

    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;

    const targetAspect = this.config.width / this.config.height;
    const containerAspect = containerWidth / containerHeight;

    let canvasWidth: number;
    let canvasHeight: number;

    if (containerAspect > targetAspect) {
      canvasHeight = containerHeight;
      canvasWidth = canvasHeight * targetAspect;
    } else {
      canvasWidth = containerWidth;
      canvasHeight = canvasWidth / targetAspect;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    
    this.canvas.width = this.config.width * dpr;
    this.canvas.height = this.config.height * dpr;
    
    this.canvas.style.width = `${canvasWidth}px`;
    this.canvas.style.height = `${canvasHeight}px`;

    if (this.renderer) {
      this.renderer.resize(this.config.width * dpr, this.config.height * dpr);
      const ctx = this.renderer.getContext();
      ctx.scale(dpr, dpr);
      this.renderer.width = this.config.width;
      this.renderer.height = this.config.height;
    }

    if (this.scene) {
      this.scene.resize(this.config.width, this.config.height);
    }

    if (this.input) {
      this.input.updateCanvasSize(this.config.height);
    }
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.loop();
  }

  private loop = (): void => {
    if (!this.running) return;

    const currentTime = performance.now();
    const dt = Math.min((currentTime - this.lastTime) / 1000, 0.1);
    this.lastTime = currentTime;

    this.scene.update(dt);
    this.scene.render();

    requestAnimationFrame(this.loop);
  };

  stop(): void {
    this.running = false;
  }
}
