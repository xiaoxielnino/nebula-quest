import { Vector2 } from '../utils/types';

export class Renderer {
  private ctx: CanvasRenderingContext2D;
  private canvas: HTMLCanvasElement;
  
  camera: Vector2 = { x: 0, y: 0 };
  cameraTarget: Vector2 | null = null;
  
  width: number;
  height: number;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Failed to get 2D context');
    this.ctx = ctx;
    
    this.width = canvas.width;
    this.height = canvas.height;
  }

  resize(width: number, height: number): void {
    this.canvas.width = width;
    this.canvas.height = height;
    this.width = width;
    this.height = height;
  }

  clear(): void {
    this.ctx.fillStyle = '#0a0a2e';
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  updateCamera(mapWidth: number, _dt: number): void {
    if (this.cameraTarget) {
      const targetX = this.cameraTarget.x - this.width / 2;
      
      const smoothing = 0.1;
      this.camera.x += (targetX - this.camera.x) * smoothing;
      
      this.camera.x = Math.max(0, Math.min(this.camera.x, mapWidth - this.width));
    }
  }

  drawBackground(mapWidth: number): void {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
    gradient.addColorStop(0, '#0a0a2e');
    gradient.addColorStop(0.5, '#1a1a4e');
    gradient.addColorStop(1, '#0a0a3e');
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.width, this.height);

    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    for (let i = 0; i < 50; i++) {
      const x = ((i * 137) % mapWidth) - this.camera.x * 0.3;
      const y = (i * 73) % this.height;
      const size = (i % 3) + 1;
      if (x > -10 && x < this.width + 10) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, size, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }

    this.ctx.fillStyle = 'rgba(100, 100, 200, 0.1)';
    for (let i = 0; i < 5; i++) {
      const x = ((i * 300) % mapWidth) - this.camera.x * 0.5;
      const y = this.height - 100 - (i * 50) % 200;
      if (x > -200 && x < this.width + 200) {
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
        this.ctx.lineTo(x + 60, y - 100);
        this.ctx.lineTo(x + 120, y);
        this.ctx.closePath();
        this.ctx.fill();
      }
    }
  }

  drawRect(
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
    useCamera = true
  ): void {
    const drawX = useCamera ? x - this.camera.x : x;
    const drawY = useCamera ? y - this.camera.y : y;
    this.ctx.fillStyle = color;
    this.ctx.fillRect(drawX, drawY, width, height);
  }

  drawCircle(
    x: number,
    y: number,
    radius: number,
    color: string,
    useCamera = true
  ): void {
    const drawX = useCamera ? x - this.camera.x : x;
    const drawY = useCamera ? y - this.camera.y : y;
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawText(
    text: string,
    x: number,
    y: number,
    color: string,
    font = '16px Arial',
    align: CanvasTextAlign = 'left',
    useCamera = false
  ): void {
    const drawX = useCamera ? x - this.camera.x : x;
    const drawY = useCamera ? y - this.camera.y : y;
    this.ctx.fillStyle = color;
    this.ctx.font = font;
    this.ctx.textAlign = align;
    this.ctx.fillText(text, drawX, drawY);
  }

  drawRoundedRect(
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    color: string,
    useCamera = false
  ): void {
    const drawX = useCamera ? x - this.camera.x : x;
    const drawY = useCamera ? y - this.camera.y : y;
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.roundRect(drawX, drawY, width, height, radius);
    this.ctx.fill();
  }

  drawStrokeRect(
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
    lineWidth = 2,
    useCamera = false
  ): void {
    const drawX = useCamera ? x - this.camera.x : x;
    const drawY = useCamera ? y - this.camera.y : y;
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = lineWidth;
    this.ctx.strokeRect(drawX, drawY, width, height);
  }

  drawStrokeCircle(
    x: number,
    y: number,
    radius: number,
    color: string,
    lineWidth = 2,
    useCamera = false
  ): void {
    const drawX = useCamera ? x - this.camera.x : x;
    const drawY = useCamera ? y - this.camera.y : y;
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = lineWidth;
    this.ctx.beginPath();
    this.ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
    this.ctx.stroke();
  }

  drawGradientRect(
    x: number,
    y: number,
    width: number,
    height: number,
    colors: string[],
    useCamera = false
  ): void {
    const drawX = useCamera ? x - this.camera.x : x;
    const drawY = useCamera ? y - this.camera.y : y;
    const gradient = this.ctx.createLinearGradient(drawX, drawY, drawX + width, drawY);
    colors.forEach((color, i) => {
      gradient.addColorStop(i / (colors.length - 1), color);
    });
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(drawX, drawY, width, height);
  }

  getContext(): CanvasRenderingContext2D {
    return this.ctx;
  }
}
