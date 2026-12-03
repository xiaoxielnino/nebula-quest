# 星云历险记 (Nebula Quest)

一款使用 Vite + TypeScript + Canvas 2D 开发的横版动作游戏。在神秘的星云宇宙中，扮演勇敢的探险家，收集星辰碎片，击败敌人，探索未知的星域！

🎮 **[在线试玩](https://xiaoxielnino.github.io/nebula-quest/)**

![游戏截图](https://img.shields.io/badge/状态-开发中-blue)

## 特性

- 🎨 **Canvas 2D 渲染**：流畅的 60fps 游戏体验
- 🎮 **多平台支持**：Web 浏览器 / 微信小游戏 / 抖音小游戏
- 📱 **触屏适配**：虚拟摇杆 + 技能按钮
- ⚡ **技能系统**：能量弹远程攻击
- 🏃 **流畅操控**：移动、跳跃、攻击组合

## 本地运行

### 环境要求

- Node.js >= 18
- npm >= 9

### 安装步骤

```bash
# 克隆仓库
git clone https://github.com/xiaoxielnino/nebula-quest.git
cd nebula-quest

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

开发服务器默认运行在 http://localhost:43210

### 构建生产版本

```bash
npm run build
```

构建产物位于 `dist/` 目录。

## 操作说明

### 键盘控制

| 按键 | 动作 |
|------|------|
| A / ← | 向左移动 |
| D / → | 向右移动 |
| W / Space | 跳跃 |
| J / Z | 普通攻击 |
| K / X | 技能（能量弹） |

### 触屏控制

- **左侧虚拟摇杆**：控制移动方向
- **右下角按钮**：
  - J 按钮 - 普通攻击
  - K 按钮 - 技能
- **右上角按钮**：
  - W 按钮 - 跳跃

## 游戏目标

1. 收集关卡中的 ⭐ 星辰碎片
2. 击败路上的敌人
3. 避免被敌人击中，保持生命值
4. 探索到达关卡终点

## 项目结构

```
nebula-quest/
├── src/
│   ├── core/           # 核心系统
│   │   ├── Game.ts     # 游戏主循环
│   │   ├── Renderer.ts # 渲染器
│   │   ├── Input.ts    # 输入处理
│   │   └── Physics.ts  # 物理系统
│   ├── entities/       # 游戏实体
│   │   ├── Entity.ts   # 实体基类
│   │   ├── Player.ts   # 玩家角色
│   │   ├── Enemy.ts    # 敌人
│   │   └── Item.ts     # 物品
│   ├── scenes/         # 场景
│   │   └── GameScene.ts
│   ├── ui/             # 用户界面
│   │   ├── HUD.ts      # 状态显示
│   │   └── TouchControls.ts
│   ├── maps/           # 关卡数据
│   │   └── level1.ts
│   ├── platform/       # 平台适配
│   │   ├── adapter.ts
│   │   ├── web.ts
│   │   ├── wechat.ts
│   │   └── douyin.ts
│   ├── utils/          # 工具函数
│   │   └── types.ts
│   └── main.ts         # 入口文件
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## 技术栈

- **构建工具**: Vite 5
- **语言**: TypeScript 5
- **渲染**: Canvas 2D API
- **测试**: Playwright (E2E)

## 部署

### 启用 GitHub Pages

1. 进入仓库 Settings → Pages
2. Source 选择 "GitHub Actions"
3. 保存后，重新运行 workflow 或推送新提交

或者使用 `gh-pages` 分支部署：
1. 进入仓库 Settings → Pages  
2. Source 选择 "Deploy from a branch"
3. Branch 选择 "gh-pages" / "(root)"
4. 保存

部署成功后，游戏将在 https://xiaoxielnino.github.io/nebula-quest/ 可访问。

## 开发

详细的开发指南请参阅 [DEVELOPMENT.md](./DEVELOPMENT.md)

## 许可证

MIT License
