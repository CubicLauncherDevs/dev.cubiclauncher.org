declare global {
	namespace App {
		interface Platform {
			env: {
				CHALLENGE_SECRET?: string;
			};
			cf?: {
				botManagement?: {
					verifiedBot?: boolean;
				};
			};
		}
	}
}

export {};
