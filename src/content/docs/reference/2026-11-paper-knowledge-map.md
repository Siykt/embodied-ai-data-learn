---
title: "2026 年 11 月论文总结"
description: "从 186 篇收录记录中梳理 31 个具身数据主题，比较人体示范、触觉监督、记忆失效与仿真评测，给出下一批数据的采集和验收建议。"
---

**同样是 5 万小时的人体示范，能教会机器人什么？** 如果目标是让机械臂从桌上拿起杯子，手与杯柄的相对位置很有用。换成人形机器人走到桌边、俯身、端杯再转身，还要知道脚在何处落地、躯干如何配合。这两种训练任务的可用时长，单看录像总长算不出来。

11 月的研究给数据团队留下三个可以直接检查的问题。第一，记录里有哪些信号能和动作按时间对应。第二，哪些信号只在训练时可见。第三，一次失败发生在哪一步，评分规则能否区分这些情况。下面沿着同一次操作，从采集走到验收。

[逐篇目录（186 篇）](/papers/month-2026-11/) · [下载本月来源清单](/data/2026-11-paper-manifest.json) · [全部月份](/reference/paper-library/)

## 本月覆盖了哪些问题

[![11 月 17 个采集批次涉及 186 篇论文，其中 165 篇分入 31 个具身数据专题，21 篇另列](/images/docs/papers/2026-11-coverage.svg)](/images/docs/papers/2026-11-coverage.svg)

按首次发表时间筛选 2026 年 11 月的采集记录，实际日期为 11 月 2 日至 27 日。当前样本中，世界模型训练与物理表征有 **16 篇**，数据质量与基准评估 **12 篇**，跨本体对齐 **11 篇**。这三组共 39 篇，约占 165 篇专题论文的 24%。数字反映本地采集范围，无法代表整个领域的发文比例。

## 同样约 5 万小时，标注决定可用范围

[![第一视角视频对应手部轨迹与文字，全身运动对应映射后的关节目标，意图线索还需检查测量或推断来源](/images/docs/papers/2026-11-supervision.svg)](/images/docs/papers/2026-11-supervision.svg)

| 研究 | 数据里实际有什么 | 作者用什么检验效果 |
| --- | --- | --- |
| [Open-HumanScale](/papers/2611-06817/) | 5 万小时第一视角视频，配有手部运动和自然语言标注 | 混合人体与机器人数据预训练，再针对任务训练。在 RoboTwin 2.0 的 Clean2Clean 和 Clean2Random 两种条件下分别为 92.70% 和 84.60% |
| [Awaken-HI](/papers/2611-26420/) | 约 5 万小时第一视角立体视频与同步全身运动，覆盖 100 多项技能 | 适配 T800 人形机器人后，八项实机任务平均成功率为 93.75% |
| [HumanCOIN](/papers/2611-26434/) | 38 类场景、12,500 小时，分层提供注视、表面肌电和脑电等线索 | 可以检查手移动之前有哪些可观测变化，解读要回到各层测量条件 |

前两行的机器人和评测任务不同，直接按百分比排名会把设备、训练数据和任务难度的差异都算到数据集上。想评估全身运动是否值得采，建议在同一台机器人上固定示范量和训练预算，只改变是否提供全身轨迹。再将站定取物与移动取物分开报告。

HumanCOIN 还有一个容易漏记的区别。第一层 10,000 小时从头戴相机视频推断视线，第二层 2,000 小时记录表面肌电，第三层 500 小时记录头皮脑电并增加直接测量。高层继承低层的信号。**12,500 小时不能直接填进每个传感器的有效时长栏。** 视线也只是提示注意位置的间接信号。要确认使用者打算拿哪只杯子，还要结合后续操作。

建议交付三组可核对的数字。先列原始视频时长，再列能和动作按时间配对的时长，最后列映射到目标机器人后仍可执行的片段数。映射时保留原始人体动作、机器人关节目标和无法对应的部位。[Pixel-UMI](/papers/2611-03647/)把映射误差带进训练，又在机器人执行中采集人工纠正。该研究的 **87.0% 是五个任务的平均完成进度**，整项任务成功率需要另计。

参阅[潜在动作与跨本体对齐](/guides/latent-action-cross-embodiment/)和[示教采集与动作重定向](/guides/demonstration-collection-retargeting/)。

## 接触数据要标明训练和执行时各能看到什么

