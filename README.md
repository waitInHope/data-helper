# data-helper

数据助手 - 基于 Garfish 的微前端项目，支持自动更新每日关注数据，设置数据提醒

## 技术栈

- **Monorepo 管理**: pnpm workspace
- **微前端框架**: Garfish
- **前端框架**: React 18
- **构建工具**: Vite
- **图表库**: ECharts
- **日期处理**: Day.js

## 项目结构

```
data-helper/
├── packages/
│   ├── platform/              # 主应用（宿主）
│   │   ├── src/
│   │   ├── package.json
│   │   └── vite.config.js
│   └── gold-price-data/       # 子应用 - 黄金价格数据
│       ├── src/
│       │   ├── pages/         # 页面组件
│       │   ├── services/      # API 服务
│       │   └── App.jsx
│       ├── package.json
│       └── vite.config.js
├── package.json
└── pnpm-workspace.yaml
```

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
# 同时启动主应用和子应用
pnpm dev

# 或者分别启动
pnpm dev:gold-price-data    # 启动子应用（端口 3001）
pnpm dev:platform           # 启动主应用（端口 3000）
```

### 访问应用

- **主应用**: http://localhost:3000
- **子应用（黄金价格数据）**: http://localhost:3001

## 功能特性

### 主应用

- 微前端宿主平台
- 统一的导航和布局
- 支持子应用的加载和切换

### 黄金价格数据子应用

#### 实时价格页面

- 实时展示多种黄金价格（黄金T+D、上海金、伦敦金、纽约金）
- 支持手动刷新和自动更新（每30秒）
- 价格提醒设置功能

#### 历史查询页面

- 默认展示近30天的黄金价格走势
- 支持按照时间范围筛选
- 支持折线图和K线图两种图表类型
- 提供详细数据表格展示

## Garfish 配置

主应用通过 Garfish 加载子应用，配置在 `packages/platform/src/App.jsx` 中：

```javascript
GarfishInstance.run({
  basename: "/",
  domGetter: "#sub-app-container",
  apps: [
    {
      name: "gold-price-data",
      activeWhen: "/gold-price-data",
      entry: "http://localhost:3001",
    },
  ],
});
```

## 构建

```bash
# 构建主应用
pnpm build:platform

# 构建子应用
pnpm build:gold-price-data
```

## 许可证

MIT
