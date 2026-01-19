import { State } from "./state";

export async function commandInspect(state: State, args: string[]): Promise<void> {
    if (args.length !== 1) {
        console.error("Usage: inspect <pokemon-name>");
        return;
    }
    const pokemonName = args[0];
    const pokemonData = state.pokedex[pokemonName];
    if (!pokemonData) {
        console.error("you have not caught that pokemon");
        return;
    }
    console.log(`Name: ${pokemonData.name}`);
    console.log(`Height: ${pokemonData.height}`);
    console.log(`Weight: ${pokemonData.weight}`);
    console.log("Stats:");
    for (const stat of pokemonData.stats) {
        console.log(`- ${stat.stat.name}: ${stat.base_stat}`);
    }
    console.log("Types:");
    for (const typeInfo of pokemonData.types) {
        console.log(`- ${typeInfo.type.name}`);
    }
}