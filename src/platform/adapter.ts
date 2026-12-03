export type PlatformType = 'web' | 'wechat' | 'douyin';

export interface PlatformAdapter {
  type: PlatformType;
  getCanvas(): HTMLCanvasElement;
  getWindow(): Window;
  requestAnimationFrame(callback: FrameRequestCallback): number;
  cancelAnimationFrame(id: number): void;
  now(): number;
  getDevicePixelRatio(): number;
  getScreenSize(): { width: number; height: number };
  onResize(callback: () => void): void;
  offResize(callback: () => void): void;
  vibrate?(duration: number): void;
  storage?: {
    get(key: string): Promise<string | null>;
    set(key: string, value: string): Promise<void>;
    remove(key: string): Promise<void>;
  };
  share?(data: ShareData): Promise<void>;
}

export interface ShareData {
  title?: string;
  text?: string;
  url?: string;
  imageUrl?: string;
}

let currentAdapter: PlatformAdapter | null = null;

export function setAdapter(adapter: PlatformAdapter): void {
  currentAdapter = adapter;
}

export function getAdapter(): PlatformAdapter {
  if (!currentAdapter) {
    throw new Error('Platform adapter not initialized. Call setAdapter() first.');
  }
  return currentAdapter;
}

export function detectPlatform(): PlatformType {
  if (typeof wx !== 'undefined' && typeof wx.createCanvas === 'function') {
    return 'wechat';
  }
  if (typeof tt !== 'undefined' && typeof tt.createCanvas === 'function') {
    return 'douyin';
  }
  return 'web';
}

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

declare const tt: {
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
