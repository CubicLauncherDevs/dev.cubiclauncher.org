import { dev } from '$app/environment';
import { json } from '@sveltejs/kit';
import {
	SESSION_COOKIE,
	SESSION_TTL_SECONDS,
	createSession,
	verifyChallenge
} from '$lib/server/pow';
import type { RequestHandler } from './$types';

const DEV_SECRET = 'cubiclauncher-dev-challenge-secret';

function resolveSecret(platform: App.Platform | undefined): string {
	const secret = platform?.env?.CHALLENGE_SECRET;
	if (secret && secret.length >= 16) return secret;
	if (dev) return DEV_SECRET;
	throw new Error('CHALLENGE_SECRET no configurado');
}

export const POST: RequestHandler = async ({ request, cookies, platform, getClientAddress }) => {
	const secret = resolveSecret(platform);

	let body: { token?: unknown; nonce?: unknown };
	try {
		body = await request.json();
	} catch {
		return json({ ok: false, reason: 'invalid-body' }, { status: 400 });
	}

	if (typeof body.token !== 'string' || typeof body.nonce !== 'string') {
		return json({ ok: false, reason: 'invalid-body' }, { status: 400 });
	}

	const result = await verifyChallenge(secret, body.token, body.nonce);
	if (!result.ok) {
		return json({ ok: false, reason: result.reason }, { status: 400 });
	}

	let clientIp = 'unknown';
	try {
		clientIp = getClientAddress();
	} catch {
		// Sin IP disponible: la cookie sigue siendo válida.
	}

	const session = await createSession(secret, clientIp);
	cookies.set(SESSION_COOKIE, session, {
		path: '/',
		httpOnly: true,
		secure: !dev,
		sameSite: 'lax',
		maxAge: SESSION_TTL_SECONDS
	});

	return json({ ok: true }, { headers: { 'cache-control': 'no-store' } });
};
