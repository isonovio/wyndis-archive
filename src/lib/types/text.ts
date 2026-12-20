import { allPlayers } from "./player";
import { allTeams } from "./team";

export type TextToken = {
    text: string;
    isProper: boolean;
};

function properName(slug: string): string | undefined {
    return allPlayers.get(slug)?.nickname ?? allTeams.get(slug)?.name;
}

function tokenFromRaw(raw: string): TextToken {
    const name = raw.startsWith("$") ? properName(raw.slice(1)) : undefined;
    return name === undefined
        ? { text: raw, isProper: false }
        : { text: name, isProper: true };
}

export function tokenizeText(text: string): TextToken[] {
    const raws = text.match(/[\w$-]+|[^\w^$^-]+/g) ?? [];
    return raws.map(tokenFromRaw);
}

export function displayText(text: string): string {
    return tokenizeText(text)
        .map((token) => token.text)
        .join("");
}
