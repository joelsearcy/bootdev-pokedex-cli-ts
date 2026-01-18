import type { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
    try {
        const locationsData = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
        state.nextLocationsURL = locationsData.next || undefined;
        state.prevLocationsURL = locationsData.previous || undefined;
        displayLocations(locationsData.results);
    } catch (error) {
        console.error(`Error fetching locations: ${(error as Error).message}`);
    }
};

export async function commandMapb(state: State): Promise<void> {
    try {
        const locationsData = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
        state.nextLocationsURL = locationsData.next || undefined;
        state.prevLocationsURL = locationsData.previous || undefined;
        displayLocations(locationsData.results);
    } catch (error) {
        console.error(`Error fetching locations: ${(error as Error).message}`);
    }
};

function displayLocations(locations: Array<{ name: string; url: string }>): void {
    for (const loc of locations) {
        console.log(`${loc.name}`);
    }
}