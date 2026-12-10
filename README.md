# 林俊轩 · 个人主页

单页个人网站，纯静态（无构建、无依赖），直接部署到 GitHub Pages。

- 线上地址：https://ljxyyds369.github.io/
- 本地目录：`C:\Users\Lenovo\Desktop\ljxYYDS369.github.io`
- 文件：`index.html`（内容）、`styles.css`（样式）、`images/`（照片）

## 版块

1. **学历**：5 段求学经历（桥头幼儿园 → 载德小学 → 君里学校 → 中山纪念中学 → 深圳技术大学），
   大学篇可展开为 **学生会篇 / 实验室篇**，全部是带日期的时间线
2. **运动**：乒乓球、匹克球、羽毛球、篮球、桌球、滑雪、骑车、放风筝
3. **游戏**：王者荣耀最高 73 星（图）、不知火舞中山市 100 强（图）、常玩英雄
4. **旅游**：版块已就位，内容待补充（城市 + 日期 + 照片）
5. **社会经历**：驾照（2025-09-11）、潮州三下乡 AI 科普（机器狗授课/演示、无人机群飞）
6. **项目 & App**：基于 SLE 的键鼠共享器、基于 BS20 的 U 盘实现、基于 STM32L475VET6 的 2048；
   DeepSeek 余额显示、vibe 神器、照片直传
7. **更新记录**：每次改动加一条并写清日期（到天），顶部/页脚的「最后更新」自动取最新一条

## 换成自己的照片

页面里所有图片位都有虚线占位框，框里写着对应文件名。把图片按下面的名字放进 `images/`
（建议 jpg，宽 1200px 左右；手机截图保持原尺寸也行），刷新页面就自动显示，不用改代码：

| 文件 | 内容 |
| --- | --- |
| `images/wangzhe-73xing.jpg` | 王者荣耀最高 73 星截图 |
| `images/buyaohuowu-top100.jpg` | 不知火舞中山市 100 强截图 |
| `images/3d-model.jpg` | 3D 建模作品图 |
| `images/pcb-board.jpg` | 自己画的拓展板实物照 |
| `images/harmony-cert.jpg` | 鸿蒙应用开发基础证书 |
| `images/sanxiaxiang.jpg` | 潮州三下乡活动照片 |
| `images/sle-mouse-share.jpg` | SLE 键鼠共享器实物照 |
| `images/bs20-usb-drive.jpg` | 基于 BS20 的 U 盘实现照片 |
| `images/stm32-2048.jpg` | STM32 上运行的 2048 照片 |
| `images/app-deepseek-balance.jpg` | DeepSeek 余额显示 App 截图 |
| `images/app-vibe.jpg` | vibe 神器 App 截图 |
| `images/app-photo-direct.jpg` | 照片直传 App 截图 |
| `images/travel-城市名.jpg` | 旅游照片（补内容时用） |

图片不存在时显示的是占位框，不会出现破图，所以可以分批慢慢补。

## 每次更新的固定动作

1. 改 `index.html` / `styles.css`。
2. 在 `index.html` 里 `<ol class="log">` 的**最上面**插一条（日期写到天）：

```html
<li class="log-item" data-date="2026-12-20">
  <div class="log-date">2026-12-20</div>
  <div class="log-body">
    <h3>这次改了什么</h3>
    <ul>
      <li>具体内容</li>
    </ul>
  </div>
</li>
```

3. 提交并推送（页面顶部与页脚的「最后更新」会自动跟着变成这条的日期）：

```bash
git -C "C:/Users/Lenovo/Desktop/ljxYYDS369.github.io" add -A
git -C "C:/Users/Lenovo/Desktop/ljxYYDS369.github.io" commit -m "更新：2026-12-20 改了什么"
git -C "C:/Users/Lenovo/Desktop/ljxYYDS369.github.io" push
```

## 部署

仓库名必须是 `<用户名>.github.io`（本仓库为 `ljxYYDS369.github.io`），推送到 `main` 分支后，
在仓库 Settings → Pages 里确认 Source 为 `Deploy from a branch` / `main` / `/ (root)`。
静态站点无需 Actions，推送后一两分钟内可访问。
