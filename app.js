import { App, LogLevel } from '@slack/bolt';
import { config } from 'dotenv';
import { registerListeners } from './listeners/index.js';

config();

/** Initialization */
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
  logLevel: LogLevel.DEBUG,
  clientOptions: {
    slackApiUrl: process.env.SLACK_API_URL,
  },
});

/** Register Listeners */
registerListeners(app);

/** Start the Bolt App */
(async () => {
  try {
    const auth = await app.client.auth.test();
    app.logger.info(`Connected as bot user ${auth.user_id} (team ${auth.team_id ?? auth.team})`);
    if (
      !process.env.PUB_CHANNEL ||
      !process.env.PRIV_CHANNEL ||
      !process.env.DM_USER ||
      !process.env.USERGROUP ||
      !process.env.SLACK_USER_TOKEN
    ) {
      app.logger.warn(
        'One or more of PUB_CHANNEL, PRIV_CHANNEL, DM_USER, USERGROUP, and SLACK_USER_TOKEN is not set. Some features may not work correctly.',
      );
    }
    await app.start();
    app.logger.info('⚡️ Bolt app is running!');
  } catch (error) {
    app.logger.error('Failed to start the app', error);
  }
})();
