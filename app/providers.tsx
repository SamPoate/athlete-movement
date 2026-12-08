'use client';

import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from '../redux/store';
import { getSeasonalTheme, setTheme } from '../redux/slices/appSlice';

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const seasonalTheme = getSeasonalTheme();
    if (seasonalTheme) store.dispatch(setTheme(seasonalTheme));
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
