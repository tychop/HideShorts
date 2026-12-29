// Open any Short in the normal player instead.
function redirect(url) {
	const match = new URL(url, location.origin).pathname.match(/^\/shorts\/([\w-]+)/);
	if (match) location.replace(`/watch?v=${match[1]}`);
}

// Filter chips and section headers have no reliable Shorts attribute, so match them by label.
function hideIfShorts(element, label) {
	// YouTube reuses elements, so also restore ones that are no longer Shorts.
	const display = label?.textContent.trim() === "Shorts" ? "none" : "";
	if (element.style.display !== display) element.style.display = display;
}

function hideLabelled() {
	for (const chip of document.querySelectorAll("yt-chip-cloud-chip-renderer")) {
		hideIfShorts(chip, chip);
	}
	for (const section of document.querySelectorAll("ytd-rich-section-renderer")) {
		hideIfShorts(section, section.querySelector("#title, h2"));
	}
}

redirect(location.href);
// YouTube is a single page app: catch in-page navigation too.
document.addEventListener("yt-navigate-finish", () => redirect(location.href));
window.addEventListener("popstate", () => redirect(location.href));

let scheduled = false;
new MutationObserver(() => {
	if (scheduled) return;
	scheduled = true;
	requestAnimationFrame(() => {
		scheduled = false;
		hideLabelled();
	});
}).observe(document, { childList: true, subtree: true });
