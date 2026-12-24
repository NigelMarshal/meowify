// This file runs again on every click, so the state between two clicks is kept on globalThis.
// While the page is meowed, meowedNodes maps each changed node to its text before and after.

function replaceText(element) {
  // Add check to skip certain elements to avoid DOM chaos
  if (
    [
      "SCRIPT",
      "STYLE",
      "NOSCRIPT",
      "IFRAME",
      "OBJECT",
      "VIDEO",
      "AUDIO",
      "SVG",
      "CANVAS",
      "TEXTAREA",
      // toUpperCase: the tagName of an inline SVG is lower case
    ].includes(element.tagName.toUpperCase()) ||
    // An open draft in a rich-text editor
    element.isContentEditable
  ) {
    return;
  }

  // Iterate over all child nodes of the current element
  element.childNodes.forEach((node) => {
    // Check if the current node is a text node
    if (node.nodeType === Node.TEXT_NODE) {
      meowNode(node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      replaceText(node);
    }
  });
}

function meowNode(node) {
  const original = node.nodeValue;
  const meowed = original.replace(/\b(\w+)\b/g, (match) =>
    match === match.toLowerCase() ? "meow" : "Meow"
  );
  if (meowed !== original) {
    globalThis.meowedNodes.set(node, { original, meowed });
    node.nodeValue = meowed;
  }
}

function restoreText() {
  globalThis.meowedNodes.forEach(({ original, meowed }, node) => {
    // Keep the new text if the page changed it after the click
    if (node.nodeValue === meowed) {
      node.nodeValue = original;
    }
  });
}

if (globalThis.meowedNodes) {
  restoreText();
  globalThis.meowedNodes = null;
} else {
  globalThis.meowedNodes = new Map();
  replaceText(document.body);
}
