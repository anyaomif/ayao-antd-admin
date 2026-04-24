<div align="center">
  <h1>AyaoAdmin</h1>
  <p>基于 Vue3 + Vite + Ant Design Vue 的中后台管理系统模板</p>
</div>

## 简介

AyaoAdmin 是一个免费开源的中后台管理系统模板，使用最新的前端技术栈开发，开箱即用。

## 技术栈

- **Vue 3.5** - 渐进式 JavaScript 框架
- **Vite 6** - 下一代前端构建工具
- **TypeScript 5** - JavaScript 的超集
- **Ant Design Vue 4** - 企业级 UI 组件库
- **Pinia** - Vue 状态管理
- **Vue Router 4** - 官方路由管理器
- **UnoCSS** - 即时按需原子化 CSS 引擎

## 特性

- 🚀 最新技术栈，开发体验极佳
- 📦 开箱即用的中后台解决方案
- 🎨 可配置的主题系统
- 🔐 完善的权限管理系统
- 📱 响应式设计，支持移动端
- 🌍 Mock 数据支持

## 快速开始

### 环境要求

- Node.js >= 18.12.0
- pnpm >= 9.0.2

### 安装

```bash
# 克隆项目
git clone https://github.com/smallanyao/ayao-antd-admin.git

# 进入项目目录
cd ayao-antd-admin

# 安装依赖
pnpm install
```

### 开发

```bash
# 启动开发服务器
pnpm run dev
```

访问 http://localhost:9260

**测试账号：** admin / ayao.admin

### 构建

```bash
# 构建生产环境
pnpm run build

# 预览构建产物
pnpm run preview
```

## 项目结构

```
ayao-antd-admin/
├── config/              # 全局配置
├── mock/                # Mock 数据
├── public/              # 静态资源
├── src/
│   ├── assets/         # 资源文件
│   ├── components/     # 全局组件
│   ├── hooks/          # 组合式函数
│   ├── layout/         # 布局组件
│   ├── router/         # 路由配置
│   ├── services/       # API 服务
│   ├── store/          # 状态管理
│   ├── utils/          # 工具函数
│   └── views/          # 页面视图
└── types/              # 类型定义
```

## Git 提交规范

- `feat` - 新功能
- `fix` - 修复问题
- `docs` - 文档修改
- `style` - 代码格式
- `refactor` - 重构
- `perf` - 性能优化
- `test` - 测试相关
- `chore` - 构建/工具链

## 浏览器支持

现代浏览器（Chrome、Firefox、Safari、Edge）

不支持 IE

## 维护者

[@smallanyao](https://github.com/smallanyao)

## License

[MIT](./LICENSE)

---

如有问题或建议，欢迎提 Issue！
