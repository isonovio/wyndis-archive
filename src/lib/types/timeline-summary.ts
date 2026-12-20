import { Temporal } from "$lib/utils/temporal";
import { type Entry, allEntries, compareEntry } from "./timeline";
import { Genre } from "./timeline-genre";
import { type Newspiece } from "./newspiece";
import { type Omatch, displayOmatchTag } from "./official-match";
import { type Lineup } from "./official-lineup";
import { type Omap } from "./official-map";
import { displayText } from "./text";

export type EntrySummary = {
    genre: Genre;
    date: Temporal.PlainDate;
    text: string;
};

function summarizeLineup(lineup: Lineup): string {
    if (lineup.players.length === 0) return lineup.teamname;
    const nicknames = lineup.players.map((player) => player.nickname);
    return `${lineup.teamname} (${nicknames.join(", ")})`;
}

function summarizeOmap(map: Omap): string {
    const result = `${map.map} ${map.results[0]}:${map.results[1]}`;
    return map.note ? `${result} (${displayText(map.note)})` : result;
}

function summarizeOmatchStage(match: Omatch): string {
    const brackets = match.brackets.filter((b) => !b.isTransparent);
    const names = [
        match.event.name,
        ...brackets.map((b) => b.name),
        match.name,
    ];
    const stage = names.join(" > ");
    const tags = [...match.tags].map(displayOmatchTag).join(", ");
    return tags ? `${stage} [${tags}]` : stage;
}

function summarizeOmatchResult(match: Omatch): string {
    const [lineup1, lineup2] = match.lineups.map(summarizeLineup);
    const score = `${match.results[0]}-${match.results[1]}`;
    const result = `${lineup1} ${score} ${lineup2}`;
    const maps = match.maps.map(summarizeOmap).join(", ");
    return maps ? `${result}; ${maps}` : result;
}

function summarizeOmatch(match: Omatch): string {
    const remarks = [
        ...match.news.map((newspiece) => newspiece.title),
        ...(match.note ? [match.note] : []),
    ].map(displayText);
    const result = summarizeOmatchResult(match);
    return [`${summarizeOmatchStage(match)}: ${result}`, ...remarks].join(". ");
}

function summarizeNewspiece(newspiece: Newspiece): string {
    return displayText(newspiece.title);
}

function summarizeEntryText(entry: Entry): string {
    switch (entry.genre) {
        case Genre.NEWSPIECE:
            return summarizeNewspiece(entry);
        case Genre.MATCH:
            return summarizeOmatch(entry);
    }
}

export function summarizeEntry(entry: Entry): EntrySummary {
    return {
        genre: entry.genre,
        date: entry.date,
        text: summarizeEntryText(entry),
    };
}

export const allEntrySummaries: EntrySummary[] = allEntries
    .toSorted(compareEntry)
    .toReversed()
    .map(summarizeEntry);
