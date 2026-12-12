# profile 网站维护规则

个人主页（GitHub Pages 站点）的内容维护约定：

1. **更新记录必须同步**：任何对页面内容的改动（新增/修改/删除文字、图片、卡片），都要同时更新两处：
   - `CHANGELOG.txt`（仓库里的纯文本日志，最新在上，日期到天）
   - `changelog.html` 顶部的 `log-item`（网页版，日期写到天，多条改动可合并为同一天的一条，每条改动一个 `<li>`；首页「网站最后更新时间」读的就是这里）
   新条目都放在最上面，且两处内容保持一致。
2. **证书/照片图片**：放进 `images/`，使用描述性英文文件名；竖版证书用
   `aspect-ratio: 300 / 427`，横版用 `4 / 3`；荣誉页新卡片记得加 `card--cert` 类（图片贴底对齐）。
3. **提交与推送**：改动完成即用 pwsh 分步执行 `git add`（单独一条）、`git commit`（单独一条）、
   `git push origin main`。提交信息用中文，避免中文弯引号（会导致 shell 参数拆分报错）。
4. **Git 身份**：本仓库已配置 `user.name=ljxyyds369`、`user.email=ljxyyds369@users.noreply.github.com`，
   不要改全局配置。
