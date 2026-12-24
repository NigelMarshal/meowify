const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// meow-text.js is a plain script for the browser, so it is run here and not required
vm.runInThisContext(
  fs.readFileSync(path.join(__dirname, "..", "meow-text.js"), "utf8")
);

const cases = [
  ["words", "the cat sleeps", "meow meow meow"],
  ["a capital", "The BBC", "Meow Meow"],
  ["signs and spaces stay", " (hello,  world)! ", " (meow,  meow)! "],
  ["letters with accents", "café Zoë cafe\u0301", "meow Meow meow"],
  ["other alphabets", "Η γάτα, Кошка спит, 猫", "Meow meow, Meow meow, meow"],
  ["an apostrophe inside a word", "don't don’t", "meow meow"],
  ["quotes around a word", "'hello' the dogs'", "'meow' meow meow'"],
  ["numbers stay", "2024, 3.5 and 1,000", "2024, 3.5 meow 1,000"],
  ["a digit inside a word", "mp3 snake_case 10km", "meow meow 10meow"],
  ["no words", " \n 42 – ", " \n 42 – "],
];

for (const [name, text, expected] of cases) {
  test(name, () => assert.strictEqual(meowText(text), expected));
}
