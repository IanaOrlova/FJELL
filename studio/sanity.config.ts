// Sanity Studio config. Hosted by Sanity at https://fjell.sanity.studio (npm run deploy in studio/), separate from the site
import { defineConfig, type WorkspaceOptions } from 'sanity';
import { structureTool } from 'sanity/structure';
import { dataset, projectId, STAGING_DATASET } from '../sanity/env';
import { schemaTypes, singletonTypes } from './schemaTypes';
import { structure } from './structure';

// Shared by both workspaces: the live content and the test content (branch dev, the staging site)
const shared = {
  projectId,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    // Singletons can't be created again via "+ Create"
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    // Singletons can't be deleted or duplicated
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },
} satisfies Partial<WorkspaceOptions>;

// Two workspaces, switched in the top-left menu. The live one is first, so it opens by default.
export default defineConfig([
  { ...shared, name: 'production', title: 'FJELL', subtitle: 'Робочий сайт', basePath: '/production', dataset },
  {
    ...shared,
    name: 'staging',
    title: 'FJELL — тестовий',
    subtitle: 'Тестовий сайт для розробки, не впливає на робочий',
    basePath: '/staging',
    dataset: STAGING_DATASET,
  },
]);
