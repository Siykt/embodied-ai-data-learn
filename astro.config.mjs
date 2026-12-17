// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	redirects: {
		'/guides/simulation-history-design/': '/simulation/simulation-history-design/',
		'/guides/simulators-embodied-data/': '/simulation/simulators-embodied-data/',
		'/guides/simulation-scene-physics/': '/simulation/simulation-scene-physics/',
		'/guides/simulation-sensors-timing/': '/simulation/simulation-sensors-timing/',
		'/guides/simulation-task-generation/': '/simulation/simulation-task-generation/',
		'/guides/simulation-validation-sim2real/': '/simulation/simulation-validation-sim2real/',
		'/guides/mujoco-embodied-data/': '/simulation/mujoco-embodied-data/',
		'/guides/isaac-lab-embodied-data/': '/simulation/isaac-lab-embodied-data/',
	},
	integrations: [
		starlight({
			title: '具身智能数据',
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{
					label: '数据技术整理',
					collapsed: true,
					items: [
						{ label: '相机内参数据要求', slug: 'guides/camera-intrinsics-data-requirements' },
						{ label: '视觉惯性 SLAM 数据', slug: 'guides/visual-inertial-slam' },
						{ label: '移动设备 IMU 数据采集', slug: 'guides/mobile-imu-data-collection' },
						{ label: 'YUV 算法与 Android 使用', slug: 'guides/yuv-algorithms-android' },
						{ label: 'Ego 数据与 UMI 视频采集', slug: 'guides/ego-world-operation-umi-video' },
						{ label: 'Episode 与 Trajectory 数据设计', slug: 'guides/episode-trajectory-design' },
						{ label: 'Aria、Ego4D 与 Ego-Exo4D 数据格式', slug: 'guides/aria-ego4d-egoexo4d-formats' },
						{ label: 'Meta VRS 多传感器数据规范', slug: 'guides/meta-vrs-data-standard' },
						{ label: 'TURN 与具身数据实时采集', slug: 'guides/turn-for-embodied-data' },
						{ label: 'VLA 模型与主流验证方法', slug: 'guides/vla-models-and-evaluation' },
						{ label: '程序化任务生成与具身数据', slug: 'guides/procedural-task-generation-embodied-data' },
						{ label: '浏览器遥操作与众包数据采集', slug: 'guides/browser-teleoperation-crowdsourced-data' },
						{ label: 'Human-gated DAgger 与纠错数据', slug: 'guides/human-gated-dagger-correction-data' },
						{ label: '模型条件化数据引擎', slug: 'guides/model-conditioned-data-engine' },
						{ label: 'Axis Robotics：具身数据引擎案例', slug: 'guides/axis-robotics-case-study' },
					],
				},
				{
					label: '仿真器',
					collapsed: true,
					items: [
						{ label: '学习总览', slug: 'simulation' },
						{
							label: '入门与发展',
							collapsed: false,
							items: [
								{ label: '发展历程与设计逻辑', slug: 'simulation/simulation-history-design' },
								{ label: '仿真器分工与数据', slug: 'simulation/simulators-embodied-data' },
							],
						},
						{
							label: '技术链路',
							collapsed: false,
							items: [
								{ label: '场景资产与物理配置', slug: 'simulation/simulation-scene-physics' },
								{ label: '传感器与时间对齐', slug: 'simulation/simulation-sensors-timing' },
								{ label: '任务与数据生成', slug: 'simulation/simulation-task-generation' },
								{ label: '验证与真实迁移', slug: 'simulation/simulation-validation-sim2real' },
							],
						},
						{
							label: '工具与实践',
							collapsed: false,
							items: [
								{ label: 'MuJoCo 与具身数据', slug: 'simulation/mujoco-embodied-data' },
								{ label: 'Isaac Lab 与具身数据', slug: 'simulation/isaac-lab-embodied-data' },
								{ label: '开源学习仓库与实践路线', slug: 'simulation/open-source-learning-repositories' },
								{ label: '旋转关节实验：从模型到数据', slug: 'simulation/mujoco-data-walkthrough' },
							],
						},
						{
							label: '补充案例',
							collapsed: true,
							items: [{ label: 'SoftVTBench 与 DiagGen', slug: 'simulation/softvtbench-diaggen-5w' }],
						},
					],
				},
				{
					label: '论文知识点',
					collapsed: true,
					items: [
						{ label: '示教采集与动作重定向', slug: 'guides/demonstration-collection-retargeting' },
						{ label: '人体与人-物交互重建数据', slug: 'guides/human-object-interaction-reconstruction' },
						{ label: '合成数据与仿真到真实迁移', slug: 'guides/synthetic-data-sim-to-real' },
						{ label: '多模态时空对齐数据', slug: 'guides/multimodal-spatiotemporal-alignment' },
						{ label: '三维空间表征与部件数据', slug: 'guides/3d-spatial-representation-data' },
						{ label: '主动感知与任务化测量数据', slug: 'guides/active-perception-data' },
						{ label: '潜在动作与跨本体对齐', slug: 'guides/latent-action-cross-embodiment' },
						{ label: '示教数据筛选与再利用', slug: 'guides/demonstration-data-curation' },
						{ label: '模仿学习动作数据与轨迹表示', slug: 'guides/imitation-learning-action-data' },
						{ label: '世界模型训练数据与物理表征', slug: 'guides/world-model-training-data' },
						{ label: '世界模型规划与决策评估', slug: 'guides/world-model-planning-evaluation' },
						{ label: '具身记忆与经验检索数据', slug: 'guides/embodied-memory-experience-data' },
						{ label: '语言指令与机器人动作对齐数据', slug: 'guides/language-action-grounding-data' },
						{ label: '机器人技能组合与任务过程数据', slug: 'guides/robot-skill-composition-data' },
						{ label: 'VLA 实时执行与动作分块数据', slug: 'guides/vla-realtime-execution-data' },
						{ label: '闭环纠错与失败经验数据', slug: 'guides/closed-loop-correction-data' },
						{ label: '触觉、力觉与接触数据', slug: 'guides/tactile-force-contact-data' },
						{ label: '可变形物体与材质状态数据', slug: 'guides/deformable-material-state-data' },
						{ label: '灵巧操作与双臂装配数据', slug: 'guides/dexterous-manipulation-data' },
						{ label: '人形与足式全身运动数据', slug: 'guides/humanoid-locomotion-data' },
						{ label: '导航、语义地图与可通行性数据', slug: 'guides/navigation-traversability-data' },
						{ label: '机器人安全与鲁棒性数据', slug: 'guides/robot-safety-robustness-data' },
						{ label: '具身数据质量与基准评估', slug: 'guides/embodied-evaluation-data-quality' },
						{ label: '奖励、价值函数与反馈数据', slug: 'guides/reward-value-feedback-data' },
						{ label: '轨迹规划、控制与物理约束数据', slug: 'guides/trajectory-control-constraint-data' },
						{ label: '特定行业具身数据设计', slug: 'guides/domain-specific-embodied-data' },
						{ label: '多机器人协作与共享状态数据', slug: 'guides/multi-robot-coordination-data' },
						{ label: '机器人持续学习与经验保留数据', slug: 'guides/continual-robot-learning-data' },
						{ label: '个性化偏好与机器人操作数据', slug: 'guides/personalized-preference-data' },
					],
				},
				{
					label: '参考',
					collapsed: true,
					items: [
						{ label: '论文库与月度目录', slug: 'reference/paper-library' },
						{ label: '2026 年 9 月论文知识点索引', slug: 'reference/2026-09-paper-knowledge-map' },
						{ label: '2026 年 10 月论文知识点索引', slug: 'reference/2026-10-paper-knowledge-map' },
						{ label: '2026 年 11 月论文总结', slug: 'reference/2026-11-paper-knowledge-map' },
						{ label: 'Hugging Face 具身世界模型快照（2026-11）', slug: 'reference/hf-embodied-world-model-snapshot' },
						{ label: '具身智能数据术语表', slug: 'reference/terms' },
					],
				},
			],
		}),
	],
});
