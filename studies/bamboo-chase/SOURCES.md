# 原作、分镜与写法

**[《侠客行》 · Xshan-AIGC](https://www.bilibili.com/video/BV1TZSYzjENX/)**　·　[B 站作者主页](https://space.bilibili.com/651746459)

视频切片、关键帧、封面中的电影画面均来自这部作品，归原作者及相应权利人。本站仅为逐镜学习整理，切片作静音和尺寸压缩，保留片内文字。仓库中的许可不涵盖原片及其画面。

我按成片画面推断了动作、运镜和时间安排，再把它们改写成可灵复刻提示词。作者没有向我提供原始提示词或工程文件。这里的型号、生成时长、同期声和剪辑方式都是我的试拍方案，无法从画面确认原作者用的模型。四种写法还没有生成结果。

## 四种写法

- A 按照镜头出现顺序连续写。
- B 在 A 每段前放一组起止秒数。
- C 参考 Xuan《影像生成导演（第二版）》的五栏分镜结构，补入构图、运镜、调度与轴线。
- D 把 B 的内容整理成 JSON 文本。

## 参考资料

- [可灵官方 · 多镜头写法](https://kling.ai/feature/kling-4-5-preview)　按镜头顺序描述动作与相机运动，指明切换。官网示例支持文生视频、首帧、首尾帧。这页没有指定 JSON 或五栏模板。
- [可灵官方 · 4.5 Preview 发版说明](https://kling.ai/release-note/release-notes/Kling_4_5_Preview?type=dialog)　单次 3–45 秒，以 1 秒为步长。这里取 16–26 秒的整秒档。具体入口以实际可选项为准。
- [可灵库 · 港口上方的切磋](https://x.com/jiguangshe/status/2133806557305676195)　@jiguangshe 把脚跟接近对手时的间隙和机位写在同一拍。P09 也留出了靴底压近的半秒。
- [可灵库 · 竹桥上的女剑客](https://x.com/liyue_ai/status/2135152082927903199)　@liyue_ai 借落叶写拔刀前后的速度反差。对应 P04 的飞叶和 P05 的蓄力。
- [可灵库 · 三名女剑客的片头](https://x.com/GlitterPixely/status/2132486059233517797)　@GlitterPixely 用 JSON 分配多角色出场。D 版简化为场景和时间序列，作为文本提交。
- [公开模板 · LearnPrompt](https://github.com/LearnPrompt/awesome-seedance/blob/main/docs/templates/zh/combat-choreography.md)　借了打斗段落里落点、兵器和轴线的写法。原库面向 Seedance。
- [开源 Skill · Fight Scene Director](https://github.com/ZzzAloong/fight-scene-director)　借用移动轨迹、碰撞和受力反应的检查顺序。库的说明涵盖多种生成模型。
- [社区研究 · Kling 4.5 Anime Prompts](https://github.com/apimodels/kling-4-5-anime-prompts)　可按动画技法查案例。社区收录和统计不代表官方效果保证。

[看分镜和位移如何统计](data/) · [在线拉片](https://barryallen903.github.io/awesome-kling-4-5-preview-video-prompts/studies/bamboo-chase/) · [反馈署名、勘误或移除请求](https://github.com/barryallen903/awesome-kling-4-5-preview-video-prompts/issues/new)
