// Sanity CLI config for the Studio: `npm run deploy` publishes it to https://fjell.sanity.studio
import { defineCliConfig } from 'sanity/cli';
import { dataset, projectId } from '../sanity/env';

export default defineCliConfig({
  api: { projectId, dataset },
  studioHost: 'fjell',
  // Auto-updates would change the Studio without a redeploy; keep the version from package.json
  // appId: the hosted Studio this folder deploys to (fjell.sanity.studio), so deploy doesn't ask again
  deployment: { appId: 'kts58c2aktebjomx0083lrt9', autoUpdates: false },
});
