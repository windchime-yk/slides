import { getDeckFromArgs, slidev } from "./lib.ts";

const deck = getDeckFromArgs("pnpm dev <slug>");
slidev([deck.entry, "--open"]);
