import type { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name");
    return;
  }

  const pokemonName = args.at(0)!;
  const pokemon = state.pokedex[pokemonName];

  if (!pokemon) {
    console.log("you have not caught that pokemon");
    return;
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  console.log("Stats:");
  for (const statEntry of pokemon.stats) {
    console.log(`  -${statEntry.stat.name}: ${statEntry.base_stat}`);
  }
  console.log("Types:");
  for (const typeEntry of pokemon.types) {
    console.log(`  - ${typeEntry.type.name}`);
  }
}
