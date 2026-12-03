import { Game } from './core/Game';

function init(): void {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  
  if (!canvas) {
    console.error('Canvas element not found');
    return;
  }

  const game = new Game(canvas, {
    width: 800,
    height: 600,
    gravity: 1200,
    debug: false,
  });

  game.start();

  console.log('🌟 星云历险记 | Nebula Quest 已启动');
  console.log('操作说明:');
  console.log('  移动: A/D 或 ←/→');
  console.log('  跳跃: Space 或 W');
  console.log('  攻击: J 或 Z');
  console.log('  技能: K 或 X');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
