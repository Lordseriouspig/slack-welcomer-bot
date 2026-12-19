import { memberJoinedChannelCallback } from './member-joined-channel.js';

export const register = (app) => {
  app.event('member_joined_channel', memberJoinedChannelCallback);
};
