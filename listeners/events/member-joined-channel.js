export const memberJoinedChannelCallback = async ({ client, context, event, logger }) => {
  logger.debug(
    `member_joined_channel received: user=${event.user} channel=${event.channel} inviter=${event.inviter ?? 'none'}`,
  );
  const PUB_CHANNEL = process.env.PUB_CHANNEL;
  const PRIV_CHANNEL = process.env.PRIV_CHANNEL;
  const DM_USER = process.env.DM_USER;

  logger.debug('join channel fired');
  console.log('join channel fired');

  if (event.channel !== PUB_CHANNEL && event.channel !== PRIV_CHANNEL) return;
  if (event.user === context.botUserId) return;

  try {
    logger.info(`Joined channel ${event.user.id} joined`);
    const dm_resp = client.chat.postMessage({
      channel: DM_USER,
      text: `<@${event.user}> has joined <#${event.channel}>!`,
    });
    const ephemeral_resp = client.chat.postEphemeral({
      channel: event.channel,
      user: event.user,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `:hii: _hOi!!! welcom to <#${event.channel}> !!_\ndo you wnat to send join message or join ping group?? :temmie:`,
          },
        },
        {
          type: 'actions',
          elements: [
            {
              type: 'button',
              text: {
                type: 'plain_text',
                text: 'send MESSAGE!!',
              },
              value: JSON.stringify({
                channel: event.channel,
                user: event.user,
              }),
              action_id: 'send_message',
            },
            {
              type: 'button',
              text: {
                type: 'plain_text',
                text: 'jOIN group!!',
              },
              value: JSON.stringify({
                channel: event.channel,
                user: event.user,
              }),
              action_id: 'join_group',
            },
          ],
        },
      ],
    });
    await Promise.all([dm_resp, ephemeral_resp]);
  } catch (e) {
    logger.error(e);
  }
};
