import { joinGroupCallback } from './join-group.js';
import { sendMessageCallback } from './send-message.js';

export const register = (app) => {
  app.action('join_group', joinGroupCallback);
  app.action('send_message', sendMessageCallback);
};