手指刚碰到杯壁和拿稳后发生滑动，对应不同的触觉变化。[视觉触觉线索对照研究](/papers/2611-06673/)从同一传感器图像中分别提取接触外观、形状与深度、表面标记点运动。研究固定示范和模型主体，比较不同线索对操作的贡献。

[![视觉触觉对照实验中，无触觉为 57.8%，单用标记点运动为 74.4%，加入触觉的整体结果为 78.9%](/images/docs/papers/2026-11-touch.svg)](/images/docs/papers/2026-11-touch.svg)

加入触觉后，作者报告的整体成功率提高了 **21.1 个百分点**。单独看一种线索时，标记点运动的表现最好，尤其有助于接触建立后的调节。采集时如果只导出每次抓取是否成功，就很难定位收益来自碰到杯子的那一刻，还是之后调整手指力度的阶段。

[TacInno](/papers/2611-26405/)研究的是另一个问题。模型在训练时学习预测那些仅凭视觉与已执行动作难以解释的触觉变化。部署时不需要为这项辅助目标增加编码模块。论文报告六项仿真任务平均成功率 87.5%，四项真机任务 70.5%。两组任务不同，相减得到的 17 个百分点无法单独衡量从仿真到实机的损失。

**建议把每次接触拆成三条可关联的记录。** 原始记录保留传感器、采样时刻和帧号。事件表写明首次接触、稳定抓持、滑动与释放。训练样本再列出模型决策时能看到的帧，以及只用于训练打分的后续帧。抽查时将时间轴停在动作发出前，确认输入里没有未来的触觉变化。

参阅[触觉、力觉与接触数据](/guides/tactile-force-contact-data/)和[多模态时空对齐数据](/guides/multimodal-spatiotemporal-alignment/)。

## 给录像加一次停顿，检查记忆到底记住了什么

[机器人记忆与计时研究](/papers/2611-14488/)在 RoboMME 的计数任务中加入短暂停顿或手腕微动，任务完成次数并没有增加。其中一项任务的成功次数却从 50 次中的 47 次降到 16 次。单纯删掉时间戳仍会失败，因为没有进展的画面依然占用了记忆空间。改为按事件组织记忆后，作者在不重新训练的情况下挽回了至少一半损失。

这个结果可以转成一条成本很低的验收用例。复制一段放置三只杯子的录像，在第二只杯子放好后插入静止片段。两份录像保留相同的事件编号，重新计算各自时间戳。若机器人在插入停顿的版本中提前结束，先检查它用什么判断进度，再决定是否追加示教。

相同原则也能用来检查视觉干扰。[RoboDojo-Mirror](/papers/2611-33010/)固定任务目标、评分条件和模型版本，对照无镜、单镜、双镜及镜面桌面。数据表中要能找到同一布局的四次测试，并分别标明实物位置与反射像位置，才有机会判断失败来自定位错误还是动作控制。

## 世界模型要经过动作结果的检验

世界模型用过去的观测和动作预测接下来会发生什么。这个月的几项研究给出了三种不同的检查方法。

| 要检查的能力 | 对照方式 | 建议留下的证据 |
| --- | --- | --- |
| [WorldRuler](/papers/2611-24869/) 的规则保留 | 保存并重新加载同一场景，再执行相同动作 | 场景快照、规则版本、物体属性和动作前后状态 |
| [NoPeBench](/papers/2611-27963/) 的障碍物约束 | 观察候选动作是否让物体穿过障碍 | 障碍物边界、首次穿透帧和实际执行的动作 |
| [足式机器人模拟器审计](/papers/2611-23118/) 的下游效果 | 用不同版本的模拟器训练行走策略，再单独评价策略 | 一步和八步预测误差、训练所用模拟器、行走结果 |

第三项研究中，18 个微调版本的一步和八步预测都比原版更准，但其中 13 个版本得到的行走策略未通过测试。**仅凭预测误差下降就放行模拟器，会漏掉策略执行失败。** 这个结果限于 ANYmal D、一种步态和模拟数据，不能推算其他机器人在真机上的失败率。

建议先固定一批起始状态，把同一个动作交给各版本预测。再独立验证用这些模拟器训练出来的策略能否完成任务。真机结果应单列，没有实测时明确写明。参阅[世界模型训练数据与物理表征](/guides/world-model-training-data/)和[合成数据与仿真到真实迁移](/guides/synthetic-data-sim-to-real/)。

## 把失败算在真正发生的阶段

[PhyDEX](/papers/2611-26565/)收录约 3.5 万条抛掷轨迹，覆盖 9 个任务和 100 个场景。三个受测视觉语言动作模型的成功率均低于 3%，大部分失败发生在抛出物体之前。只看落点偏差会漏掉所有没能释放物体的尝试。

