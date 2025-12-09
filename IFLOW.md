# My Vue App 项目文档

## 项目概述

这是一个基于 Vue 3 + Vite + Element Plus 的现代化前端项目，采用了组件化开发和状态管理的架构设计。项目具有完整的路由系统、API 接口管理和数据可视化功能。项目支持用户认证、权限管理和动态路由配置。

## 技术栈

### 核心框架
- **Vue 3.5.22** - 渐进式 JavaScript 框架
- **Vite 5.0.0** - 新一代前端构建工具
- **Vue Router 4.5.1** - Vue.js 官方路由管理器
- **TypeScript** - 类型安全的JavaScript超集

### UI 框架
- **Element Plus 2.11.4** - 基于 Vue 3 的组件库
- **Element Plus Icons 2.3.2** - Element Plus 图标库

### 状态管理
- **Pinia 3.0.3** - Vue 的状态管理库

### 样式处理
- **Less 4.4.2** - CSS 预处理器

### 数据处理
- **Axios 1.12.2** - HTTP 请求库
- **MockJS 1.1.0** - 模拟数据生成
- **ECharts 6.0.0** - 数据可视化图表库

## 项目结构

```
my-vue-app/
├── public/                 # 静态资源
│   └── vite.svg
├── src/
│   ├── api/               # API 接口管理
│   │   ├── api.js         # API 统一管理
│   │   ├── mock.js        # Mock 数据配置
│   │   ├── request.js     # 请求封装
│   │   └── mockData/      # Mock 数据
│   │       ├── home.js    # 首页数据模拟
│   │       ├── permission.js # 权限数据模拟
│   │       └── user.js    # 用户数据模拟
│   ├── assets/            # 静态资源
│   │   ├── images/        # 图片资源
│   │   │   ├── 404.png
│   │   │   ├── background.png
│   │   │   ├── user-default.png
│   │   │   └── user.png
│   │   ├── less/          # 样式文件
│   │   │   ├── index.less
│   │   │   └── reset.less
│   │   └── vue.svg
│   ├── components/        # 公共组件
│   │   ├── CommonAside.vue    # 左侧导航栏
│   │   ├── CommonHeader.vue   # 顶部导航栏
│   │   ├── CommonTable.vue    # 通用表格组件
│   │   └── CommonTab.vue      # 标签页组件
│   ├── config/            # 配置文件
│   │   └── index.js
│   ├── router/            # 路由配置
│   │   └── index.js
│   ├── stores/            # 状态管理
│   │   └── index.js
│   ├── views/             # 页面组件
│   │   ├── 404.vue        # 404页面
│   │   ├── Home.vue       # 首页
│   │   ├── Login.vue      # 登录页
│   │   ├── Main.vue       # 主布局
│   │   ├── Mall.vue       # 商品管理页
│   │   └── User.vue       # 用户管理页
│   ├── App.vue            # 根组件
│   └── main.ts            # 入口文件
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 开发命令

### 安装依赖
```bash
npm install
```

### 开发环境
```bash
npm run dev
```
- 服务器地址: http://localhost:5173
- 主机: 0.0.0.0 (支持局域网访问)

### 生产构建
```bash
npm run build
```

### 预览构建结果
```bash
npm run preview
```

## 核心功能

### 路由系统
- 使用 Vue Router 4 进行路由管理
- 采用 Hash 路由模式 (`createWebHashHistory`)
- 支持路由懒加载和嵌套路由
- 动态路由添加和权限控制
- 路由守卫实现登录验证和页面访问控制

### 状态管理
- 使用 Pinia 进行全局状态管理
- Setup Store 模式，支持组合式 API
- 管理侧边栏折叠状态、标签页、菜单列表等全局状态
- 支持数据持久化到 localStorage
- 基于 token 的用户认证状态管理

### 用户认证与权限
- 基于 token 的用户认证系统
- 支持多角色权限管理 (admin/xiaoxiao)
- 动态菜单生成和权限控制
- 登录状态持久化

### API 接口
- 统一的 API 接口管理 (`src/api/api.js`)
- 基于 Axios 的请求封装，包含请求/响应拦截器
- 集成 MockJS 用于开发环境数据模拟
- 支持表格数据、统计数据、图表数据和用户数据的获取
- 错误处理和网络请求状态管理

### 组件架构
- **CommonAside**: 左侧导航栏组件，支持折叠展开
- **CommonHeader**: 顶部导航栏组件，包含用户信息和操作
- **CommonTab**: 标签页组件，支持多标签页管理
- **CommonTable**: 通用表格组件，支持分页、增删改查
- **Main**: 主布局容器，整合各子组件
- **Login**: 登录页面，处理用户认证
- **Home**: 首页内容组件，展示数据统计和图表
- **User**: 用户管理页面，支持用户信息的增删改查
- **Mall**: 商品管理页面
- **404**: 错误页面

### 样式系统
- 使用 Less 预处理器
- 支持 CSS 模块化
- Element Plus 主题定制
- 响应式布局设计

## 配置说明

### Vite 配置
- 路径别名: `@` 指向 `src` 目录
- 开发服务器配置: 端口 5173，支持局域网访问
- Vue 插件集成

### Element Plus 配置
- 全局注册所有图标组件
- 自动导入样式文件
- 支持主题定制和国际化配置

### Mock 配置
- 开发环境默认开启 Mock 数据
- 支持与真实 API 的无缝切换
- 涵盖首页、用户、权限等各类数据模拟

## 开发规范

### 代码组织
- 组件采用 `<script setup>` 语法和 TypeScript
- 使用组合式 API (Composition API)
- 统一的文件命名规范 (PascalCase for components)
- 模块化的 API 和状态管理

### 状态管理
- 使用 Pinia Setup Store 模式
- 状态、计算属性、动作分离
- 支持 TypeScript 类型推断
- 数据持久化和状态同步

### API 设计
- 统一的错误处理机制
- 请求/响应拦截器实现
- Mock 数据与真实 API 无缝切换
- RESTful API 设计规范

## 部署说明

### 构建优化
- Vite 自动代码分割和懒加载
- 资源压缩和优化
- 生产环境性能优化
- 静态资源缓存策略

### 环境变量
项目支持通过环境变量进行配置，可在 `.env` 文件中设置相关参数。

## 常见问题

### 开发环境启动问题
如果遇到启动问题，请检查：
1. Node.js 版本是否兼容
2. 依赖是否正确安装
3. 端口 5173 是否被占用
4. TypeScript 配置是否正确

### 样式问题
确保 Less 预处理器正确安装，样式文件路径正确。

### 路由问题
检查路由配置文件，确保组件路径正确且组件存在，注意动态路由的添加时机。

### Mock 数据问题
确认 Mock 配置已开启，检查 mockData 目录下的数据文件是否正确配置。

### 权限问题
检查 token 是否正确设置，确保路由守卫配置正确，用户角色权限匹配。