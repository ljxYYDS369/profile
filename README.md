# 林俊轩 · 个人主页

侧边栏多页面静态站，纯 HTML/CSS（无构建、无依赖），直接放 GitHub Pages。

- 线上地址：https://ljxYYDS369.github.io/profile/
- 仓库：`ljxYYDS369/profile`（项目站点，main 分支根目录）
- 本地目录：`C:\Users\Lenovo\Desktop\ljxYYDS369.github.io`
- 打开方式：双击 `index.html` 即可本地预览（图片缺失只显示占位框，不会破图）

## 页面结构

左侧栏是一级菜单，每个栏目独占一个页面。大学篇不在侧栏里，入口在「学历」页的
**深圳技术大学（点击了解更多）** 那张卡片上，进去后再选学生会或实验室。

| 文件 | 页面 | 怎么进 |
| --- | --- | --- |
| `index.html` | 首页（栏目入口卡片） | 侧栏「首页」 |
| `education.html` | 学历（5 段求学经历） | 侧栏「学历」 |
| `university.html` | 大学篇（学生会 / 实验室入口） | 学历页 → 深圳技术大学（点击了解更多） |
| `edu-union.html` | 学生会（大一干事 / 大二副部长 / 带新生） | 大学篇页 → 学生会，或面包屑「大学篇」回退 |
| `edu-lab.html` | 实验室（技能、证书、星闪杯、实习、项目与 App） | 大学篇页 → 实验室，或面包屑「大学篇」回退 |
| `edu-volunteer.html` | 志愿服务（潮州三下乡 / 回高中寒宣） | 大学篇页 → 志愿服务 |
| `edu-honors.html` | 荣誉（篮球赛冠军 / 鸿蒙认证 / 星闪鸿蒙杯完赛） | 大学篇页 → 荣誉 |
| `sports.html` | 运动（8 项） | 侧栏「运动」 |
| `games.html` | 游戏（王者 73 星、不知火舞市榜百强、常用英雄） | 侧栏「游戏」 |
| `travel.html` | 旅游（待补充，空状态） | 侧栏「旅游」 |
| `society.html` | 社会经历（驾照、潮州三下乡） | 侧栏「社会经历」 |
| `changelog.html` | 更新记录（按天） | 侧栏「更新记录」 |

样式全部在 `styles.css`：侧栏、时间线、卡片、图片占位、空状态都是现成类名。

## 加内容的三条规则

1. **每个栏目一页**：新栏目就新建一个 `xxx.html`，复制任意页面的侧边栏块（`<aside class="sidebar">`）粘贴进去。
2. **侧边栏要同步**：侧边栏是各页复制的静态 HTML，加/删菜单项时 10 个页面都要改
   （改完可以对比一下，除 `aria-current` 外应当完全一致）。
3. **日期到天**：`网站最后更新时间` 在首页内容末尾（右对齐小字）。线上打开时它会自动读取
   `changelog.html` 里最新一条的 `data-date`；本地双击预览（file://）读不到，会显示 HTML 里写死的静态值，
   所以两处都要改成当天：改首页那行日期 + 在 `<ol class="log">` 最上面插一条。

## 换成自己的照片

页面里所有图片位都有虚线占位框，框里写着对应文件名。把图片按下面的名字放进 `images/`
（建议 jpg，宽 1200px 左右；手机截图保持原尺寸也行），刷新就自动显示，不用改代码：

| 文件 | 内容 | 出现在 |
| --- | --- | --- |
| `images/wangzhe-73xing.jpg` | 王者荣耀最高 73 星截图 | games.html |
| `images/buyaohuowu-top100.png` | 不知火舞中山市 100 强截图 | games.html |
| `images/3d-model.jpg` | 3D 建模作品图 | edu-lab.html |
| `images/pcb-board.jpg` | 自己画的拓展板 PCB 打样成品 | edu-lab.html |
| `images/pcb-board-2.jpg` | 拓展板成品展示 | edu-lab.html |
| `images/3d-print.jpg` | 3D 建模作品的打印成品照片 | edu-lab.html |
| `images/sle-mouse-share.jpg` | SLE 键鼠共享器实物照 | edu-lab.html |
| `images/bs20-usb-drive.jpg` | 基于 BS20 的 U 盘实现照片 | edu-lab.html |
| `images/stm32-2048.jpg` | STM32 上运行的 2048 照片 | edu-lab.html |
| `images/app-deepseek-balance.jpg` | DeepSeek 余额显示 App 截图 | edu-lab.html |
| `images/app-vibe.jpg` | vibe 神器 App 截图 | edu-lab.html |
| `images/app-photo-direct.jpg` | 照片直传 App 截图 | edu-lab.html |
| `images/ai-cup-cert.jpg` | AI 杯篮球赛冠军荣誉证书 | university.html |
| `images/cert-harmonyos.jpg` | HarmonyOS 应用开发者基础认证证书 | university.html |
| `images/cert-starflash.jpg` | 星闪鸿蒙杯完赛证书 | university.html |

## 部署

仓库名必须是 `<用户名>.github.io`（本仓库为 `ljxYYDS369.github.io`），推到 `main` 分支后，
仓库 Settings → Pages 里 Source 选 `Deploy from a branch` / `main` / `/ (root)`，静态站不需要 Actions。

```bash
git -C "C:/Users/Lenovo/Desktop/ljxYYDS369.github.io" add -A
git -C "C:/Users/Lenovo/Desktop/ljxYYDS369.github.io" commit -m "更新：2026-12-10 改了什么"
git -C "C:/Users/Lenovo/Desktop/ljxYYDS369.github.io" push
```
