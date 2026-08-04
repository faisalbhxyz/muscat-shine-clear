import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
	...defineCloudflareConfig(),
	// Avoid recursion when package.json "build" runs opennextjs-cloudflare build
	buildCommand: "npx next build",
};
