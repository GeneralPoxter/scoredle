import { defineGame, normalizeText, type ParsedScore } from './utils';

const MONTHS: Record<string, string> = {
    jan: '01',
    feb: '02',
    mar: '03',
    apr: '04',
    may: '05',
    jun: '06',
    jul: '07',
    aug: '08',
    sep: '09',
    oct: '10',
    nov: '11',
    dec: '12',
};

function parseDateToPuzzleId(monthStr: string, dayStr: string, yearStr: string): string | null {
    const month = MONTHS[monthStr.slice(0, 3).toLowerCase()];
    if (!month) return null;
    const day = dayStr.padStart(2, '0');
    return `${yearStr}${month}${day}`;
}

export const cluesBySamGame = defineGame({
    id: 'clues-by-sam',
    displayName: 'Clues by Sam',
    sortDirection: -1,
    formatScore: (score) => Math.round(score).toLocaleString('en-US'),
    parseScores: (content) => {
        if (!content.trim()) return [];

        const text = normalizeText(content);

        const pattern =
            /#CluesBySam\b[^\n]*?\b([A-Za-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\b[^\n]*?\bin\s+(?:less\s+than\s+(\d+)\s+minutes?|(\d+):(\d{2}))(?<grid>(?:\s*(?:[🟩🟨🟡🟠]\uFE0F?\s*){4}){5})/giu;

        const results: ParsedScore[] = [];

        for (const match of text.matchAll(pattern)) {
            const puzzleId = parseDateToPuzzleId(match[1], match[2], match[3]);
            if (!puzzleId) continue;

            const seconds = match[4]
                ? Number(match[4]) * 60
                : Number(match[5]) * 60 + Number(match[6]);

            const grid = match.groups?.grid ?? '';
            const mistakes = (grid.match(/[🟨🟡🟠]/gu) ?? []).length;

            const score = mistakes * 10_000 + seconds;
            results.push({ puzzleId, score });
        }

        return results;
    },
});
