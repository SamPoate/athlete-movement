import type { AppStore } from '@redux/store';
import { getSeasonalTheme, setCardId, setTheme, Theme } from '@redux/slices/appSlice';

// Each TV remembers the class it is showing and the theme picked on it, so a reload
// (including the automatic one after a new release) lands back on the same board.
const STORAGE_KEY = 'athlete-movement-board';

interface SavedBoard {
  cardId: string | null;
  theme: Theme;
  // The month the theme was picked in. A pick lasts for that month only, so the seasonal
  // default (Christmas in December) takes over again when the month turns.
  themeMonth: string;
}

const currentMonth = (date = new Date()) => `${date.getFullYear()}-${date.getMonth() + 1}`;

const readSaved = (): Partial<SavedBoard> | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<SavedBoard>) : null;
  } catch {
    return null;
  }
};

const writeSaved = (board: SavedBoard) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  } catch {
    // Storage full or blocked: the board still works, it just won't survive a reload.
  }
};

export const restoreBoardState = (store: AppStore) => {
  const saved = readSaved();

  if (saved?.cardId) store.dispatch(setCardId(saved.cardId));

  const theme = saved?.theme && saved.themeMonth === currentMonth() ? saved.theme : getSeasonalTheme();
  if (theme) store.dispatch(setTheme(theme));

  let { cardId: lastCardId, theme: lastTheme } = store.getState().app;
  let themeMonth = saved?.theme === lastTheme && saved?.themeMonth ? saved.themeMonth : currentMonth();
  writeSaved({ cardId: lastCardId, theme: lastTheme, themeMonth });

  return store.subscribe(() => {
    const { cardId, theme } = store.getState().app;
    if (cardId === lastCardId && theme === lastTheme) return;
    if (theme !== lastTheme) themeMonth = currentMonth();
    lastCardId = cardId;
    lastTheme = theme;
    writeSaved({ cardId, theme, themeMonth });
  });
};
