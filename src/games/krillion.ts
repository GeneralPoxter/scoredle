import { defineGame, normalizeText, type ParsedScore } from './utils';

export const krillionGame = defineGame({
    id: 'krillion',
    displayName: 'Krillion',
    formatScore: (score) => `${Math.round(score)}m`,
    parseScores: (content) => {
        if (!content.trim()) return [];

        const text = normalizeText(content);

        const pattern =
            /\bkrillion\b[^\n#]*#(\d+)(?:(?!#\d+)[\s\S])*?(?:^[ \t]*(\d+)[ \t]*$|[-–—−:]\s*(\d+)[ \t]*$)/gim;

        const results: ParsedScore[] = [];

        for (const match of text.matchAll(pattern)) {
            const puzzleId = match[1];
            const score = Number(match[2] ?? match[3]);
            if (Number.isNaN(score)) continue;

            results.push({ puzzleId, score });
        }

        return results;
    },
});
