export const THEME_KEY = "theme";

// Browser UI colour per theme; matches --background in globals.css.
export const THEME_COLORS = { light: "#eaecf1", dark: "#111113" };

// Runs in <head> before first paint so a saved dark theme never flashes white.
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
