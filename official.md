# 可灵官方示例 · Kling AI

[回到画廊](README.md)　[官方指令](#words)　[输入与参考图](#assets)　[官方视频](#films)　[场面与表演](#notes)

[官方版本说明](https://kling.ai/release-note/release-notes/Kling_4_5_Preview?type=dialog) · [功能与输入](https://kling.ai/feature/kling-4-5-preview) · [官方频道](https://www.youtube.com/@Kling_ai) · [API 更新](https://kling.ai/document-api/updates/api.md)

<a id="words"></a>

## 可灵官方提示词

9 组官方示例，不附成片。前两组有中英文原词。最后三组来自可灵 4.5 Preview 插件，见[机甲落地](#official-6)、[雨后咖啡馆](#official-7)和[日出海岸](#official-8)。

<a id="official-0"></a>

### 古埃及金字塔 · 文生视频　[官方中英文原词](https://github.com/klingai-tech/skills/blob/fe15662b9d06d031f66bb421cacd4d3e9460df13/SKILL.md#L239-L240)

```text
使用可灵 4.5 Preview 生成一条写实电影风的古埃及金字塔知识科普视频，同步生成旁白、背景乐和音效。
```

```text
Use Kling 4.5 Preview to create a cinematic explainer on the ancient Egyptian pyramids with narration, music, and SFX.
```

<a id="official-1"></a>

### 穿搭展示 · 自带一张照片　[官方中英文原词](https://github.com/klingai-tech/skills/blob/fe15662b9d06d031f66bb421cacd4d3e9460df13/SKILL.md#L239-L240)

```text
使用可灵 4.5 Preview 把我的穿搭图片生成一条自然逼真的电商 UGC 视频，女主在时尚现代的家里展示服装。
```

```text
Use Kling 4.5 Preview to turn my uploaded outfit photo into a natural, realistic UGC video in a modern home.
```

<a id="official-2"></a>

### 冲浪跟拍 · 先试构图　[官方示例](https://github.com/klingai-tech/skills/blob/fe15662b9d06d031f66bb421cacd4d3e9460df13/api-examples.md#L160-L171)

```text
暮色海边跟拍冲浪者，海浪拍岸
```

<a id="official-3"></a>

### 首尾帧推进 · 自带两张图　[官方示例](https://github.com/klingai-tech/skills/blob/fe15662b9d06d031f66bb421cacd4d3e9460df13/api-examples.md#L164-L171)

```text
镜头平稳推进
```

<a id="official-4"></a>

### 两镜之间接动作　[可灵通用分镜模板](https://github.com/klingai-tech/workbuddy-plugin/blob/444d602aa839eb8bb455f38e7f09a5e2a0e53481/skills/kling-ai-generate-video/references/motion-and-shots.md#L96-L112)

```text
镜头 1 — <时长>：<取景>；<单一叙事任务>；<主体动作>；<镜头动作>。
连续性：<身份/产品/地点锚点>。

镜头 2 — <时长>：<取景>；<新的叙事任务>；<主体动作>；<镜头动作>。
连续性：保留<锚点>；通过<匹配/动作/画面方向>转场。
```

<a id="official-5"></a>

### 玻璃瓶广告　[通用写法示例](https://github.com/klingai-tech/workbuddy-plugin/blob/444d602aa839eb8bb455f38e7f09a5e2a0e53481/skills/kling-ai-generate-video/references/motion-and-shots.md#L114-L120)

```text
以参考图为开场，保持瓶型、标签和液体颜色。镜头缓慢侧移，侧后方柔光在玻璃边缘形成移动高光；瓶身保持稳定，背景轻微虚化。结尾停留在标签可辨的角度，不添加新文字。
```

最后两条来自可灵的通用运镜指南。复制上面内容时保留[官方开源文档许可](sources.md#kling-mit)。

<a id="official-6"></a>

### 机甲砸地，镜头冲近 · 30 秒 · 1080p　[官方指令](https://github.com/klingai-dev/chatgpt-plugin/blob/92b07ed736fce88a67a7f3977468f03a703f1b09/plugins/Kling%20AI/README.md#L58)

可灵插件的中文指令。30 秒和 1080p 是这条示例的设置。

```text
使用可灵 4.5 Preview 生成一段 30 秒、1080p 电影感视频：机甲战士从高空重砸地面，冲击波瞬间震开碎石与尘雾，镜头快速推近，充满力量感。
```

<a id="official-7"></a>

### 雨后滑向咖啡馆 · 30 秒 · 1080p　[官方指令全文](https://github.com/klingai-dev/chatgpt-plugin/blob/98b68559b6044d1b0d72bfb1a8ba5282210e803b/README.md#L66)

摘录官方英文指令中的画面描述。示例用 30 秒、1080p。

```text
a warmly lit café after the rain as the camera slowly glides along the wet pavement toward the door.
```

<a id="official-8"></a>

### 日出时海浪拍岸 · 未指定时长　[官方指令全文](https://github.com/klingai-dev/antigravity-plugin/blob/cce6d1928230f324ef8eab2bd03370cf36d4c6cc/README.md#L61)

摘录画面描述。原指令还要求助手先列出参数，确认后再生成。

```text
waves breaking against a rocky coast at sunrise
```

<a id="assets"></a>

## 带参数的四个官方例子

参考图按需点开。列出的参数来自官方请求示例。火车一条保留英文短句，其余三条是本库中文练习稿，完整英文可从标题旁直达。

<a id="crew"></a>

### 海边追车，拉开才发现是片场　[官网原文](https://kling.ai/document-api/api/video/4-5-preview/image-to-video.md#:~:text=%23%23%23%23%20Multi-Image%20Reference)

**15 秒 · 1080p · 16∶9 · 多图**　[1 主演](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_1_image_1_lead_actor.png) · [2 摩托摄影师](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_1_image_2_motorcycle_cameraman.png) · [3 导演](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_1_image_3_director.png) · [4 蓝色摩托](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_1_image_4_blue_sportbike.png) · [5 红色跑车](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_1_image_5_red_supercar_views.png) · [6 片场设备](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_1_image_6_film_set_equipment.png)

中文练习稿。使用[图生视频接口](https://kling.ai/document-api/api/video/4-5-preview/image-to-video.md)时，将六张图片分别设为 `refer_image`，ID 填 `image_1` 至 `image_6`。在词里用 `@` 逐一指明作用。多图模式至多 9 张，不能同时传首帧或尾帧。

```text
@image_1 是车内主演，@image_2 是骑摩托拍摄的摄影师，@image_3 是路边导演。摄影师骑 @image_4 蓝色摩托，主演开 @image_5 红色跑车，三个角度均为同一辆车。片场设备参考 @image_6。
0–3 秒，轮胎滚动、油门压下、演员的眼神，三个近景。
3–7 秒，从跑车内往外退，让蓝色摩托和车上的摄影师完整入画，露出这是片场。
7–9 秒，镜头甩到路边的导演，他示意继续。
9–12 秒，车身受到冲击。给出演员重心变化的过程。
12–15 秒，演员着地起跑。人物、服装和车身颜色不互换，跑车的三个视角都指同一辆车。
```

<a id="run"></a>

### 咖啡馆到人群的横移追拍　[官网原文](https://kling.ai/document-api/api/video/4-5-preview/image-to-video.md#:~:text=%23%23%23%23%20First%20Frame%20%2B%20Last%20Frame)

**20 秒 · 480p · 首尾帧**　[首帧](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_9_cafe_street_first_frame.png) · [尾帧](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release-note/ch12_9_street_crowd_last_frame.png)

中文练习稿。测试重点是遮挡后能否找回同一个人。

```text
保持街道侧拍，一个长镜头向左横移。先看街景，再追上提重包的跑者，手臂受重量牵引。
中段用经过的车辆短暂挡住她，镜头仍在原来的路线上。越过前景后重新对焦她的脸，再拉到全身，落在尾帧的人群里。保持运动方向，不换切，不使用慢动作。
```

<a id="train"></a>

### 车厢里的一次晃动　[官网原文](https://kling.ai/document-api/api/video/4-5-preview/image-to-video.md#:~:text=%23%23%23%23%20First%20Frame)

**10 秒 · 480p · 首帧**　[女孩与车窗](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_25.png)　英文原词

```text
A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train.
```

<a id="drop"></a>

### 叶尖水滴落入浅碟　[官网原文](https://kling.ai/document-api/api/video/4-5-preview/text-to-video/create-text-to-video.md#:~:text=Close-up%3A%20A%20single%20drop%20of%20water)

**5 秒 · 1080p · 16∶9 · 纯文字**　中文练习稿。

```text
微距固定机位。叶尖的水滴落进浅碟，接触水面后向外漾开一圈圈波纹。窗边的暖光跟着波纹移动，保持真实水面质感。
```

### 先验证，再做高清

- [网页功能](https://kling.ai/feature/kling-4-5-preview)与[开放平台接口](https://kling.ai/document-api/api/video/4-5-preview/image-to-video.md#:~:text=%23%23%23%23%20Multi-Image%20Reference)示例使用的输入方式有区别。首帧拼参考表和直接上传多张图是两种方法，先确认当前入口。
- [草稿转正片](https://kling.ai/document-api/api/video/4-5-preview/draft-to-video/create-draft-to-video.md)使用开放平台 API 时，480p 草稿生成成功后可在 **14 天内**用 `draft_id` 转 1080p，准确截止时间看 `expires_at`。文件保留 30 天，转换期限更短。草稿和每次转高清分别计费。转换时不能改词、素材、时长或画幅。
- [官方 CLI 版本说明](https://github.com/klingai-tech/skills/blob/fe15662b9d06d031f66bb421cacd4d3e9460df13/api-examples.md#L172-L183)要求有效会员。请从 `query_tasks` 选取 `canUpscaleFinal=true` 的最新 `workRef`。若要改动作或素材，先调整并重做样片。
- [官方工具指南](https://kling.ai/document-api/api/get-started/kling-skills.md)涵盖编排提示、合并参考图和清理片头。[用一张参考表拍动画](#sheet)可对照操作。

<a id="films"></a>

## 官方发布与创作者合辑

点封面看原片。同题跨平台入口合并展示。标为合辑的作品来自创作者，发布账号为 Kling AI。

<table>
<tr>
<td width="33%" valign="top"><a href="https://www.douyin.com/video/7719876815107509504"><img src="https://wx4.sinaimg.cn/orj480/008ED3lrly1ik2zanpt9gj31hc0u0b2a.jpg" alt="一张参考表拍完整动画" width="100%"></a><br><a href="https://www.douyin.com/video/7719876815107509504"><b>一张参考表拍完整动画</b></a><br><sub><a href="https://www.douyin.com/video/7719876815107509504">抖音</a> · <a href="https://www.youtube.com/watch?v=3sBLubJse0w">YouTube</a> · 教程</sub></td>
<td width="33%" valign="top"><a href="https://www.douyin.com/video/7719189379624815915"><img src="https://wx4.sinaimg.cn/orj480/008ED3lrly1ik0tsyujasj31hc0u07wi.jpg" alt="怪兽袭城 · 45 秒长镜头" width="100%"></a><br><a href="https://www.douyin.com/video/7719189379624815915"><b>怪兽袭城 · 45 秒长镜头</b></a><br><sub><a href="https://www.douyin.com/video/7719189379624815915">抖音</a> · <a href="https://www.youtube.com/watch?v=-FIY1MrDv-Y">YouTube</a> · 样片</sub></td>
<td width="33%" valign="top"><a href="https://www.douyin.com/video/7719777486648659241"><img src="https://wx3.sinaimg.cn/orj480/008ED3lrly1ik2kr8om5sj31hc0u0e81.jpg" alt="汽车镜头先试样片" width="100%"></a><br><a href="https://www.douyin.com/video/7719777486648659241"><b>汽车镜头先试样片</b></a><br><sub><a href="https://www.douyin.com/video/7719777486648659241">抖音</a> · <a href="https://www.youtube.com/watch?v=oCa2mR-ZrTM">YouTube</a> · 教程</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://m.weibo.cn/2/detail/5376705726253332"><img src="https://wx1.sinaimg.cn/orj480/008ED3lrly1ik1ruhoqfaj32yo1o0hdw.jpg" alt="母女的 45 秒对话" width="100%"></a><br><a href="https://m.weibo.cn/2/detail/5376705726253332"><b>母女的 45 秒对话</b></a><br><sub><a href="https://m.weibo.cn/2/detail/5376705726253332">微博</a> · <a href="https://www.youtube.com/watch?v=6G0bhpXgOaE">YouTube</a> · 样片</sub></td>
<td width="33%" valign="top"><a href="https://www.douyin.com/video/7719172055886761252"><img src="https://wx2.sinaimg.cn/orj480/008ED3lrly1ik0rwsckn2j31mo0x0hdu.jpg" alt="闪避、重击和连续编排" width="100%"></a><br><a href="https://www.douyin.com/video/7719172055886761252"><b>闪避、重击和连续编排</b></a><br><sub><a href="https://www.douyin.com/video/7719172055886761252">抖音</a> · <a href="https://www.youtube.com/watch?v=xYfSYzJkx2A">YouTube</a> · 样片</sub></td>
<td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=a2PbWgPj6dc"><img src="https://pbs.twimg.com/media/HaTmHqCaUAAAq76.jpg" alt="圣诞前的最后一次任务" width="100%"></a><br><a href="https://www.youtube.com/watch?v=a2PbWgPj6dc"><b>圣诞前的最后一次任务</b></a><br><sub><a href="https://www.youtube.com/watch?v=a2PbWgPj6dc">YouTube</a> · <a href="https://x.com/Kling_ai/status/2136114695824359438">X</a> · 样片</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=1WGWt4huIk8"><img src="https://pbs.twimg.com/media/HaIKupJbwAAsVFk.jpg" alt="笑意和眼泪的特写" width="100%"></a><br><a href="https://www.youtube.com/watch?v=1WGWt4huIk8"><b>笑意和眼泪的特写</b></a><br><sub><a href="https://www.youtube.com/watch?v=1WGWt4huIk8">YouTube</a> · <a href="https://x.com/Kling_ai/status/2135344617591816628">X</a> · 创作者合辑</sub></td>
<td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=GSFTVCCWuCE"><img src="https://pbs.twimg.com/media/HaIPd7Qa0AAfyfy.jpg" alt="格斗动作如何衔接" width="100%"></a><br><a href="https://www.youtube.com/watch?v=GSFTVCCWuCE"><b>格斗动作如何衔接</b></a><br><sub><a href="https://www.youtube.com/watch?v=GSFTVCCWuCE">YouTube</a> · <a href="https://x.com/Kling_ai/status/2135374805553541599">X</a> · 创作者合辑</sub></td>
<td width="33%" valign="top"><a href="https://www.douyin.com/video/7720608704596299048"><img src="https://www.okyn.com/zb_users/upload/2026/12/a93d5d11bd9b1d30c1dd80841cb25f21.jpg" alt="动画打戏 · 火力全开" width="100%"></a><br><a href="https://www.douyin.com/video/7720608704596299048"><b>动画打戏 · 火力全开</b></a><br><sub><a href="https://www.douyin.com/video/7720608704596299048">抖音</a> · <a href="https://www.youtube.com/watch?v=EmuJgn0pNuo">YouTube</a> · 创作者合辑</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=4kPoNJW-9NY"><img src="https://pbs.twimg.com/media/HZ0ZhgqbYAAI8Wc.jpg" alt="超现实梦境" width="100%"></a><br><a href="https://www.youtube.com/watch?v=4kPoNJW-9NY"><b>超现实梦境</b></a><br><sub><a href="https://www.youtube.com/watch?v=4kPoNJW-9NY">YouTube</a> · <a href="https://x.com/Kling_ai/status/2133890621157068831">X</a> · 创作者合辑</sub></td>
<td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=-Pt9vxzUm0g"><img src="https://pbs.twimg.com/media/HZzm8n6XAAAup6L.jpg" alt="奇幻空间选集" width="100%"></a><br><a href="https://www.youtube.com/watch?v=-Pt9vxzUm0g"><b>奇幻空间选集</b></a><br><sub><a href="https://www.youtube.com/watch?v=-Pt9vxzUm0g">YouTube</a> · <a href="https://x.com/Kling_ai/status/2133834023063740456">X</a> · 创作者合辑</sub></td>
<td width="33%" valign="top"><a href="https://www.douyin.com/video/7719825592752901403"><img src="https://wx2.sinaimg.cn/orj480/008ED3lrly1ik2tkgklwfj31hc0u0u0x.jpg" alt="黑白世界和绿色能量" width="100%"></a><br><a href="https://www.douyin.com/video/7719825592752901403"><b>黑白世界和绿色能量</b></a><br><sub><a href="https://www.douyin.com/video/7719825592752901403">抖音</a> · <a href="https://www.youtube.com/watch?v=PsKCdnXH3zY">YouTube</a> · 发布片</sub></td>
</tr>
</table>

<a id="sheet"></a>

**一张参考表拍完整动画**　[抖音](https://www.douyin.com/video/7719876815107509504) · [YouTube](https://www.youtube.com/watch?v=3sBLubJse0w) · [X](https://x.com/Kling_ai/status/2133200489345060985) · [微博](https://m.weibo.cn/2/detail/5376847710784157)

把角色、商品、道具和场景放进同一张参考图，再用分段描述安排动画，观察造型和画风是否保持一致。

<a id="city"></a>

**怪兽袭城 · 45 秒长镜头**　[抖音](https://www.douyin.com/video/7719189379624815915) · [YouTube](https://www.youtube.com/watch?v=-FIY1MrDv-Y) · [X](https://x.com/Kling_ai/status/2132628290359742484) · [微博](https://m.weibo.cn/2/detail/5376343332096731)

机甲迎战入侵城市的巨兽。官方把第一击至决胜一招放在同一段 45 秒长镜头里。

<a id="draft"></a>

**汽车镜头先试样片**　[抖音](https://www.douyin.com/video/7719777486648659241) · [YouTube](https://www.youtube.com/watch?v=oCa2mR-ZrTM) · [X](https://x.com/Kling_ai/status/2133040713600557369)

用相同创意生成多个 480p 版本，对比汽车镜头的拍法，选定方向再生成 1080p 成片。

<a id="mother"></a>

**母女的 45 秒对话**　[微博](https://m.weibo.cn/2/detail/5376705726253332) · [YouTube](https://www.youtube.com/watch?v=6G0bhpXgOaE) · [X](https://x.com/Kling_ai/status/2132853199413412102)

一对母女在 45 秒内说话、停顿、回应。官方用这段连续表演展示人物表情和台词的衔接。

<a id="fight"></a>

**闪避、重击和连续编排**　[抖音](https://www.douyin.com/video/7719172055886761252) · [YouTube](https://www.youtube.com/watch?v=xYfSYzJkx2A) · [X](https://x.com/Kling_ai/status/2132489260481613928) · [微博](https://m.weibo.cn/2/detail/5376160243389997)

将近身连招、丛林对峙和车辆追逐编在一支动作演示中，可逐段检查相机移动时动作是否可读。

<a id="christmas"></a>

**圣诞前的最后一次任务**　[YouTube](https://www.youtube.com/watch?v=a2PbWgPj6dc) · [X](https://x.com/Kling_ai/status/2136114695824359438)

以节日安排被突发的拯救世界任务打断为故事起点，作者将成片明确归于 Kling 4.5 Preview。

<a id="close"></a>

**笑意和眼泪的特写**　[YouTube](https://www.youtube.com/watch?v=1WGWt4huIk8) · [X](https://x.com/Kling_ai/status/2135344617591816628) · [Instagram 索引](https://www.instagram.com/reel/DhQASSbG8ld/)

用眼周微动作和情绪转折的近景展示人物表演，重点是笑意如何变化、愤怒怎样逐渐过渡到流泪。

<a id="battle"></a>

**格斗动作如何衔接**　[YouTube](https://www.youtube.com/watch?v=GSFTVCCWuCE) · [X](https://x.com/Kling_ai/status/2135374805553541599)

挑出幅度大、动作连贯、强调接触与冲击感的格斗片段，用来观察不同创作者的动作组织。

<a id="speed"></a>

**动画打戏 · 火力全开**　[抖音](https://www.douyin.com/video/7720608704596299048) · [YouTube](https://www.youtube.com/watch?v=EmuJgn0pNuo) · [X](https://x.com/Kling_ai/status/2133886621477220521) · [Instagram 索引](https://www.instagram.com/reel/DhFpKM1ioc7/)

可灵官方号汇编创作者用模型制作的动画打戏，可对比快速出招、招式衔接和镜头变化。

<a id="dreams"></a>

**超现实梦境**　[YouTube](https://www.youtube.com/watch?v=4kPoNJW-9NY) · [X](https://x.com/Kling_ai/status/2133890621157068831) · [Instagram 索引](https://www.instagram.com/reel/DhFq-U5ivhh/)

把超现实地貌、梦境和奇幻场面并置，展示同一版本可用于多种幻想动画场景。

<a id="fantasy"></a>

**奇幻空间选集**　[YouTube](https://www.youtube.com/watch?v=-Pt9vxzUm0g) · [X](https://x.com/Kling_ai/status/2133834023063740456)

以创作者的多组奇幻视觉场景展示非日常空间的想象方式。简介没有逐镜脚本或输入素材。

<a id="launch"></a>

**黑白世界和绿色能量**　[抖音](https://www.douyin.com/video/7719825592752901403) · [YouTube](https://www.youtube.com/watch?v=PsKCdnXH3zY) · [X](https://x.com/Kling_ai/status/2133128956073120079) · [微博](https://m.weibo.cn/2/detail/5376798171858191)

可灵官方发布面向全球创作者开放的演示，新浪页面以黑白画面里爆开的绿色能量概括这支短片。

<a id="soda"></a>

**SODA · 唱跳与多语谢幕**　[抖音](https://www.douyin.com/video/7719172707253800234) · [微博](https://m.weibo.cn/2/detail/5376160884327652)

跟着舞步变换运镜和画风，演出后歌手切换几种语言致谢，可对照演唱与对白两种口型。

<a id="notes"></a>

## 官方资料里的八段演示

[可灵轻雀文档](https://docs.qingque.cn/d/home/eZQDORqp9-5ESwtQ132SJ2nrd?identityId=20001RvytHg) · [WaytoAGI 转载版](https://www.waytoagi.com/p/kling45-preview/#s4-1)

以下小标题为方便查找所拟，卡片跳到转载页相应分组，配图由原页面提供。

<table>
<tr>
<td width="50%" valign="top"><a href="https://www.waytoagi.com/p/kling45-preview/#s4-1:~:text=%E6%88%98%E7%81%AB%E4%B8%AD%E7%9A%84%E4%B8%8B%E5%8D%88%E8%8C%B6"><img src="https://www.waytoagi.com/p/kling45-preview/media/kl_scene1.webp" alt="爆炸声里的茶杯" width="100%"></a><br><a href="https://www.waytoagi.com/p/kling45-preview/#s4-1:~:text=%E6%88%98%E7%81%AB%E4%B8%AD%E7%9A%84%E4%B8%8B%E5%8D%88%E8%8C%B6"><b>爆炸声里的茶杯</b></a><br><sub>第 1 组 · 1</sub></td>
<td width="50%" valign="top"><a href="https://www.waytoagi.com/p/kling45-preview/#s4-1:~:text=%E7%BC%A0%E7%BB%95%E9%97%AA%E7%94%B5%E7%9A%84%E9%BB%91%E9%BE%99"><img src="https://www.waytoagi.com/p/kling45-preview/media/kl_scene2.webp" alt="雷云中的黑龙" width="100%"></a><br><a href="https://www.waytoagi.com/p/kling45-preview/#s4-1:~:text=%E7%BC%A0%E7%BB%95%E9%97%AA%E7%94%B5%E7%9A%84%E9%BB%91%E9%BE%99"><b>雷云中的黑龙</b></a><br><sub>第 1 组 · 2</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://www.waytoagi.com/p/kling45-preview/#s4-2:~:text=%E4%B8%80%E4%B8%AA%E4%BA%BA%E7%9A%84%E4%B8%80%E5%A4%A9"><img src="https://www.waytoagi.com/p/kling45-preview/media/kl_story1.webp" alt="从清晨到阳台" width="100%"></a><br><a href="https://www.waytoagi.com/p/kling45-preview/#s4-2:~:text=%E4%B8%80%E4%B8%AA%E4%BA%BA%E7%9A%84%E4%B8%80%E5%A4%A9"><b>从清晨到阳台</b></a><br><sub>第 2 组 · 1</sub></td>
<td width="50%" valign="top"><a href="https://www.waytoagi.com/p/kling45-preview/#s4-2:~:text=%E8%88%9E%E8%80%85%E6%8E%92%E7%BB%83"><img src="https://www.waytoagi.com/p/kling45-preview/media/kl_story2.webp" alt="从天台跳进镜面" width="100%"></a><br><a href="https://www.waytoagi.com/p/kling45-preview/#s4-2:~:text=%E8%88%9E%E8%80%85%E6%8E%92%E7%BB%83"><b>从天台跳进镜面</b></a><br><sub>第 2 组 · 2</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://www.waytoagi.com/p/kling45-preview/#s4-3:~:text=%E5%8A%9E%E5%85%AC%E5%AE%A4%E9%87%8C%E7%9A%84%E5%BE%AE%E8%A1%A8%E6%83%85"><img src="https://www.waytoagi.com/p/kling45-preview/media/kl_act1.webp" alt="百叶窗前的笑意" width="100%"></a><br><a href="https://www.waytoagi.com/p/kling45-preview/#s4-3:~:text=%E5%8A%9E%E5%85%AC%E5%AE%A4%E9%87%8C%E7%9A%84%E5%BE%AE%E8%A1%A8%E6%83%85"><b>百叶窗前的笑意</b></a><br><sub>第 3 组 · 1</sub></td>
<td width="50%" valign="top"><a href="https://www.waytoagi.com/p/kling45-preview/#s4-3:~:text=%E5%90%AB%E6%B3%AA%E7%9A%84%E7%89%B9%E5%86%99"><img src="https://www.waytoagi.com/p/kling45-preview/media/kl_act2.webp" alt="眼泪还没落下来" width="100%"></a><br><a href="https://www.waytoagi.com/p/kling45-preview/#s4-3:~:text=%E5%90%AB%E6%B3%AA%E7%9A%84%E7%89%B9%E5%86%99"><b>眼泪还没落下来</b></a><br><sub>第 3 组 · 2</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://www.waytoagi.com/p/kling45-preview/#s4-4:~:text=%E5%9B%BE%E5%BD%A2%E6%8B%BC%E8%B4%B4"><img src="https://www.waytoagi.com/p/kling45-preview/media/kl_style1.webp" alt="撕纸、石像与黑兔" width="100%"></a><br><a href="https://www.waytoagi.com/p/kling45-preview/#s4-4:~:text=%E5%9B%BE%E5%BD%A2%E6%8B%BC%E8%B4%B4"><b>撕纸、石像与黑兔</b></a><br><sub>第 4 组 · 1</sub></td>
<td width="50%" valign="top"><a href="https://www.waytoagi.com/p/kling45-preview/#s4-4:~:text=%E6%BC%AB%E7%94%BB%E9%A3%8E%E6%AD%A6%E5%A3%AB%E5%AF%B9%E5%86%B3"><img src="https://www.waytoagi.com/p/kling45-preview/media/kl_style2.webp" alt="斗笠剑客的街头对决" width="100%"></a><br><a href="https://www.waytoagi.com/p/kling45-preview/#s4-4:~:text=%E6%BC%AB%E7%94%BB%E9%A3%8E%E6%AD%A6%E5%A3%AB%E5%AF%B9%E5%86%B3"><b>斗笠剑客的街头对决</b></a><br><sub>第 4 组 · 2</sub></td>
</tr>
</table>

- [爆炸声里的茶杯](https://www.waytoagi.com/p/kling45-preview/#s4-1:~:text=%E6%88%98%E7%81%AB%E4%B8%AD%E7%9A%84%E4%B8%8B%E5%8D%88%E8%8C%B6)　30 秒。把喝茶的细小动作放在战场上，观察爆炸、人物和近处道具如何同时出现在画面里。
- [雷云中的黑龙](https://www.waytoagi.com/p/kling45-preview/#s4-1:~:text=%E7%BC%A0%E7%BB%95%E9%97%AA%E7%94%B5%E7%9A%84%E9%BB%91%E9%BE%99)　45 秒。黑龙穿过雷云，最后缠上塔身。适合观察大幅移动后，主体轮廓和环境比例能否保持。
- [从清晨到阳台](https://www.waytoagi.com/p/kling45-preview/#s4-2:~:text=%E4%B8%80%E4%B8%AA%E4%BA%BA%E7%9A%84%E4%B8%80%E5%A4%A9)　30 秒。同一个人从洗漱到出门采购，再回家浇花。可逐镜对照人物穿搭。
- [从天台跳进镜面](https://www.waytoagi.com/p/kling45-preview/#s4-2:~:text=%E8%88%9E%E8%80%85%E6%8E%92%E7%BB%83)　33 秒。排练画面在屋顶、镜子和电视间切换，最后用橙色外套把视线带回领舞者。
- [百叶窗前的笑意](https://www.waytoagi.com/p/kling45-preview/#s4-3:~:text=%E5%8A%9E%E5%85%AC%E5%AE%A4%E9%87%8C%E7%9A%84%E5%BE%AE%E8%A1%A8%E6%83%85)　21 秒。西装身影走过后，焦点落在红发人物逐渐放松的表情上。
- [眼泪还没落下来](https://www.waytoagi.com/p/kling45-preview/#s4-3:~:text=%E5%90%AB%E6%B3%AA%E7%9A%84%E7%89%B9%E5%86%99)　18 秒。在面部近景里看视线落下时，泪光与眼睑如何一起变化。
- [撕纸、石像与黑兔](https://www.waytoagi.com/p/kling45-preview/#s4-4:~:text=%E5%9B%BE%E5%BD%A2%E6%8B%BC%E8%B4%B4)　30 秒。把纸张、雕塑、动物剪影和几何色块剪接到同一段动态图形里。
- [斗笠剑客的街头对决](https://www.waytoagi.com/p/kling45-preview/#s4-4:~:text=%E6%BC%AB%E7%94%BB%E9%A3%8E%E6%AD%A6%E5%A3%AB%E5%AF%B9%E5%86%B3)　45 秒。橙红色漫画街景里，戴斗笠的剑客迎战高大对手。适合观察快动作中的线条和人物比例。

[联动演示原作者 Melius](https://x.com/trymelius/status/2132952023624818732) · [可灵转发](https://x.com/Kling_ai/status/2133580033369514095)　作者提到 Astra 和 Kling，未公开逐镜调用记录。

[返回画廊](README.md) · [反馈及署名](sources.md)