[![用所有开始尝试、真正释放和命中目标的次数分别计算释放率、释放后的命中率和整项成功率](/images/docs/papers/2026-11-throw.svg)](/images/docs/papers/2026-11-throw.svg)

例如，假设 100 次尝试中只有 20 次成功释放，10 次命中。按释放后的样本计算，命中率有 50%，按全部尝试计算，完整成功率只有 10%。这是为了说明分母差异而构造的例子。此时应先回看没有释放的 80 次，确认失败集中在接近、抓取还是释放动作。

评分程序本身也值得测试。[评分标准暴露研究](/papers/2611-08318/)让执行者提前看到验收细则，原评分下表现提升，但在保持任务指令不变、轻微修改细则后，优势消失。[JARVIS](/papers/2611-26503/)在电路板制造前的模拟演练中发现五个问题，其中一项判据会误拒功能正常的电路板。把原始测量结果与评分程序版本分开保存，后续修订判据时就能对同一次执行重新打分。

## 下一批数据先采什么

[GUILD](/papers/2611-05368/)尝试在采集前就估计候选任务对目标环境的价值，再用新一轮结果调整选择。结合本月研究，若团队已经有一批取放示范，建议先做下列小规模对照，再安排下一轮采集预算。

| 已观察到的问题 | 优先补充的样本 | 验收时比较什么 |
| --- | --- | --- |
| 换成移动操作后够不到目标 | 同一目标的站定与移动示范，带同步全身动作 | 可执行片段占比、到达率、完整取放率 |
| 抓住后滑落 | 同一物体在不同抓持阶段的触觉与视频 | 首次接触率、稳定抓持率、滑落时刻 |
| 停顿后提前结束 | 同一任务有停顿和无停顿的成对回放 | 事件计数差、提前结束次数 |
| 仿真分数提高，执行仍失败 | 同一起始状态的预测与独立执行记录 | 预测误差、阶段成功率、整项成功率 |
| 两套验收标准结论不同 | 同一次执行的原始记录与两份判定 | 分歧样本数、人工复核依据、规则版本 |

先按场景或原始长录像划分训练集和独立验收集，再切片。来自同一条录像的变速版、停顿版和原版留在同一组。下一批采完后，以相同预算的常规采集作为对照，记录新增有效片段数、人工耗时和独立验收集上的变化。

## 逐项回查

以下链接直达[11 月目录](/papers/month-2026-11/)的对应分组。每篇只计入一个主主题，正文允许跨主题引用。清单保留原始编号、采集批次和记录摘要值。结果数字引用作者报告，本站未独立复现实验，图解和采集建议由本站整理。

