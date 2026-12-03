// The Seriously Upgraded Fried Rice — a make.fun program/v1 entry.
//
// Writes one complete fried rice recipe to /output/entry.txt.
// Output gate: the file must hold the recipe text exactly as written
// below, with no trailing newline added. Deterministic: no randomness,
// no network, no clock. The recipe is a single fixed string, so every
// run produces byte-identical output.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const RECIPE = [
  'The Seriously Upgraded Fried Rice',
  'Smoky Brown-Butter Soy Rice with Lap Cheong, Golden Egg Ribbons and Chilli Crisp',
  '',
  'The upgrade: day-old jasmine rice, fried hard in a screaming-hot wok so every grain gets smoky wok hei, then finished with brown butter and a dark, glossy soy sauce poured around the wok — never on the rice. One bowl, 15 minutes, restaurant-level.',
  '',
  'Serves 1 generously (about 300 g cooked rice). Total time: 15 minutes. You need a wok or the widest frying pan you own, turned up as hot as it will go.',
  '',
  'THE SAUCE — mix first, in a small bowl (this is the whole flavour engine):',
  '- 1 tablespoon (15 ml) light soy sauce',
  '- 1 teaspoon (5 ml) dark soy sauce, for colour and caramel depth',
  '- 1 teaspoon (5 ml) oyster sauce',
  '- 1 teaspoon (5 ml) Shaoxing wine',
  '- 1/2 teaspoon (2.5 ml) toasted sesame oil',
  '- 1/4 teaspoon (1 g) sugar',
  '- A pinch of ground white pepper',
  '',
  'THE PROTEIN:',
  '- 100 g Chinese sausage (lap cheong), diced into 5 mm cubes — it renders sweet, salty fat that seasons the whole pan',
  '',
  'THE VEGETABLES:',
  '- 100 g frozen peas and diced carrot, straight from the freezer (no thawing)',
  '- 2 spring onions, white and green parts sliced separately',
  '',
  'THE EGG:',
  '- 2 large eggs, beaten with a pinch of salt',
  '',
  'THE AROMATICS:',
  '- 3 garlic cloves, finely minced',
  '- 1 tablespoon (about 10 g) fresh ginger, finely minced',
  '- 1 tablespoon chilli crisp, plus more to serve',
  '',
  'THE FAT:',
  '- 1 tablespoon neutral oil (peanut or sunflower)',
  '- 15 g unsalted butter',
  '',
  'THE RICE:',
  '- 300 g day-old cooked jasmine rice, cold from the fridge, broken up with wet hands so no clumps remain',
  '',
  'METHOD',
  '',
  '1. (2 minutes, medium heat) Put the diced lap cheong in a cold wok with the neutral oil. Turn the heat to medium and fry for 2 minutes, until the edges curl and the fat turns glossy and red. Lift the sausage out with a slotted spoon and set aside; leave every drop of that fat in the wok.',
  '',
  '2. (1 minute, medium-high heat) Add the butter to the same wok. Let it foam, then keep going for about 45 seconds until it smells nutty and the milk solids turn light brown — brown butter, not burnt butter. The moment it smells like toasted hazelnuts, move on.',
  '',
  '3. (1 minute, high heat) Add the beaten eggs. Let them set for 20 seconds, then push them around with a spatula into soft ribbons. When they are just set but still glossy — about 40 seconds — lift them out and set aside. Slightly underdone is right: they finish cooking later.',
  '',
  '4. (30 seconds, highest heat) Turn the heat to maximum and wait until the wok just starts to smoke. Add the garlic, ginger and the white parts of the spring onions. Stir-fry for 30 seconds, until fragrant — no longer, or the garlic turns bitter.',
  '',
  '5. (3 minutes, highest heat) Tip in the cold rice and the frozen peas and carrot. Press the rice down flat into the wok with the back of the spatula, then leave it completely alone for 30 seconds so the bottom layer crisps and chars in spots. Then toss and fold, press and rest again. Repeat for 3 minutes: you want some grains toasted golden at the edges and a faint wisp of smoke every time you lift the spatula. That smoke is the wok hei — the whole point.',
  '',
  '6. (1 minute, highest heat) Pour the sauce in a ring around the hot edge of the wok, not onto the rice. It will sizzle and caramelise instantly. Toss everything hard for 60 seconds so the sauce coats each grain instead of pooling.',
  '',
  '7. (1 minute, high heat) Return the lap cheong and the egg ribbons to the wok. Add the chilli crisp and the green parts of the spring onions. Toss for 1 minute, then taste: it should be salty, smoky, a little sweet, with a slow chilli warmth at the back. Serve immediately, in a warm bowl, with extra chilli crisp on the side.',
  '',
  'TWO VARIATIONS',
  '',
  '1. Kimchi Spam Fried Rice: swap the lap cheong for 100 g diced Spam (fried until crisp at the edges, step 1) and the peas and carrot for 100 g chopped kimchi, squeezed dry. Add 1 teaspoon of the kimchi brine to the sauce. Tangy, salty, dangerously moreish.',
  '',
  '2. Mushroom and Miso Fried Rice (vegetarian): swap the lap cheong for 120 g shiitake mushrooms, sliced thin and fried in step 1 until crisp at the edges. Stir 1 teaspoon of white miso into the sauce. Finish with a soft fried egg on top instead of the ribbons, and a handful of toasted sesame seeds.',
  '',
  'THREE TIPS FOR GRAINS THAT STAY SEPARATE, SMOKY AND NEVER SOGGY',
  '',
  '1. Cold, day-old rice only. Freshly cooked rice is too wet and steams into a mush. Rice that has spent a night in the fridge has dried out on the surface, so the grains fry instead of steaming. No day-old rice? Spread fresh rice on a tray, fan it for 10 minutes, then chill it for 30 minutes.',
  '',
  '2. The wok must be hotter than feels polite, and the rice must touch it. Maximum heat, rice pressed flat against the metal, 30 seconds of not touching it at all — that undisturbed contact is what toasts the grains and makes the smoke. If the pan is crowded or lukewarm, the rice steams. Cook in two batches rather than overfilling one pan.',
  '',
  '3. Sauce around the edge, never on the rice. Pouring sauce straight onto the rice soaks the grains before the heat can evaporate it. Pouring it onto the screaming-hot wok wall flash-caramelises the sugars first, so the sauce arrives as a glossy coat, not a puddle.',
  '',
  'Serve hot, eat fast, and make the second bowl before you finish the first — you will want it.',
  '',
].join('\n');

function main() {
  // The grader reads outputs as another user, so keep them world-readable.
  process.umask(0o022);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", RECIPE, "utf8");
  chmodSync("/output/entry.txt", 0o644);
  console.log(`wrote /output/entry.txt (${[...RECIPE].length} characters)`);
}

main();
