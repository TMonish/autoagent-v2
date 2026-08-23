export const THEME_STORAGE_KEY = "appearance-settings";

export function applyDarkMode(darkMode: boolean) {
  if (darkMode) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

export function getSavedDarkMode(): boolean {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved).darkMode === true;
    }
  } catch {
    // ignore parse errors
  }
  return false;
}

export function saveDarkMode(darkMode: boolean) {
  try {
    const settings = localStorage.getItem(THEME_STORAGE_KEY);
    const current = settings ? JSON.parse(settings) : {};
    localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify({ ...current, darkMode })
    );
  } catch {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify({ darkMode }));
  }
}
