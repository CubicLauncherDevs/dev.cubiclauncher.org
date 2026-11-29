import type { Handle } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { isAllowedPath, isAllowedUserAgent, isVerifiedBot } from '$lib/server/challenge-policy';
import { SESSION_COOKIE, verifySession } from '$lib/server/pow';

const DEV_SECRET = 'cubiclauncher-dev-challenge-secret';

function resolveSecret(platform: App.Platform | undefined): string | null {
	const secret = platform?.env?.CHALLENGE_SECRET;
	if (secret && secret.length >= 16) return secret;
	return dev ? DEV_SECRET : null;
}

function applySecurityHeaders(response: Response): Response {
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	response.headers.set('X-Frame-Options', 'SAMEORIGIN');
	response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
	return response;
}

export const handle: Handle = async ({ event, resolve }) => {
	const { request, url } = event;

	if (request.method !== 'GET' && request.method !== 'HEAD') {
		return applySecurityHeaders(await resolve(event));
	}

	const secret = resolveSecret(event.platform);
	if (!secret) {
		return applySecurityHeaders(
			new Response('CHALLENGE_SECRET no configurado', {
				status: 500,
				headers: {
					'content-type': 'text/plain; charset=utf-8',
					'cache-control': 'no-store'
				}
			})
		);
	}

	let clientIp = 'unknown';
	try {
		clientIp = event.getClientAddress();
	} catch {
		// Sin IP disponible (por ejemplo en desarrollo): la sesión sigue siendo válida.
	}

	const session = event.cookies.get(SESSION_COOKIE);
	const allowed =
		isAllowedPath(url.pathname) ||
		isAllowedUserAgent(request.headers.get('user-agent')) ||
		isVerifiedBot(event.platform) ||
		(session ? await verifySession(secret, session, clientIp) : false);

	if (allowed) {
		const response = await resolve(event);
		response.headers.set('Cache-Control', 'no-store');
		return applySecurityHeaders(response);
	}

	const next = `${url.pathname}${url.search}`;
	return applySecurityHeaders(
		new Response(null, {
			status: 302,
			headers: {
				location: `/__challenge?next=${encodeURIComponent(next)}`,
				'cache-control': 'no-store',
				'x-robots-tag': 'noindex'
			}
		})
	);
};
