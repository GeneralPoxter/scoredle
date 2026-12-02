import { defineGame, normalizeText, type ParsedScore } from './utils';

export const chainleGame = defineGame({
    id: 'chainle',
    displayName: 'Chainle',
    formatScore: (score) => Math.round(score).toLocaleString('en-US'),
    parseScores: (content) => {
        if (!content.trim()) return [];

        const text = normalizeText(content);

        const pattern = /\bchainle\b[^\n#]*#(\d+)\s*[·•\-–—−:]?\s*(\d{1,3}(?:,\d{3})+|\d+)/gi;

        const results: ParsedScore[] = [];

        for (const match of text.matchAll(pattern)) {
            const puzzleId = match[1];
            const score = Number(match[2].replace(/,/g, ''));

            if (Number.isNaN(score)) continue;

            results.push({ puzzleId, score });
        }

        return results;
    },
});
