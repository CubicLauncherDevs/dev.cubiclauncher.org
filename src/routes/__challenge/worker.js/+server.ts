import type { RequestHandler } from './$types';

// Worker clásico (sin módulos) servido como archivo estático para no depender
// del bundle de Vite ni de soporte de ES modules en Workers del navegador.
const SOURCE = `'use strict';
var encoder = new TextEncoder();

function toHex(bytes) {
  var hex = '';
  for (var i = 0; i < bytes.length; i++) hex += (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16);
  return hex;
}

async function solve(challenge, difficulty) {
  var target = new Array(difficulty + 1).join('0');
  var prefix = encoder.encode(challenge);
  var nonce = 0;
  var reported = 0;

  for (;;) {
    var digits = encoder.encode(String(nonce));
    var input = new Uint8Array(prefix.length + digits.length);
    input.set(prefix, 0);
    input.set(digits, prefix.length);

    var hash = toHex(new Uint8Array(await crypto.subtle.digest('SHA-256', input.buffer)));
    if (hash.indexOf(target) === 0) {
      self.postMessage({ type: 'solved', nonce: String(nonce) });
      return;
    }

    nonce++;
    if (nonce - reported >= 2000) {
      reported = nonce;
      self.postMessage({ type: 'progress', attempts: nonce });
    }
  }
}

self.onmessage = function (event) {
  var data = event.data || {};
  if (typeof data.challenge !== 'string' || !data.challenge || !(data.difficulty >= 1)) {
    self.postMessage({ type: 'error', message: 'invalid-challenge' });
    return;
  }
  solve(data.challenge, data.difficulty).catch(function (error) {
    self.postMessage({ type: 'error', message: (error && error.message) || 'worker-failed' });
  });
};
`;

export const GET: RequestHandler = async () => {
	return new Response(SOURCE, {
		headers: {
			'content-type': 'text/javascript; charset=utf-8',
			'cache-control': 'public, max-age=86400'
		}
	});
};
