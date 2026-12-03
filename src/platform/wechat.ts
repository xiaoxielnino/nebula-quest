import { PlatformAdapter, PlatformType } from './adapter';

declare const wx: {
  createCanvas: () => HTMLCanvasElement;
  getSystemInfoSync: () => { screenWidth: number; screenHeight: number; pixelRatio: number };
  onWindowResize: (callback: () => void) => void;
  offWindowResize: (callback: () => void) => void;
  vibrateShort: () => void;
  setStorageSync: (key: string, value: string) => void;
  getStorageSync: (key: string) => string;
  removeStorageSync: (key: string) => void;
  shareAppMessage: (data: { title?: string; imageUrl?: string }) => void;
};

declare const canvas: HTMLCanvasElement;

export function createWechatAdapter(): PlatformAdapter {
  const mainCanvas = typeof canvas !== 'undefined' ? canvas : wx.createCanvas();
  const systemInfo = wx.getSystemInfoSync();

  mainCanvas.width = systemInfo.screenWidth * systemInfo.pixelRatio;
  mainCanvas.height = systemInfo.screenHeight * systemInfo.pixelRatio;

  const resizeCallbacks: (() => void)[] = [];

  wx.onWindowResize(() => {
    resizeCallbacks.forEach(cb => cb());
  });

  const adapter: PlatformAdapter = {
    type: 'wechat' as PlatformType,

    getCanvas(): HTMLCanvasElement {
      return mainCanvas;
    },

    getWindow(): Window {
      return globalThis as unknown as Window;
    },

    requestAnimationFrame(callback: FrameRequestCallback): number {
      return requestAnimationFrame(callback);
    },

    cancelAnimationFrame(id: number): void {
      cancelAnimationFrame(id);
    },

    now(): number {
      return Date.now();
    },

    getDevicePixelRatio(): number {
      return systemInfo.pixelRatio;
    },

    getScreenSize(): { width: number; height: number } {
      const info = wx.getSystemInfoSync();
      return {
        width: info.screenWidth,
        height: info.screenHeight,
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

    vibrate(_duration: number): void {
      wx.vibrateShort();
    },

    storage: {
      async get(key: string): Promise<string | null> {
        try {
          const value = wx.getStorageSync(key);
          return value || null;
        } catch {
          return null;
        }
      },

      async set(key: string, value: string): Promise<void> {
        try {
          wx.setStorageSync(key, value);
        } catch (e) {
          console.error('WeChat storage set error:', e);
        }
      },

      async remove(key: string): Promise<void> {
        try {
          wx.removeStorageSync(key);
        } catch (e) {
          console.error('WeChat storage remove error:', e);
        }
      },
    },

    async share(data): Promise<void> {
      wx.shareAppMessage({
        title: data.title,
        imageUrl: data.imageUrl,
      });
    },
  };

  return adapter;
}
