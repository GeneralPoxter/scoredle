import { defineGame, normalizeText, type ParsedScore } from './utils';

export const fermiGame = defineGame({
    id: 'fermi',
    displayName: 'Fermi',
    sortDirection: -1,
    formatScore: (score) => `${(score / 100).toFixed(2)}×`,
    parseScores: (content) => {
        if (!content.trim()) return [];

        const text = normalizeText(content);

        const pattern =
            /\bfermi(?:\.gg)?\b[^\n\d]*(?:no\.?\s*|#)(\d+)(?:(?!\bfermi\b)[\s\S])*?(\d+(?:\.\d+)?)\s*[×x]\s*score/gi;

        const results: ParsedScore[] = [];

        for (const match of text.matchAll(pattern)) {
            const puzzleId = match[1];
            const score = Number(match[2]);

            if (Number.isNaN(score)) continue;

            results.push({ puzzleId, score: Math.round(score * 100) });
        }

        return results;
    },
});
