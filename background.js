chrome.action.onClicked.addListener(async (tab) => {
  try {
    // Run the content scripts on every click: the page itself remembers if it is meowed
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["meow-text.js", "content.js"],
    });
  } catch {
    // Chrome keeps extensions out of some pages (chrome://, the Web Store): show it on the icon of this tab
    chrome.action.setBadgeText({ tabId: tab.id, text: "!" });
    chrome.action.setTitle({
      tabId: tab.id,
      title: "Meowify cannot change this page",
    });
  }
});
