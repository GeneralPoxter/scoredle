import { defineGame, normalizeText, type ParsedScore } from './utils';

export const catfishingGame = defineGame({
    id: 'catfishing',
    displayName: 'Catfishing',
    formatScore: (storedScore) => `${Math.round(storedScore * 5) / 10}/10`,
    parseScores: (content) => {
        if (typeof content !== 'string' || !content.trim()) return [];

        const text = normalizeText(content);

        const pattern =
            /\bcatfishing(?:\.net)?\b[^\n#]*\n?\s*#(\d+)\s*[-–—−]\s*(\d+(?:\.5)?)\s*\/\s*(\d+)/gi;

        const results: ParsedScore[] = [];

        for (const match of text.matchAll(pattern)) {
            const puzzleId = match[1];
            const score = Number(match[2]);
            const maxScore = Number(match[3]);

            if (Number.isNaN(score) || Number.isNaN(maxScore) || score > maxScore) {
                continue;
            }

            results.push({ puzzleId, score: Math.round(score * 2) });
        }

        return results;
    },
});
