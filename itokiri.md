[返回叙事片单](stories.md)

# ITOKIRI｜第一刀落下后，为什么换了一版素材？

[看正片](https://www.youtube.com/watch?v=MSP-4RSH1dY) · [15 组最终提示词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime) · [制作方项目页](https://higgsfield.ai/@higgsfield.studio/projects/itokiri) · [直接练三段剪辑](#practice)

雪夜，女剑士推开门，一家人笑着招呼她喝茶。她低头看了一眼杯子，拔刀。

**先看第 1、2 组。** 第一版让她在第 5 秒出刀，成片只取了开头约 8 秒。第二版也拍了喝茶和拔刀，剪辑却从刀落下之后才接进去。这样，观众很快就看见她做了什么，又能留在现场，等着看她为什么这么做。

[制作方的提示词记录](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime)把正片标为 **4 分 17 秒**。Claude 起草指令，人负责导演和取舍，Higgsfield 上的 Kling 4.5 生成画面。对白写进指令，配乐后加。下表沿用提示词文章的编号，文中提到的生成秒数从各段素材内部起算，不能直接当播放器进度条用。

[官方制作指南](https://higgsfield.ai/guides/itokiri-anime)记录了导演 Shakhnazar Borboev 和团队的 **268 次生成**。[项目简报](https://static.higgsfield.ai/anime-studio/guides/itokiri-c52cfc83/itokiri_brief.md)按 **23 场**规划，公开文章按 **15 组**列出最终提示词。两份材料没有一一对应表。下文的 01–15 都指提示词组号。

## 看懂三处剪辑

| 原词编号 | 成片怎么接 | 回看时盯住什么 |
| --- | --- | --- |
| 01、02 | 第一版开头 → 第二版落刀之后 | 两版都有拔刀。只留一次，切过去看旁人的反应。 |
| 06、07 | 06 开头 → 07 救人 → 06 尾镜 | 同一条素材被拆开用了两次。先让观众认出谷仓，再看门外多了谁。 |
| 08、09、10 | 08 的动作中插入 09 和 10。局部顺序为 09 前段 → 10 → 09 后段 | 先看她后颈，再看线的另一头，最后回到她眼睛。观众先她一步明白了。 |

<a id="reveal"></a>

## 线索早出现两秒，会毁掉结尾吗？

[导演的审片记录](https://higgsfield.ai/guides/itokiri-anime#:~:text=Give%20notes%20by%20timecode)提到，审片版 **02:13、02:16** 就能看见女剑士的红线。团队只改了这两处。这是修改前的时间点，发布版不一定还能找到原来的破绽。

试着把这条检查放进自己的项目。下面是本库的审片用词。

```text
只查看我提供的粗剪。故事应该在最后一镜才揭开那把钥匙属于谁。
按时间顺序列出钥匙第一次可辨认、钥匙与人物同时入画、观众能确认持有人的时间点。每条写出看得见的证据。
先不改片。若某一镜提前泄底，给出保留原动作的最小修改，以及它前后相邻的两镜。看不清就标待核。
```

## 顺着 15 组提示词看剪辑

下文含结局。左列定位到文章对应场号。若应用内打开只到页首，请在原文查找 `Scene 9:` 这样的编号，个位数前不补零。

### 01–05 · 为什么要对端茶的人拔刀

| 直达 | 画面与衔接 |
| --- | --- |
| [01 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%201%3A) | **杯沿遮住了什么。** 镜头贴着她冲到门口，接过肩看家人的笑脸，再把热茶和眼睛压进一个特写。刀还在画外，先听到指头顶动护手的轻响。 |
| [02 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%202%3A) | **刀落下以后。** 沿用同一张 11 格参考板，从第二版落刀后接起，展示纸壳里钻出的东西，战斗从茶室打到院里。比两版画面时，留意谁靠墙、谁跪着，别重复播一次出刀。 |
| [03 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%203%3A) | **空和服指路。** 雪上只剩衣服、灰烬和一根通往远处谷仓的红线。生成段有两个镜头，成片取第一个，观众已经知道她要去哪。 |
| [04 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%204%3A) | **门口躲长臂。** 两个客气招呼她的人也露出真身。连续动作放在同一段生成里，换机位后她仍伏着身子，观众能看清长臂刚从哪里扫过。 |
| [05 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%205%3A) | **退进窄廊。** 狭窄空间限制了长臂，头顶又垂下一根针。换段时，参考图里的外衣还是好的，指令得补上前一场的大腿伤和背后裂口，再交代左肩受伤后哪只手使不上力。 |

### 06–11 · 一根红线怎样把两头的人连起来

| 直达 | 画面与衔接 |
| --- | --- |
| [06 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%206%3A) | **摄影机先到。** 女剑士还跛着脚，镜头已顺三根红线掠过积雪，先一步钻进谷仓。救人后才接回这段的尾镜，灯笼晃起来，门缝外站满了人。 |
| [07 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%207%3A) | **灯笼里有人。** 她割开三盏灯笼，水和真正的一家人一起涌出。听纸裂、水落、第一口喘息的先后，便能分清屋里遇到的替身和眼前的活人。 |
| [08 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%208%3A) | **这一刀看似刺偏了。** 村民逼进来，她退到楼梯上，刀尖从老人耳边过去，回抽时才割断颈后的线。拉回全景时，先冲上来的那个人还得在队伍最前面。 |
| [09 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%209%3A) | **她自己也有线。** 一个背后近景看线从她后颈长出来，一个正面近景看她察觉。剪辑把这两个镜头拆开，中间塞进下一场。 |
| [10 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%2010%3A) | **四秒追到底。** 镜头顺着绷紧的线一路上升，停在橙灯前，里面蜷着的女孩轻轻呼吸。参考板有八格，这次只指定终点那一格。 |
| [11 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%2011%3A) | **老人只出现一次。** 地上先是空的，灯笼落稳了才裂开，老人随水滚出来。把先后顺序写死，避免灯还没落，地上已经多出一个老人。 |

### 12–15 · 为什么最后要把刀交出去

| 直达 | 画面与衔接 |
| --- | --- |
| [12 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%2012%3A) | **砍到总绳。** 她在栈道上冲破围堵，终于斩断梁上汇着无数红线的粗绳。成片保留了这整段约 40 秒的多镜头素材，每一段打斗都沿用前面累积的伤势。 |
| [13 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%2013%3A) | **还剩自己这一根。** 下面的人陆续醒来，她却走向橙灯，绷紧自己的红线，慢慢把刃口压下去。连续特写锁住灯笼大小和刀锋方向，线先弯、再断，火星朝她烧回来。 |
| [14 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%2014%3A) | **交刀。** 她给那张更年轻的、和自己一模一样的脸戴上斗笠，递过佩刀，身体散作纸片。16 格参考板里有 11 格负责分镜，其中消散的六个姿态要连成一个镜头。 |
| [15 · 原词](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime#:~:text=Scene%2015%3A) | **天亮。** 村民互相搀着走出谷仓，女孩披上红衣、戴着斗笠，走进雪地。回看开场，同样的装束和轮廓里已经换了人。 |

<a id="practice"></a>

## 练习｜收摊以后

下面三条是**本页原创中文练习**，可以分开复制，组成一支夜班骑手回家的小短片。没有使用原片角色、台词或参考图。尚未试生成，以下秒数是拍摄设计。

先出 A 和 B，生成时让两段都拍到最后那一下敲门，剪辑时只留一次。C 单独生成，用来试试把一个反应镜头剪开。三段都只用环境声。

### A · 靠动作找切点

```text
生成 8 秒、16:9、写实生活短片。雨夜，一家快打烊的小面馆。镜头始终在店外人行道，左边是湿路面，右边是暖黄的玻璃推门，门上有圆形黄铜拉手。玻璃清透，店内暂时看不到人。无字幕、商标、对白和音乐。

0–3 秒，固定中景。一位三十多岁的短发女骑手穿深蓝雨衣，从左向右走来。左手始终提一顶哑光白色头盔，右手空着。
3–5 秒，摄影机向右轻移，停在她的右肩后。她靠近门，抬起右手，握成松拳，停在黄铜拉手正上方。
5–6 秒，右手指节敲一下玻璃，退开两厘米。
6–7 秒，同一位置再敲一下，手停住。两声轻脆的敲击清楚分开。
7–8 秒，门仍关着，她稍稍侧耳。只听雨声和屋里很远的抽风机声。不要开门，不要让头盔换手。
```

### B · 给反应留出两秒

```text
生成 10 秒、16:9、写实生活短片。雨夜的小面馆，暖黄灯光。镜头仍在店外，从人行道斜看玻璃推门。短发女骑手在画面左侧面朝右，深蓝雨衣，哑光白头盔一直提在左手。圆形黄铜拉手在右侧。无字幕、商标、对白和音乐。

0–1 秒，微距。她的右手指节向右敲一下拉手上方的玻璃，再退开两厘米。只敲这一下。
1–3 秒，切到她的侧脸近景。隔着玻璃，屋里传来瓷碗轻触桌面的声音。她先抬眼，再低头看向右下方。
3–5 秒，保持同一侧脸构图，她望着右下方不动，只留下呼吸和雨声。绝不提前笑。
5–7 秒，她慢慢笑了，仍然看向右下方。
7–10 秒，镜头拉宽。一位白发老人穿灰围裙，从室内推开门向她招手。骑手向右迈进店里。不要生成反打，不要交换人物左右位置。
```

### C · 插入她刚才看到的东西

```text
生成 4 秒、16:9、写实生活短片。雨夜面馆内，暖黄顶灯，靠玻璃门的一张旧木桌。固定近景，镜头从门外略微俯看，几滴雨水在前景虚化，焦点落在桌面。不要人物正脸，不要文字、对白和音乐。

0–1 秒，桌上只有一碗冒热气的面，旁边横放一双木筷，画面右半边留空。
1–2 秒，一位老人从右侧伸手入画，露出灰色袖口，把第二碗面放到空处。瓷碗碰桌只响一次。
2–4 秒，手退出，两碗面并排冒着热气，远处的几把椅子仍然倒扣在别的桌子上。镜头不要移动，碗不能再增加。
```

**剪两遍，听一次。** 第一遍，在 A 第二次敲门的手即将碰到玻璃时切到 B，让 B 完成接触，整段只听见两次敲门。第二遍，把 B 中间等待的两秒换成 C 最后的两秒，保留 B 的声音。对比两版，哪一版能让人明白她为什么笑？如果碗响了两次，先检查 C 的原声有没有静音。

---

**出处与使用**　[Higgsfield 作者 @adilinthewildtempo 的文章](https://higgsfield.ai/@adilinthewildtempo/blogs/itokiri-every-final-prompt-behind-our-kling-4-5-anime)发布于 2026 年 12 月 17 日。以上逐场说明依据文章、分镜指令和作者明确写出的剪辑选择整理。未逐帧比对成片。原文邀请读者换用自己的角色和场景练习，页面未见允许整篇转载或再授权的公开许可。本页只链接原词，练习另写。使用原作素材前请另查作者授权和[平台条款第 4 节](https://higgsfield.ai/terms-of-use-agreement)。
