import { createAction, Property } from '@activepieces/pieces-framework';

import { fluxAuth } from '../auth';
import { fluxClient } from '../common/client';

export const getTask = createAction({
  name: 'get_task',
  displayName: 'Get Flux task',
  description: 'Retrieve one existing task ID. Pending previews are not final image.',
  auth: fluxAuth,
  props: {
    taskId: Property.ShortText({
      displayName: 'Task ID',
      description: 'Map the task_id output from Create a image task. Query this same ID until it succeeds or fails.',
      required: true,
    }),
  },
  async run(context) {
    const taskId = context.propsValue.taskId.trim();
    if (!taskId) {
      throw new Error('A task ID is required.');
    }
    const response = await fluxClient.post({
      token: context.auth.secret_text,
      path: '/flux/tasks',
      body: { action: 'retrieve', id: taskId },
    });
    return fluxClient.normalizeTask({ body: response, taskId });
  },
});
