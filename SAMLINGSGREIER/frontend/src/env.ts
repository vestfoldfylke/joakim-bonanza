import { defineEnvVars } from "@sveltejs/kit/env"

export const variables = defineEnvVars({
	PUBLIC_API_URL: {
		public: true,
		static: true,
		description: "Base URL of the backend API"
	}
})
