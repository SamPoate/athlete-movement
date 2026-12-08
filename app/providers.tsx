'use client';

import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from '../redux/store';
import { restoreBoardState } from '@lib/boardState';
import { startReloadOnNewDeploy } from '@lib/reloadOnNewDeploy';

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const stopSaving = restoreBoardState(store);
    const stopChecking = startReloadOnNewDeploy();

    return () => {
      stopSaving();
      stopChecking();
    };
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