| 主主题 | 当月笔记 | 主题指南 |
| --- | ---: | --- |
| 世界模型 | [16 篇](/papers/month-2026-11/#topic-world-model-training-data) | [世界模型训练数据与物理表征](/guides/world-model-training-data/) |
| 基准评估 | [12 篇](/papers/month-2026-11/#topic-embodied-evaluation-data-quality) | [具身数据质量与基准评估](/guides/embodied-evaluation-data-quality/) |
| 跨本体迁移 | [11 篇](/papers/month-2026-11/#topic-latent-action-cross-embodiment) | [潜在动作与跨本体对齐](/guides/latent-action-cross-embodiment/) |
| 三维结构 | [8 篇](/papers/month-2026-11/#topic-3d-spatial-representation-data) | [三维空间表征与部件数据](/guides/3d-spatial-representation-data/) |
| 灵巧操作 | [7 篇](/papers/month-2026-11/#topic-dexterous-manipulation-data) | [灵巧操作与双臂装配数据](/guides/dexterous-manipulation-data/) |
| 触觉与力觉 | [7 篇](/papers/month-2026-11/#topic-tactile-force-contact-data) | [触觉、力觉与接触数据](/guides/tactile-force-contact-data/) |
| 模型验证 | [7 篇](/papers/month-2026-11/#topic-vla-models-and-evaluation) | [VLA 模型与主流验证方法](/guides/vla-models-and-evaluation/) |
| 奖励反馈 | [6 篇](/papers/month-2026-11/#topic-reward-value-feedback-data) | [奖励、价值函数与反馈数据](/guides/reward-value-feedback-data/) |
| 安全鲁棒性 | [6 篇](/papers/month-2026-11/#topic-robot-safety-robustness-data) | [机器人安全与鲁棒性数据](/guides/robot-safety-robustness-data/) |
| 任务与技能 | [6 篇](/papers/month-2026-11/#topic-robot-skill-composition-data) | [机器人技能组合与任务过程数据](/guides/robot-skill-composition-data/) |
| 仿真迁移 | [6 篇](/papers/month-2026-11/#topic-synthetic-data-sim-to-real) | [合成数据与仿真到真实迁移](/guides/synthetic-data-sim-to-real/) |
| 实时执行 | [6 篇](/papers/month-2026-11/#topic-vla-realtime-execution-data) | [VLA 实时执行与动作分块数据](/guides/vla-realtime-execution-data/) |
| 预测与规划 | [6 篇](/papers/month-2026-11/#topic-world-model-planning-evaluation) | [世界模型规划与决策评估](/guides/world-model-planning-evaluation/) |
| 示教采集 | [5 篇](/papers/month-2026-11/#topic-demonstration-collection-retargeting) | [示教采集与动作重定向](/guides/demonstration-collection-retargeting/) |
| 行业应用 | [5 篇](/papers/month-2026-11/#topic-domain-specific-embodied-data) | [特定行业具身数据设计](/guides/domain-specific-embodied-data/) |
| 经验记忆 | [5 篇](/papers/month-2026-11/#topic-embodied-memory-experience-data) | [具身记忆与经验检索数据](/guides/embodied-memory-experience-data/) |
| 全身运动 | [5 篇](/papers/month-2026-11/#topic-humanoid-locomotion-data) | [人形与足式全身运动数据](/guides/humanoid-locomotion-data/) |
| 轨迹与控制 | [5 篇](/papers/month-2026-11/#topic-trajectory-control-constraint-data) | [轨迹规划、控制与物理约束数据](/guides/trajectory-control-constraint-data/) |
| 人体交互 | [4 篇](/papers/month-2026-11/#topic-human-object-interaction-reconstruction) | [人体与人-物交互重建数据](/guides/human-object-interaction-reconstruction/) |
| 数据迭代 | [4 篇](/papers/month-2026-11/#topic-model-conditioned-data-engine) | [模型条件化数据引擎](/guides/model-conditioned-data-engine/) |
| 移动导航 | [4 篇](/papers/month-2026-11/#topic-navigation-traversability-data) | [导航、语义地图与可通行性数据](/guides/navigation-traversability-data/) |
| 主动测量 | [3 篇](/papers/month-2026-11/#topic-active-perception-data) | [主动感知与任务化测量数据](/guides/active-perception-data/) |
| 形变与材质 | [3 篇](/papers/month-2026-11/#topic-deformable-material-state-data) | [可变形物体与材质状态数据](/guides/deformable-material-state-data/) |
| 动作表示 | [3 篇](/papers/month-2026-11/#topic-imitation-learning-action-data) | [模仿学习动作数据与轨迹表示](/guides/imitation-learning-action-data/) |
| 多机协作 | [3 篇](/papers/month-2026-11/#topic-multi-robot-coordination-data) | [多机器人协作与共享状态数据](/guides/multi-robot-coordination-data/) |
| 时空对齐 | [3 篇](/papers/month-2026-11/#topic-multimodal-spatiotemporal-alignment) | [多模态时空对齐数据](/guides/multimodal-spatiotemporal-alignment/) |
| 个体偏好 | [3 篇](/papers/month-2026-11/#topic-personalized-preference-data) | [个性化偏好与机器人操作数据](/guides/personalized-preference-data/) |
| 失败恢复 | [2 篇](/papers/month-2026-11/#topic-closed-loop-correction-data) | [闭环纠错与失败经验数据](/guides/closed-loop-correction-data/) |
| 人工干预 | [2 篇](/papers/month-2026-11/#topic-human-gated-dagger-correction-data) | [Human-gated DAgger 纠错数据](/guides/human-gated-dagger-correction-data/) |
| 持续学习 | [1 篇](/papers/month-2026-11/#topic-continual-robot-learning-data) | [机器人持续学习与经验保留数据](/guides/continual-robot-learning-data/) |
| 样本筛选 | [1 篇](/papers/month-2026-11/#topic-demonstration-data-curation) | [示教数据筛选与再利用](/guides/demonstration-data-curation/) |

另有 [21 篇跨领域参考](/papers/month-2026-11/#topic-outside)。其中包含对话、天气预测等研究，保留用于回查筛选范围。统计以 2026 年 12 月 17 日的本地采集记录为准。
