import { Renderer } from '../core/Renderer';
import { Input } from '../core/Input';

export class TouchControls {
  private input: Input;
  private canvasHeight: number;
  private canvasWidth: number;

  constructor(input: Input, width: number, height: number) {
    this.input = input;
    this.canvasWidth = width;
    this.canvasHeight = height;
  }

  updateSize(width: number, height: number): void {
    this.canvasWidth = width;
    this.canvasHeight = height;
  }

  render(renderer: Renderer): void {
    if (!this.isTouchDevice()) return;

    this.renderJoystick(renderer);
    this.renderActionButtons(renderer);
  }

  private isTouchDevice(): boolean {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }

  private renderJoystick(renderer: Renderer): void {
    const joystick = this.input.getJoystickState();
    
    renderer.drawCircle(
      joystick.center.x,
      joystick.center.y,
      60,
      'rgba(255, 255, 255, 0.15)',
      false
    );
    renderer.drawStrokeCircle(
      joystick.center.x,
      joystick.center.y,
      60,
      'rgba(255, 255, 255, 0.3)',
      2,
      false
    );

    renderer.drawCircle(
      joystick.knob.x,
      joystick.knob.y,
      30,
      joystick.active ? 'rgba(100, 200, 255, 0.6)' : 'rgba(255, 255, 255, 0.4)',
      false
    );
  }

  private renderActionButtons(renderer: Renderer): void {
    const buttonY = this.canvasHeight - 80;
    const jumpY = this.canvasHeight - 150;

    this.renderButton(renderer, this.canvasWidth - 105, jumpY, 35, 'W', '#44aaff');

    this.renderButton(renderer, this.canvasWidth - 150, buttonY, 35, 'J', '#ff4444');
    this.renderButton(renderer, this.canvasWidth - 60, buttonY, 30, 'K', '#44ffaa');
  }

  private renderButton(
    renderer: Renderer,
    x: number,
    y: number,
    radius: number,
    label: string,
    color: string
  ): void {
    renderer.drawCircle(x, y, radius, 'rgba(0, 0, 0, 0.4)', false);
    renderer.drawStrokeCircle(x, y, radius, color, 3, false);
    renderer.drawText(label, x, y + 6, color, 'bold 18px Arial', 'center');
  }
}
