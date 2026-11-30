import type { Handle } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { isAllowedPath, isAllowedUserAgent, isVerifiedBot } from '$lib/server/challenge-policy';
import { challengeStrings, detectChallengeLocale } from '$lib/server/challenge-i18n';
import { SESSION_COOKIE, createChallenge, verifySession } from '$lib/server/pow';

const DEV_SECRET = 'cubiclauncher-dev-challenge-secret';

function escapeHtml(text: string): string {
	return text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#039;');
}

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

	// Navegación con barra final (/docs/): SvelteKit responde 308 y el navegador
	// vuelve a pedir la URL. Si redirigiéramos antes, `next=/docs/` entraba en
	// un bucle de challenge → URL con barra → challenge…
	if (url.pathname !== '/' && url.pathname.endsWith('/')) {
		return applySecurityHeaders(
			new Response(null, {
				status: 308,
				headers: { location: `${url.pathname.replace(/\/+$/, '')}${url.search}` }
			})
		);
	}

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

	// El challenge se arma aquí, sin pasar por SvelteKit: así la respuesta es
	// autocontenida (token, locale y textos) y el navegador no puede cachear el
	// 302 de /docs. Si se usara /__challenge/__data.json, el reto se rompería.
	const challenge = await createChallenge(secret);
	const locale = detectChallengeLocale(request.headers.get('accept-language'));
	const payload = JSON.stringify({
		...challenge,
		next: `${url.pathname}${url.search}`,
		locale,
		strings: challengeStrings(locale)
	})
		.replace(/</g, '\\u003c')
		.replace(/\u2028/g, '\\u2028')
		.replace(/\u2029/g, '\\u2029');

	const html = `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>${escapeHtml(challengeStrings(locale).title)} — CubicLauncher Docs</title>
<link rel="icon" href="/favicon.png" />
<style>
body{margin:0;min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;padding:2rem 1rem;box-sizing:border-box;text-align:center;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:#f9f5d7;color:#1d2021}
@media (prefers-color-scheme:dark){body{background:#1d2021;color:#f9f5d7}}
h1{margin:0;font-size:clamp(1.5rem,4vw,2.25rem)}
img{width:min(192px,60vw);height:auto;animation:pulse 1.5s ease-in-out infinite}
p{margin:0;font-size:1rem}
#detail,#retry{display:none;font-size:.85rem;max-width:38ch;line-height:1.5;opacity:.8}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
</style>
</head>
<body>
<h1>${escapeHtml(challengeStrings(locale).subtitle)}</h1>
<img src="/rei.png" alt="" width="512" height="512" decoding="async" />
<p id="status">${escapeHtml(challengeStrings(locale).progress)}</p>
<p id="detail"></p>
<p id="retry">${escapeHtml(challengeStrings(locale).error)}</p>
<noscript><p>${escapeHtml(challengeStrings(locale).noscript)}</p></noscript>
<script type="application/json" id="pow-data">${payload}</script>
<script>
(function () {
  var data = JSON.parse(document.getElementById('pow-data').textContent);
  var statusEl = document.getElementById('status');
  var detailEl = document.getElementById('detail');
  var retryEl = document.getElementById('retry');
  var worker = null;
  var running = false;

  function show(text) { statusEl.textContent = text; }

  function fail(reason) {
    running = false;
    show(data.strings.error);
    if (reason) { detailEl.textContent = reason; detailEl.style.display = 'block'; }
    retryEl.style.display = 'block';
  }

  function verify(nonce) {
    show(data.strings.verifying);
    return fetch('/__challenge/verify', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ token: data.token, nonce: nonce })
    }).then(function (response) { return response.json(); }).then(function (result) {
      if (!result || !result.ok) throw new Error((result && result.reason) || 'verify-failed');
      show(data.strings.success);
      setTimeout(function () { location.replace(data.next); }, 300);
    }).catch(function (error) {
      fail(error && error.message ? error.message : data.strings.error);
    });
  }

  function solve() {
    if (running) return;
    running = true;
    retryEl.style.display = 'none';
    detailEl.style.display = 'none';
    show(data.strings.progress);
    if (worker) worker.terminate();
    try { window.localStorage.removeItem('__cl_challenge'); } catch (e) {}

    try {
      worker = new Worker('/__challenge/worker.js');
    } catch (e) {
      fail(e && e.message ? e.message : data.strings.error);
      return;
    }

    worker.onmessage = function (event) {
      var message = event.data || {};
      if (message.type === 'progress') {
        statusEl.textContent = data.strings.progress + ' ' + (message.attempts || 0).toLocaleString() + ' ' + data.strings.attempts;
        return;
      }
      if (message.type === 'solved') {
        worker.terminate();
        verify(message.nonce);
        return;
      }
      if (message.type === 'error') {
        worker.terminate();
        fail(message.message || data.strings.error);
      }
    };

    worker.onerror = function (event) {
      worker.terminate();
      fail(event.message || data.strings.error);
    };

    worker.postMessage({ challenge: data.challenge, difficulty: data.difficulty });
  }

  retryEl.addEventListener('click', solve);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) solve(); });
  solve();
})();
</script>
</body>
</html>`;

	return applySecurityHeaders(
		new Response(html, {
			status: 200,
			headers: {
				'content-type': 'text/html; charset=utf-8',
				'cache-control': 'no-store',
				'x-robots-tag': 'noindex'
			}
		})
	);
};
