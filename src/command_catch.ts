import type { State } from "./state.js";

export async function commandCatch(state: State, args: string[]): Promise<void> {
    if (args.length !== 1) {
        console.error("Usage: catch <pokemon-name>");
        return;
    }
    const pokemonName = args[0];
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    try {
        const pokemonData = await state.pokeAPI.fetchPokemon(pokemonName);
        // scale catch chance by base_experience,
        // where a hiigher base_experience is harder to catch
        const catchChance = Math.max(0.1, 1 - pokemonData.base_experience / 500);
        const finalCaught = Math.random() < catchChance;
        if (finalCaught) {
            state.pokedex[pokemonData.name] = pokemonData;
            console.log(`${pokemonData.name} was caught!`);
            console.log("You may now inspect it with the inspect command.");
        } else {
            console.log(`${pokemonData.name} escaped!`);
        }
    } catch (error) {
        console.error(`Error fetching pokemon: ${(error as Error).message}`);
    }
};