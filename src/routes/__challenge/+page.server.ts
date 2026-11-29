import { dev } from '$app/environment';
import { challengeStrings, detectChallengeLocale } from '$lib/server/challenge-i18n';
import { createChallenge } from '$lib/server/pow';
import type { PageServerLoad } from './$types';

const DEV_SECRET = 'cubiclauncher-dev-challenge-secret';

function resolveSecret(platform: App.Platform | undefined): string {
	const secret = platform?.env?.CHALLENGE_SECRET;
	if (secret && secret.length >= 16) return secret;
	if (dev) return DEV_SECRET;
	throw new Error('CHALLENGE_SECRET no configurado');
}

function safeNext(value: string | null, origin: string): string {
	if (!value || !value.startsWith('/') || value.startsWith('//')) return '/';

	try {
		const url = new URL(value, origin);
		if (url.origin !== origin) return '/';
		return `${url.pathname}${url.search}`;
	} catch {
		return '/';
	}
}

export const load: PageServerLoad = async ({ url, platform, request, setHeaders }) => {
	setHeaders({
		'cache-control': 'no-store',
		'x-robots-tag': 'noindex'
	});

	const secret = resolveSecret(platform);
	const challenge = await createChallenge(secret);
	const locale = detectChallengeLocale(request.headers.get('accept-language'));

	return {
		...challenge,
		next: safeNext(url.searchParams.get('next'), url.origin),
		locale,
		strings: challengeStrings(locale)
	};
};
