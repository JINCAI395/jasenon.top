/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "galaxy-christmas-tree",
		title: "星河粒子圣诞树",
		summary:
			"基于 Three.js 与 MediaPipe Hands 的互动 3D 星河粒子圣诞树，融合螺旋生长动画、多主题切换与手势交互。",
		category: "theme",
		phase: "shipped",
		technologies: ["Three.js", "MediaPipe", "Vite", "TypeScript"],
		icon: "material-symbols:star-outline-rounded",
		cover: "/assets/images/profile/earth.webp",
		coverAlt: "星河粒子圣诞树封面",
		featured: true,
		repository: "https://github.com/zwxll/galaxy-christmas-tree",
		year: "2026",
	},
	{
		key: "galaxy-birthday-cake",
		title: "星河生日蛋糕",
		summary:
			"同系列的互动 3D 星河生日蛋糕，同样基于 Three.js 构建粒子与光效。",
		category: "theme",
		phase: "shipped",
		technologies: ["Three.js", "JavaScript"],
		icon: "material-symbols:cake-outline-rounded",
		repository: "https://github.com/zwxll/galaxy-birthday-cake",
		year: "2026",
	},
	{
		key: "travel-memory-tree",
		title: "旅行记忆树",
		summary:
			"把旅行中的照片与回忆组织成树状结构的互动站点，记录走过的路。",
		category: "theme",
		phase: "shipped",
		technologies: ["JavaScript", "Three.js"],
		icon: "material-symbols:travel-explore-rounded",
		repository: "https://github.com/zwxll/travel-memory-tree",
		year: "2026",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
