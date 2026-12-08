import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ClassLayout = 'grid' | 'list';
export type Theme =
  | 'dark'
  | 'midnight'
  | 'neon'
  | 'retro'
  | 'vice'
  | 'cny'
  | 'barbie'
  | 'vaporwave'
  | 'matrix'
  | 'christmas';

// The theme the boards open in on a given date, or null to keep the default.
// December opens in the Christmas theme; anyone can still pick another from the class screen.
export const getSeasonalTheme = (date = new Date()): Theme | null => (date.getMonth() === 11 ? 'christmas' : null);

interface AppState {
  cardId: string | null;
  layout: ClassLayout;
  theme: Theme;
}

const initialState: AppState = {
  cardId: null,
  layout: 'list',
  theme: 'dark'
};

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setCardId: (state, { payload }: PayloadAction<string | null>) => {
      state.cardId = payload;
    },
    setLayout: (state, { payload }: PayloadAction<ClassLayout>) => {
      state.layout = payload;
    },
    setTheme: (state, { payload }: PayloadAction<Theme>) => {
      state.theme = payload;
    }
  }
});

export const { setCardId, setLayout, setTheme } = appSlice.actions;

export default appSlice;
