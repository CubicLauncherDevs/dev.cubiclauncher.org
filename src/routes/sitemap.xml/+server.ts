import { getAllPages, getDocTree } from '$lib/server/docs';
import type { RequestHandler } from './$types';

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export const GET: RequestHandler = ({ url }) => {
	const origin = url.origin;
	const locations: string[] = [];

	for (const language of getDocTree()) {
		const code = language.code;
		if (!code) continue;

		const lang = encodeURIComponent(code);
		locations.push(`${origin}/docs?lang=${lang}`);
		locations.push(`${origin}/docs/categoria?lang=${lang}`);
		locations.push(`${origin}/docs/todas?lang=${lang}`);

		for (const page of getAllPages(code)) {
			locations.push(`${origin}/docs/${page.slug}?lang=${lang}`);
		}
	}

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locations.map((location) => `  <url><loc>${escapeXml(location)}</loc></url>`).join('\n')}
</urlset>`;

	return new Response(body, {
		headers: {
			'content-type': 'application/xml; charset=utf-8',
			'cache-control': 'no-store'
		}
	});
};
