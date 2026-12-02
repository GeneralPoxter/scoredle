import { defineGame, normalizeText, type ParsedScore } from './utils';

export const noillirkGame = defineGame({
    id: 'noillirk',
    displayName: 'Noillirk',
    formatScore: (score) => `${Math.round(score).toLocaleString('en-US')}m`,
    parseScores: (content) => {
        if (!content.trim()) return [];

        const text = normalizeText(content);

        const pattern =
            /\bnoillirk\b[^\n]*?(?:no\.?\s*|#)(\d+)\s*[·•\-–—−:]?\s*(\d{1,3}(?:,\d{3})+|\d+)\s*m\b/gi;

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
