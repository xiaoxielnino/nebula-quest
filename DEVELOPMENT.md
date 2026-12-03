# 星云历险记 - 开发指南

## 架构概览

```mermaid
graph TB
    subgraph Core
        Game[Game.ts<br>主循环]
        Renderer[Renderer.ts<br>渲染器]
        Input[Input.ts<br>输入]
        Physics[Physics.ts<br>物理]
    end
    
    subgraph Entities
        Entity[Entity<br>基类]
        Player[Player]
        Enemy[Enemy]
        Item[Item]
    end
    
    subgraph Platform
        Adapter[PlatformAdapter]
        Web[Web]
        WeChat[微信]
        Douyin[抖音]
    end
    
    Game --> Renderer
    Game --> Input
    Game --> GameScene
    GameScene --> Player
    GameScene --> Enemy
    GameScene --> Item
    Player --> Physics
    Enemy --> Physics
    Adapter --> Web
    Adapter --> WeChat
    Adapter --> Douyin
```

## 核心系统

### 游戏循环 (Game.ts)

使用 `requestAnimationFrame` 实现固定时间步长的游戏循环：

```typescript
private loop(timestamp: number): void {
  const dt = Math.min((timestamp - this.lastTime) / 1000, 0.1);
  this.lastTime = timestamp;
  
  this.scene.update(dt);
  this.scene.render();
  
  this.animationId = requestAnimationFrame(this.loop.bind(this));
}
```

### 渲染系统 (Renderer.ts)

Canvas 2D 渲染器，支持：
- 世界坐标 ↔ 屏幕坐标转换
- 相机跟随与平滑插值
- 基础图形绘制（矩形、圆形、文本）
- 背景星空视差效果

### 输入系统 (Input.ts)

统一处理多种输入方式：
- 键盘输入（WASD、方向键、JK/ZX）
- 触屏虚拟摇杆
- 触屏按钮

### 物理系统 (Physics.ts)

简化的 2D 物理：
- 重力加速度
- AABB 碰撞检测
- 平台碰撞（实心/单向）
- 移动与跳跃

## 实体系统

### 实体基类 (Entity.ts)

所有游戏对象的基类，提供：
- 位置、速度、尺寸
- 生命周期管理
- 渲染接口

### 玩家 (Player.ts)

玩家角色实现：
- 状态机：idle, running, jumping, falling, attacking
- 普通攻击：近战范围伤害
- 技能：能量弹远程攻击（3秒冷却）
- 受伤无敌时间

### 敌人 (Enemy.ts)

敌人 AI：
- 巡逻行为：在指定范围内来回移动
- 伤害判定
- 死亡掉落物品

### 物品 (Item.ts)

可收集物品：
- star_shard：星辰碎片（收集目标）
- health_orb：生命恢复

## 平台适配

### 适配器模式

```typescript
interface PlatformAdapter {
  type: PlatformType;
  getCanvas(): HTMLCanvasElement;
  requestAnimationFrame(callback: FrameRequestCallback): number;
  getScreenSize(): { width: number; height: number };
  storage?: StorageAdapter;
  share?(data: ShareData): Promise<void>;
}
```

### Web 平台
- 使用 DOM Canvas
- localStorage 存储
- Web Share API

### 微信小游戏
- wx.createCanvas
- wx.getStorageSync
- wx.shareAppMessage

### 抖音小游戏
- tt.createCanvas
- tt.getStorageSync
- tt.shareAppMessage

## 开发命令

```bash
# 开发服务器
npm run dev

# 类型检查
npm run typecheck

# 生产构建
npm run build

# 预览构建结果
npm run preview
```

## 添加新关卡

1. 在 `src/maps/` 创建新关卡文件：

```typescript
export const level2: LevelData = {
  name: '熔岩星域 2-1',
  width: 3000,
  height: 600,
  playerStart: { x: 100, y: 400 },
  platforms: [
    // 平台配置...
  ],
  enemies: [
    // 敌人配置...
  ],
};
```

2. 在 `Game.ts` 中导入并使用新关卡

## 添加新敌人类型

1. 扩展 `EnemyConfig` 接口
2. 在 `Enemy.ts` 中添加新的 AI 行为
3. 自定义渲染样式

## 性能优化建议

1. **对象池**：复用 projectile 和 item 对象
2. **脏矩形渲染**：只重绘变化区域
3. **离屏 Canvas**：预渲染静态元素
4. **空间分区**：四叉树优化碰撞检测

## 调试技巧

在控制台访问游戏实例：

```javascript
// 暂停游戏
window.game.pause();

// 恢复游戏
window.game.resume();
```

## 部署

### GitHub Pages

项目配置了 GitHub Actions 自动部署：
- 推送到 `main` 分支触发构建
- 自动部署到 GitHub Pages

### 手动部署

```bash
npm run build
# 将 dist/ 目录部署到任意静态托管服务
```
