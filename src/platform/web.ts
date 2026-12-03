import { PlatformAdapter, PlatformType } from './adapter';

export function createWebAdapter(canvas?: HTMLCanvasElement): PlatformAdapter {
  const targetCanvas = canvas || document.getElementById('game-canvas') as HTMLCanvasElement;
  
  if (!targetCanvas) {
    throw new Error('Canvas element not found. Provide a canvas or add #game-canvas to the DOM.');
  }

  const resizeCallbacks: (() => void)[] = [];

  const handleResize = () => {
    resizeCallbacks.forEach(cb => cb());
  };

  window.addEventListener('resize', handleResize);

  const adapter: PlatformAdapter = {
    type: 'web' as PlatformType,

    getCanvas(): HTMLCanvasElement {
      return targetCanvas;
    },

    getWindow(): Window {
      return window;
    },

    requestAnimationFrame(callback: FrameRequestCallback): number {
      return window.requestAnimationFrame(callback);
    },

    cancelAnimationFrame(id: number): void {
      window.cancelAnimationFrame(id);
    },

    now(): number {
      return performance.now();
    },

    getDevicePixelRatio(): number {
      return window.devicePixelRatio || 1;
    },

    getScreenSize(): { width: number; height: number } {
      return {
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },

    onResize(callback: () => void): void {
      resizeCallbacks.push(callback);
    },

    offResize(callback: () => void): void {
      const index = resizeCallbacks.indexOf(callback);
      if (index !== -1) {
        resizeCallbacks.splice(index, 1);
      }
    },

    vibrate(duration: number): void {
      if (navigator.vibrate) {
        navigator.vibrate(duration);
      }
    },

    storage: {
      async get(key: string): Promise<string | null> {
        return localStorage.getItem(key);
      },

      async set(key: string, value: string): Promise<void> {
        localStorage.setItem(key, value);
      },

      async remove(key: string): Promise<void> {
        localStorage.removeItem(key);
      },
    },

    async share(data): Promise<void> {
      if (navigator.share) {
        await navigator.share({
          title: data.title,
          text: data.text,
          url: data.url,
        });
      } else {
        console.warn('Web Share API not supported');
      }
    },
  };

  return adapter;
}
