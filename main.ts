// "The Dirt Lane" — u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9
// One line, in the GPS's own voice: its excuse for sending the driver
// down the wrong road. Max 200 chars, no setup, no dialogue tags.

const line =
  "My map swears that lane was a shortcut — the scarecrow on duty here disagrees, and he's holding a rake.";

// Competition limit: a single line of at most 200 characters.
if (line.length > 200) {
  throw new Error(`Entry line is ${line.length} chars, over the 200-char limit.`);
}

console.log(line);
