import { createPiece } from '@activepieces/pieces-framework';
import { fluxAuth } from './lib/auth';
import { generate } from './lib/actions/generate';
import { getTask } from './lib/actions/get-task';

export const flux = createPiece({
  displayName: 'Flux',
  description: 'Create image tasks with Flux and retrieve their results through Ace Data Cloud.',
  logoUrl: 'https://cdn.acedata.cloud/ogm2oa.png',
  authors: ['Ace Data Cloud'],
  minimumSupportedRelease: '0.92.2',
  auth: fluxAuth,
  actions: [generate, getTask],
  triggers: [],
});
