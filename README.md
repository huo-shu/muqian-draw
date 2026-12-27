# 幕前 · 现场抽签台

活动开始前，把 `index.html` 拷到主持电脑。断开网络，双击打开，就能用。适合年会、团建和分享会的免费互动。

**[直接下载离线版 HTML](https://github.com/huo-shu/muqian-draw/releases/download/v1.0.0/muqian-draw.html)**　·　[版本说明](https://github.com/huo-shu/muqian-draw/releases/tag/v1.0.0)　·　[下载项目 ZIP](https://github.com/huo-shu/muqian-draw/archive/refs/heads/main.zip)

改标题、切换三套预设配色和导出记录都免费。需要把活动主色和标志做进文件，可查看[单场主题定制](https://ifdian.net/item/3bc59370021411f2be7d525400c8052f)。请先在爱发电站内确认交期，无需提供参会名单。

## 开场前 3 分钟

1. 用近期版本的 Chrome 或 Edge 打开文件。先用 120 个演示编号试一轮，空格开始，空格停止。F 切换全屏，左右键换奖项。
2. 打开「设置」。把 Excel 中去掉表头的编号和姓名两列一起复制，也可以只贴座位号。每行视为一个候选人，同名请用不同编号。设置奖项，如下例。
3. 选「用此名单彩排」，确认投影尺寸和人数，再从设置里开正式场。进入正式场会清空上一场的抽取记录。需要留存时先备份。
4. 每抽完一批，可在「记录」中导出 CSV 或下载整场 JSON 备份。换电脑时在同版本的「设置」里导入备份，核对已抽批次和剩余人数。

```text
幸运奖 15
惊喜奖 3
星光奖 1
```

每批至多 12 人。例如 15 个名额分两批抽，先 12 人再 3 人。每个人在同一场里最多中一次。正式抽取在点击停止的瞬间进行，之前的滚动仅用于预览。停止后会亮出这批的结果。显示界面和备份均无防篡改能力，不作为公证或审计凭据。

## 现场数据

- 不用账号、字体包、插件或服务器。文件内不含埋点，名单不会通过工具上传。建议用编号，避免在大屏上暴露个人信息。
- 尝试在当前标签的会话存储里暂存进度。浏览器退出、隐私模式或打开其他路径可能使进度丢失。需要换机请用「备份整场」，CSV 只用于读结果。
- 在公用电脑结束活动前，先把结果存到自己的设备，再点「记录 → 清除本场数据」。下载的文件和系统剪贴板另行保管。
- CSV 用 UTF-8 BOM。较长编号与前导零请使用表格软件的文本导入模式。以常见公式符号开头的字段会添加单引号。

## 使用范围与反馈

本版本允许免费下载、保留本地副本并在自己的内部活动中使用和投屏。请勿冒名、转售或将它用于收费抽奖。
可以在 Issues 留下复现步骤和虚构样例，请勿提交真实名单。想支持后续制作，可访问[爱发电主页](https://ifdian.net/a/muqiantools)。是否支持不影响本版功能。

## 开发与自测

AI 辅助开发。核心逻辑和界面都在单个 HTML 文件中。正式抽取通过浏览器 `crypto.getRandomValues` 取得随机数，用拒绝采样选取下标并做局部 Fisher–Yates 洗牌。彩排和正式使用同一抽取方法，每次开新场都从空记录开始。

用近期 Node.js 运行 `node --test test.cjs`，无须安装依赖。测试覆盖表格粘贴、重名校验、跨奖项不重复、批次切分、整场恢复及 CSV 输出。测试使用生成的虚构编号。

**English** · A standalone, offline name picker for free events. Download the HTML release, open it in a desktop browser and press Space twice to draw. Labels are in Simplified Chinese. No registration or build step.

