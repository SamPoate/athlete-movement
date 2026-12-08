// Which deployment is live right now. Boards poll this and reload when it no longer
// matches the deployment they loaded from (see lib/reloadOnNewDeploy.ts).
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json(
    { version: process.env.VERCEL_DEPLOYMENT_ID ?? 'local' },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
