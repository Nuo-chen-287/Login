# Login

一个带有生动交互动画的现代化登录页面。

## 项目来源

本项目的前端 UI 代码提取自 [CareerCompass](https://github.com/arsh342/careercompass) 项目的登录页面模块。

- **原始项目**：[arsh342/careercompass](https://github.com/arsh342/careercompass)
- **原始项目协议**：[GNU General Public License v3.0](https://github.com/arsh342/careercompass/blob/main/LICENSE)

本项目遵循相同的 GPL-3.0 协议，保留原始项目的版权声明。详情请参阅 [LICENSE](./LICENSE) 文件（如有）或上述原始项目链接。

## 功能特性

- **动画角色交互** — 四个可爱的几何角色会根据用户操作做出不同反应：输入邮箱时互相对视、输入密码并显示明文时会偷看密码、平时会跟随鼠标移动
- **密码可见性切换** — 点击眼睛图标切换密码的显示/隐藏
- **暗色模式支持** — 通过 CSS 变量实现完整的亮色/暗色主题切换
- **响应式布局** — 大屏下左右分栏，左侧展示动画角色，右侧为登录表单
- **流畅的微交互** — 按钮 hover 动画、输入框 focus 状态等细节打磨

## 技术栈

| 技术 | 说明 |
|------|------|
| React 18 | UI 框架 |
| TypeScript | 类型安全 |
| Vite | 构建工具 |
| Tailwind CSS | 样式方案 |
| Lucide React | 图标库 |
| clsx + tailwind-merge | 样式工具函数 |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 项目结构

```
src/
├── components/
│   ├── login-page.tsx          # 登录页面主组件
│   └── ui/
│       ├── animated-characters.tsx  # 动画角色组件（含 EyeBall、Pupil）
│       ├── input.tsx               # 输入框组件
│       └── interactive-hover-button.tsx  # 交互式按钮组件
├── lib/
│   └── utils.ts                # cn() 样式合并工具
├── App.tsx                     # 根组件
├── main.tsx                    # 入口文件
└── index.css                   # 全局样式 + CSS 变量
```

## 协议

本项目 UI 代码提取自 [CareerCompass](https://github.com/arsh342/careercompass)（GPL-3.0），继续以 [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html) 协议分发。
