# 报表发布口径核对清单

BI 团队在发布或改版报表前，需要逐项核对指标口径、过滤条件、时间范围、权限说明、历史版本说明和业务方确认情况。

## 项目结构

```
report-checklist/
├── src/
│   ├── components/          # 通用组件
│   │   ├── BlockReasonModal.vue
│   │   ├── CheckItemCard.vue
│   │   ├── CheckItemModal.vue
│   │   ├── ProgressBar.vue
│   │   ├── ReadinessCard.vue
│   │   └── StatusTag.vue
│   ├── data/               # 种子数据
│   │   └── seed.ts         # 包含 30+ 条初始化数据
│   ├── pages/              # 页面组件
│   │   ├── Dashboard.vue   # 首页/报表列表
│   │   └── ReportDetail.vue # 报表详情页
│   ├── router/             # 路由配置
│   │   └── index.ts
│   ├── stores/             # 状态管理 (Pinia)
│   │   ├── reportStore.ts  # 报表数据 store
│   │   └── types.ts        # Store 类型定义
│   ├── styles/             # 全局样式
│   │   └── globals.css
│   ├── types/              # TypeScript 类型定义
│   │   └── index.ts
│   ├── utils/              # 工具函数
│   │   ├── readiness.ts   # 发布准备度计算
│   │   └── export.ts       # 导出 Markdown
│   ├── App.vue             # 根组件
│   └── main.ts             # 入口文件
├── tests/                  # 测试代码
│   ├── fixtures/           # 测试数据
│   │   └── mockData.ts
│   └── unit/               # 单元测试
│       ├── readiness.test.ts
│       ├── export.test.ts
│       └── seedData.test.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
└── README.md
```

## 核心功能

### 报表候选清单
- 查看所有报表列表
- 按状态、类别筛选
- 报表状态：草稿、待核对、核对中、已发布、已下线

### 口径核对项
- 核对项类型：口径定义、数据来源、计算逻辑、阈值设置、权限配置、时间范围、过滤条件
- 区分核心指标和非核心指标
- 状态：未开始、待确认、已通过、有问题

### 过滤条件检查
- 记录过滤条件变更
- 变更需填写业务说明

### 历史版本提示
- 显示历史版本变更记录
- 标注需关注的重大变更

### 业务确认记录
- 确认类型：口径确认、权限确认、过滤条件确认、发布确认
- 状态：待确认、已确认、已拒绝、无需确认

### 发布阻断原因
- 阻断类型：核对未完成、确认缺失、数据异常、权限问题、口径争议
- 严重程度：阻断、严重、一般、提示

### 检查进度条
- 实时显示核对完成率

### 导出发布说明
- 生成 Markdown 格式的发布说明文档

## 领域规则

1. **核心指标未核对不能发布**：核心核对项必须全部通过才能发布
2. **过滤条件变更必须记录业务说明**：变更需填写变更原因
3. **业务确认缺失时生成阻断项**：待确认的业务确认会阻止发布
4. **历史版本差异超过阈值需要添加说明**：重大变更需标注需关注

## 发布准备度计算

根据以下因素计算发布准备度评分：
- 核对项完成率 (权重 40%)
- 确认完成率 (权重 30%)
- 阻断项数量 (每个扣 20 分)
- 严重项数量 (每个扣 10 分)

## 安装依赖

```bash
npm install
```

## 启动项目

```bash
npm run dev
```

项目将在 http://localhost:3000 启动。

## 重置数据

点击页面右上角的"重置数据"按钮可将数据恢复到初始状态。

或者在控制台执行：

```javascript
localStorage.removeItem('report_checklist_data');
location.reload();
```

## 运行测试

```bash
npm run test
```

## 核心页面入口

- 首页：`/` - 报表列表和统计概览
- 详情页：`/report/:id` - 单个报表的核对详情

## 示例数据说明

项目初始化包含以下示例数据：
- **20** 条报表记录
- **32** 条指标绑定记录
- **30** 条核对项记录
- **30** 条过滤条件记录
- **12** 条历史版本记录
- **17** 条业务确认记录
- **7** 条阻断原因记录
- **5** 条发布记录
