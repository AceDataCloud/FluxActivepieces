import { createAction, Property } from '@activepieces/pieces-framework';
import { fluxAuth } from '../auth';
import { fluxClient } from '../common/client';

export const generate = createAction({
  name: 'generate_image',
  displayName: 'Create a image task',
  description: 'Submit one billable request for one 1024 × 1024 image with flux-dev. Use Get task to retrieve the result.',
  auth: fluxAuth,
  props: {
    prompt: Property.LongText({
      displayName: 'Prompt',
      description: 'Describe the image to create.',
      required: true,
    }),
  },
  async run(context) {
    const prompt = context.propsValue.prompt.trim();
    if (!prompt) throw new Error('Enter a prompt.');
    const response = await fluxClient.post({
      token: context.auth.secret_text,
      path: '/flux/images',
      body: {
        action: "generate",
        model: "flux-dev",
        size: "1024x1024",
        count: 1,
        async: true,
        prompt,
      },
    });
    if (response !== null && typeof response === 'object' && !Array.isArray(response) &&
        ((response as Record<string, unknown>).success === false || (response as Record<string, unknown>).error)) {
      throw new Error('The task was not accepted. Check request history before submitting again.');
    }
    const taskId = fluxClient.taskIdFromSubmission(response);
    if (!taskId) throw new Error('No task ID was returned. Check request history before submitting again.');
    return { task_id: taskId, status: 'pending', success: false };
  },
});
