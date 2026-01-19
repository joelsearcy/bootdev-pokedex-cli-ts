import { State } from "./state.js";

export async function commandPokedex(state: State, args: string[]): Promise<void> {
    const caughtPokemonNames = Object.keys(state.pokedex);
    console.log("Your Pokedex:");
    for (const name of caughtPokemonNames) {
        console.log(`- ${name}`);
    }
}