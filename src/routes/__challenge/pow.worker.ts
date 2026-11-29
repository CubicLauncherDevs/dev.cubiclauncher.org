interface StartMessage {
	challenge: string;
	difficulty: number;
}

interface WorkerScope {
	onmessage: ((event: MessageEvent<StartMessage>) => void) | null;
	postMessage: (message: unknown) => void;
}

const scope = self as unknown as WorkerScope;

scope.onmessage = (event) => {
	const { challenge, difficulty } = event.data;

	if (!challenge || !Number.isInteger(difficulty) || difficulty < 1) {
		scope.postMessage({ type: 'error', message: 'invalid-challenge' });
		return;
	}

	void solve(challenge, difficulty);
};

async function solve(challenge: string, difficulty: number) {
	const target = '0'.repeat(difficulty);
	const encoder = new TextEncoder();
	let nonce = 0;
	let reported = 0;

	while (true) {
		const digest = await crypto.subtle.digest('SHA-256', encoder.encode(`${challenge}${nonce}`));
		const hash = toHex(new Uint8Array(digest));

		if (hash.startsWith(target)) {
			scope.postMessage({ type: 'solved', nonce: String(nonce) });
			return;
		}

		nonce++;
		if (nonce - reported >= 2000) {
			reported = nonce;
			scope.postMessage({ type: 'progress', attempts: nonce });
		}
	}
}

function toHex(bytes: Uint8Array): string {
	let output = '';
	for (const byte of bytes) output += byte.toString(16).padStart(2, '0');
	return output;
}
