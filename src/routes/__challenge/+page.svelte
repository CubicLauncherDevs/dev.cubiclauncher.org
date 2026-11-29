<script lang="ts">
	import { onMount } from 'svelte';
	import PowWorker from './pow.worker?worker';

	interface WorkerReply {
		type: 'progress' | 'solved' | 'error';
		attempts?: number;
		nonce?: string;
		message?: string;
	}

	let { data } = $props();

	let status = $state<'solving' | 'verifying' | 'success' | 'error'>('solving');
	let progress = $state(0);
	let attempts = $state(0);
	let errorMessage = $state('');

	let expected = $derived(Math.pow(16, data.difficulty) / 2);

	function solve() {
		status = 'solving';
		progress = 0;
		attempts = 0;
		errorMessage = '';

		const worker = new PowWorker();

		worker.onmessage = async (event: MessageEvent<WorkerReply>) => {
			const message = event.data;

			if (message.type === 'progress') {
				attempts = message.attempts ?? attempts;
				progress = Math.min(99, Math.round((attempts / expected) * 100));
				return;
			}

			if (message.type === 'solved') {
				worker.terminate();
				status = 'verifying';
				progress = 100;

				try {
					const response = await fetch('/__challenge/verify', {
						method: 'POST',
						headers: { 'content-type': 'application/json' },
						credentials: 'same-origin',
						body: JSON.stringify({ token: data.token, nonce: message.nonce })
					});
					const result = await response.json();

					if (!response.ok || !result.ok) {
						throw new Error(result?.reason || 'verify-failed');
					}

					status = 'success';
					setTimeout(() => window.location.replace(data.next), 350);
				} catch (error) {
					status = 'error';
					errorMessage = error instanceof Error ? error.message : data.strings.error;
				}
				return;
			}

			if (message.type === 'error') {
				worker.terminate();
				status = 'error';
				errorMessage = message.message || data.strings.error;
			}
		};

		worker.onerror = (event) => {
			worker.terminate();
			status = 'error';
			errorMessage = event.message || data.strings.error;
		};

		worker.postMessage({ challenge: data.challenge, difficulty: data.difficulty });
	}

	onMount(() => {
		solve();
	});
</script>

<svelte:head>
	<title>{data.strings.title} — CubicLauncher Docs</title>
	<meta name="robots" content="noindex" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Podkova:wght@500;700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<main class="challenge">
	<div class="inner">
		<h1>{data.strings.subtitle}</h1>

		<img
			class="mascot"
			class:success={status === 'success'}
			class:error={status === 'error'}
			src="/rei.png"
			alt=""
			width="512"
			height="512"
			decoding="async"
		/>

		<p class="status">
			{#if status === 'solving'}
				{data.strings.progress}
			{:else if status === 'verifying'}
				{data.strings.verifying}
			{:else if status === 'success'}
				{data.strings.success}
			{:else}
				{data.strings.error}
			{/if}
		</p>

		{#if status === 'solving'}
			<p class="meta">{attempts.toLocaleString()} {data.strings.attempts}</p>
		{:else if status === 'error'}
			<p class="error">{errorMessage}</p>
			<button type="button" onclick={solve}>{data.strings.retry}</button>
		{/if}

		<div
			class="progress"
			role="progressbar"
			aria-valuemin="0"
			aria-valuemax="100"
			aria-valuenow={Math.round(progress)}
			aria-label={data.strings.progress}
		>
			<div class="bar" style={`width: ${progress}%`}></div>
		</div>

		<p class="explanation">{data.strings.why}</p>
	</div>

	<footer>
		<p>
			{data.strings.brand} ·
			<a href="https://github.com/TecharoHQ/anubis" target="_blank" rel="noopener noreferrer">
				{data.strings.inspiredBy}
			</a>
		</p>
	</footer>

	<noscript>
		<p class="noscript">{data.strings.noscript}</p>
	</noscript>
</main>

<style>
	.challenge {
		--ch-bg: #f9f5d7;
		--ch-fg: #1d2021;
		--ch-muted: #655c54;
		--ch-accent: #b16286;

		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 2rem 1rem;
		text-align: center;
		background: var(--ch-bg);
		color: var(--ch-fg);
	}

	:global(html[data-theme='dark']) .challenge {
		--ch-bg: #1d2021;
		--ch-fg: #f9f5d7;
		--ch-muted: #bdae93;
	}

	.inner {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 100%;
		max-width: 42rem;
	}

	h1 {
		margin: 0 0 1.25rem;
		font-family: 'Podkova', Georgia, 'Times New Roman', serif;
		font-size: clamp(1.75rem, 5vw, 2.75rem);
		font-weight: 700;
		line-height: 1.15;
		letter-spacing: -0.01em;
		color: var(--ch-fg);
	}

	.mascot {
		width: min(256px, 68vw);
		height: auto;
		margin-bottom: 1rem;
		transition: transform 0.3s ease, filter 0.3s ease;
		animation: breathe 4s ease-in-out infinite;
	}

	.mascot.success {
		animation: happy 0.55s ease;
	}

	.mascot.error {
		filter: grayscale(0.35) brightness(0.92);
		animation: none;
	}

	.status {
		margin: 0;
		font-size: 1.05rem;
		color: var(--ch-fg);
	}

	.meta {
		margin: 0.35rem 0 0;
		font-size: 0.75rem;
		color: var(--ch-muted);
		font-variant-numeric: tabular-nums;
	}

	.error {
		margin: 0.5rem 0 0;
		font-size: 0.85rem;
		color: var(--ch-accent);
	}

	button {
		margin-top: 0.85rem;
		padding: 0.5rem 1.1rem;
		font: inherit;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--ch-bg);
		background: var(--ch-accent);
		border: 0;
		border-radius: 0.5rem;
		cursor: pointer;
		transition: filter 0.15s ease;
	}

	button:hover {
		filter: brightness(1.08);
	}

	.progress {
		width: min(20rem, 90%);
		height: 2rem;
		margin: 1rem 0 2rem;
		border-radius: 1rem;
		overflow: hidden;
		outline: var(--ch-accent) solid 4px;
		outline-offset: 2px;
		background: transparent;
	}

	.bar {
		height: 100%;
		width: 0;
		background: var(--ch-accent);
		transition: width 0.25s ease-in;
	}

	.explanation {
		max-width: 38ch;
		margin: 0;
		font-size: 0.9rem;
		line-height: 1.55;
		color: var(--ch-muted);
	}

	footer {
		margin-top: 2rem;
		font-size: 0.75rem;
		line-height: 1.6;
		color: var(--ch-muted);
	}

	footer p {
		margin: 0;
	}

	footer a {
		color: var(--ch-accent);
		text-decoration: none;
	}

	footer a:hover {
		text-decoration: underline;
	}

	.noscript {
		max-width: 32ch;
		margin-top: 1rem;
		font-size: 0.85rem;
		color: var(--ch-accent);
	}

	@keyframes breathe {
		0%,
		100% {
			transform: translateY(0) scale(1);
		}
		50% {
			transform: translateY(-4px) scale(1.01);
		}
	}

	@keyframes happy {
		0% {
			transform: scale(1);
		}
		35% {
			transform: scale(1.06) rotate(-2deg);
		}
		70% {
			transform: scale(0.98) rotate(1deg);
		}
		100% {
			transform: scale(1);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.mascot {
			animation: none;
		}

		.mascot.success {
			animation: none;
		}

		.bar {
			transition: none;
		}
	}
</style>
