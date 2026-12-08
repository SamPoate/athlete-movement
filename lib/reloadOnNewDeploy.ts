// The deployment this page was built by, inlined at build time from next.config.js.
const loadedVersion = process.env.BUILD_DEPLOYMENT_ID ?? 'local';
const CHECK_EVERY_MS = 60_000;

// Keeps a board that stays open all day on the latest release: once a minute it asks which
// deployment is live and reloads the page when that has changed. Does nothing in local dev.
export const startReloadOnNewDeploy = () => {
  if (loadedVersion === 'local') return () => {};

  const check = async () => {
    try {
      const res = await fetch('/api/version', { cache: 'no-store' });
      if (!res.ok) return;
      const { version } = (await res.json()) as { version?: string };
      if (version && version !== 'local' && version !== loadedVersion) window.location.reload();
    } catch {
      // Offline or mid-deploy: try again on the next tick.
    }
  };

  const interval = setInterval(check, CHECK_EVERY_MS);
  return () => clearInterval(interval);
};
