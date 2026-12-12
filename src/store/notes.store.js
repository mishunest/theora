import { signal } from "@preact/signals";

// Global variables (without signals)
export const splashScreenAnimation = 2000;

// Global variables (with signals)
export const currentOpenedNote = signal(0); // Active note ID (must be a string; use "0" when no note is open).
export const isLoaded = signal(false);
export const isZenMode = signal(false);
export const isSidebarOpen = signal(false); // For mobile devices only.
export const toolipsData = signal({ type: "", message: "" }); // Set type to "info" or "alert" to change the tooltip icon.
export const dialogData = signal({ isOpen: false, title: "", desc: "" });
export const inputBoxData = signal({ isOpen: false, title: "", fields: [] });
export const shortcuts = signal(
  JSON.parse(localStorage.getItem("keyboard_shortcuts")) || {
    "ctrl+s": "note.save",
    "ctrl+d": "note.delete",
    "ctrl+z": "editor.undo",
    "ctrl+y": "editor.redo",
    "ctrl+b": "editor.bold",
    "ctrl+i": "editor.italic",
    "ctrl+u": "editor.underline",
    "ctrl+f": "editor.zen-mode",
    "ctrl+p": "editor.bullet-list",
  },
);

export const isMobile = signal(window.matchMedia("(max-width: 767px)").matches);

// Listen for state changes.
const mediaQuery = window.matchMedia("(max-width: 767px)");
mediaQuery.addEventListener("change", (e) => {
  isMobile.value = e.matches;
});
