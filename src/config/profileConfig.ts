import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "assets/images/profile/avatar.webp", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "Jasenon",
	bio: "记录日常、收藏与创作，也有属于自己的小小心事。",
	links: [
		{
			name: "Bilibili",
			icon: "fa7-brands:bilibili", // Visit https://icones.js.org/ for icon codes
			// You will need to install the corresponding icon set if it's not already included
			// `pnpm add @iconify-json/<icon-set-name>`
			url: "https://space.bilibili.com/3493103795178037",
		},
		{
			name: "邮箱",
			icon: "fa7-regular:address-card",
			url: "mailto:jincai395@gmail.com",
		},
	],
});
