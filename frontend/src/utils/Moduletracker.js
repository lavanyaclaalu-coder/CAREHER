// Tracks which of the 4 core modules a user has visited this session.
// No real login system yet, so this uses localStorage as a simple stand-in.

const MODULES = ["skincare", "haircare", "nutrition", "mentalWellness"];
const STORAGE_KEY = "careher_visited_modules";
const POPUP_SHOWN_KEY = "careher_wellness_popup_shown";

export function markModuleVisited(moduleName) {
    if (!MODULES.includes(moduleName)) return;

    const visited = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!visited.includes(moduleName)) {
        visited.push(moduleName);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(visited));
    }
}

export function hasVisitedAllModules() {
    const visited = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return MODULES.every((m) => visited.includes(m));
}

export function hasPopupBeenShown() {
    return localStorage.getItem(POPUP_SHOWN_KEY) === "true";
}

export function markPopupShown() {
    localStorage.setItem(POPUP_SHOWN_KEY, "true");
}

// Optional: call this to reset everything (handy for testing/demo)
export function resetModuleTracking() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(POPUP_SHOWN_KEY);
}