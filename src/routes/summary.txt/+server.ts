import { text } from "@sveltejs/kit";
import { Temporal } from "$lib/utils/temporal";
import { displayGenre } from "$lib/types/timeline-genre";
import {
    type EntrySummary,
    allEntrySummaries,
} from "$lib/types/timeline-summary";
import type { RequestHandler } from "./$types";

export const prerender = true;

function displayEntrySummary(summary: EntrySummary): string {
    return `${summary.date} ${displayGenre(summary.genre)}: ${summary.text}`;
}

export const GET: RequestHandler = () => {
    const builtOn = Temporal.Now.plainDateISO();
    const title = `Wyndis Archive, built on ${builtOn}.`;
    const guide = "One line per entry, newest first.";
    const lines = allEntrySummaries.map(displayEntrySummary);
    return text([`${title} ${guide}`, "", ...lines, ""].join("\n"));
};
