import { InputState, Vector2 } from '../utils/types';

export class Input {
  private state: InputState = {
    left: false,
    right: false,
    jump: false,
    attack: false,
    skill: false,
  };

  private touchStartPos: Vector2 | null = null;
  private joystickCenter: Vector2 = { x: 120, y: 0 };
  private joystickRadius = 60;
  private joystickKnob: Vector2 = { x: 0, y: 0 };
  private isJoystickActive = false;

  private attackPressed = false;
  private skillPressed = false;

  private canvasHeight = 600;

  constructor(canvas: HTMLCanvasElement) {
    this.canvasHeight = canvas.height;
    this.joystickCenter.y = this.canvasHeight - 100;
    this.joystickKnob = { ...this.joystickCenter };

    this.setupKeyboard();
    this.setupTouch(canvas);
  }

  updateCanvasSize(height: number): void {
    this.canvasHeight = height;
    this.joystickCenter.y = this.canvasHeight - 100;
    if (!this.isJoystickActive) {
      this.joystickKnob = { ...this.joystickCenter };
    }
  }

  private setupKeyboard(): void {
    window.addEventListener('keydown', (e) => {
      switch (e.code) {
        case 'ArrowLeft':
        case 'KeyA':
          this.state.left = true;
          break;
        case 'ArrowRight':
        case 'KeyD':
          this.state.right = true;
          break;
        case 'ArrowUp':
        case 'KeyW':
        case 'Space':
          this.state.jump = true;
          break;
        case 'KeyJ':
        case 'KeyZ':
          this.state.attack = true;
          this.attackPressed = true;
          break;
        case 'KeyK':
        case 'KeyX':
          this.state.skill = true;
          this.skillPressed = true;
          break;
      }
    });

    window.addEventListener('keyup', (e) => {
      switch (e.code) {
        case 'ArrowLeft':
        case 'KeyA':
          this.state.left = false;
          break;
        case 'ArrowRight':
        case 'KeyD':
          this.state.right = false;
          break;
        case 'ArrowUp':
        case 'KeyW':
        case 'Space':
          this.state.jump = false;
          break;
        case 'KeyJ':
        case 'KeyZ':
          this.state.attack = false;
          break;
        case 'KeyK':
        case 'KeyX':
          this.state.skill = false;
          break;
      }
    });
  }

  private setupTouch(canvas: HTMLCanvasElement): void {
    const getCanvasPos = (clientX: number, clientY: number): Vector2 => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY,
      };
    };

    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      for (const touch of Array.from(e.changedTouches)) {
        const pos = getCanvasPos(touch.clientX, touch.clientY);
        
        if (pos.x < canvas.width / 2) {
          this.touchStartPos = pos;
          this.isJoystickActive = true;
          this.joystickCenter = { x: pos.x, y: pos.y };
          this.joystickKnob = { ...this.joystickCenter };
        } else {
          const buttonY = this.canvasHeight - 80;
          const attackX = canvas.width - 150;
          const skillX = canvas.width - 60;
          const jumpX = canvas.width - 105;
          const jumpY = this.canvasHeight - 150;

          if (this.isInButton(pos, { x: attackX, y: buttonY }, 35)) {
            this.state.attack = true;
            this.attackPressed = true;
          } else if (this.isInButton(pos, { x: skillX, y: buttonY }, 30)) {
            this.state.skill = true;
            this.skillPressed = true;
          } else if (this.isInButton(pos, { x: jumpX, y: jumpY }, 35)) {
            this.state.jump = true;
          }
        }
      }
    });

    canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (const touch of Array.from(e.touches)) {
        const pos = getCanvasPos(touch.clientX, touch.clientY);
        
        if (this.isJoystickActive && pos.x < canvas.width / 2) {
          const dx = pos.x - this.joystickCenter.x;
          const dy = pos.y - this.joystickCenter.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist > this.joystickRadius) {
            this.joystickKnob.x = this.joystickCenter.x + (dx / dist) * this.joystickRadius;
            this.joystickKnob.y = this.joystickCenter.y + (dy / dist) * this.joystickRadius;
          } else {
            this.joystickKnob.x = pos.x;
            this.joystickKnob.y = pos.y;
          }

          const normalizedX = (this.joystickKnob.x - this.joystickCenter.x) / this.joystickRadius;
          this.state.left = normalizedX < -0.3;
          this.state.right = normalizedX > 0.3;
        }
      }
    });

    canvas.addEventListener('touchend', (e) => {
      e.preventDefault();
      if (e.touches.length === 0 || !Array.from(e.touches).some(t => {
        const pos = getCanvasPos(t.clientX, t.clientY);
        return pos.x < canvas.width / 2;
      })) {
        this.isJoystickActive = false;
        this.touchStartPos = null;
        this.state.left = false;
        this.state.right = false;
        this.joystickCenter = { x: 120, y: this.canvasHeight - 100 };
        this.joystickKnob = { ...this.joystickCenter };
      }
      
      this.state.jump = false;
      this.state.attack = false;
      this.state.skill = false;
    });

    canvas.addEventListener('touchcancel', () => {
      this.reset();
    });
  }

  private isInButton(pos: Vector2, center: Vector2, radius: number): boolean {
    const dx = pos.x - center.x;
    const dy = pos.y - center.y;
    return dx * dx + dy * dy <= radius * radius;
  }

  getState(): InputState {
    return { ...this.state };
  }

  consumeAttack(): boolean {
    if (this.attackPressed) {
      this.attackPressed = false;
      return true;
    }
    return false;
  }

  consumeSkill(): boolean {
    if (this.skillPressed) {
      this.skillPressed = false;
      return true;
    }
    return false;
  }

  getJoystickState(): { center: Vector2; knob: Vector2; active: boolean } {
    return {
      center: { ...this.joystickCenter },
      knob: { ...this.joystickKnob },
      active: this.isJoystickActive,
    };
  }

  reset(): void {
    this.state = {
      left: false,
      right: false,
      jump: false,
      attack: false,
      skill: false,
    };
    this.isJoystickActive = false;
    this.attackPressed = false;
    this.skillPressed = false;
  }
}
