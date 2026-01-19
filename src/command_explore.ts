import type { State } from "./state.js";

export async function commandExplore(state: State, args: string[]): Promise<void> {
    if (args.length !== 1) {
        console.error("Usage: explore <location-name>");
        return;
    }
    const locationName = args[0];
    try {
        const locationData = await state.pokeAPI.fetchLocation(locationName);
        console.log(`Exploring ${locationData.name}:`);
        display(locationData.pokemon_encounters.map(encounter => encounter.pokemon));
    } catch (error) {
        console.error(`Error fetching locations: ${(error as Error).message}`);
    }
};

function display(pokemons: Array<{ name: string; url: string }>): void {
    console.log("Found Pokemon:");
    for (const pokemon of pokemons) {
        console.log(`- ${pokemon.name}`);
    }
}