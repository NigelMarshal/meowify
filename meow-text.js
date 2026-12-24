// A word starts with a letter of any language. "don't" is one word, numbers stay.
function meowText(text) {
  return text.replace(/\p{L}(?:['’]?[\p{L}\p{M}\p{N}_])*/gu, (word) =>
    word === word.toLowerCase() ? "meow" : "Meow"
  );
}
