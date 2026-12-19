import { sampleCommandCallback } from './sample-command.js';

export const register = (app) => {
  app.command('/join-lachlans-channel', sampleCommandCallback);
};
