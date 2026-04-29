# 夏日序曲：积雨云与像素庆典

这是一个为“魏键”制作的像素风生日祝福网页，支持桌面端和移动端展示。

## 功能

- 三幕式互动流程（序幕 / 仪式 / 寄语）
- 蛋糕状态切换（完整 / 吹灭蜡烛 / 切块）
- 像素云背景滚动与鼠标像素涟漪
- 像素按钮下沉点击反馈
- 像素信件弹窗与结束文案
- 按钮触发 Web Audio `bip` 音效

## 项目结构

- `index.html` 页面入口
- `styles.css` 全局样式与像素动画
- `app.js` React 交互逻辑
- `tailwind.config.js` Tailwind 主题扩展
- `完整蛋糕.png`、`吹灭蜡烛的蛋糕.png`、`切块蛋糕.png`、`像素信件.png` 图片资源

## 本地预览

直接双击打开 `index.html`，或使用任意静态服务器打开当前目录。

## 上传 GitHub

1. 在 GitHub 新建仓库（例如 `summer-overture-birthday`）。
2. 把本目录所有文件上传到仓库根目录。
3. 提交一次 commit。

## 发布 GitHub Pages（可选）

1. 进入仓库 `Settings` -> `Pages`
2. 在 `Build and deployment` 中选择：
   - `Source`: `Deploy from a branch`
   - `Branch`: `main` / `root`
3. 保存后等待 1-2 分钟，访问系统生成的 Pages 链接。
