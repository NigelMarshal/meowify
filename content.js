// This file runs again on every click, so the state between two clicks is kept on globalThis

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
    ].includes(element.tagName)
  ) {
    return;
  }

  // Iterate over all child nodes of the current element
  element.childNodes.forEach((node) => {
    // Check if the current node is a text node
    if (node.nodeType === Node.TEXT_NODE) {
      // Store the original text if it hasn't been stored yet for toggling
      if (!node.originalText) {
        node.originalText = node.textContent;
      }
      node.textContent = !globalThis.isMeowed
        ? node.textContent.replace(/\b(\w+)\b/g, (match) =>
            match === match.toLowerCase() ? "meow" : "Meow"
          )
        : node.originalText;
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      replaceText(node);
    }
  });
}

replaceText(document.body);
globalThis.isMeowed = !globalThis.isMeowed;
