import { State } from "./state.js";

export function commandHelp(state: State) {
    console.log("Welcome to the Pokedex!\nUsage:\n\n");
    for (const commandName in state.commands) {
        const command = state.commands[commandName];
        console.log(`${command.name}: ${command.description}`);
    }
    console.log("\n");
};