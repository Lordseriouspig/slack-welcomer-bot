export const sendMessageCallback = async ({ ack, client, body, logger, respond }) => {
  try {
    await ack();
    const value = JSON.parse(body.actions[0].value);
    await client.chat.postMessage({
      channel: value.channel,
      text: `hOi!!! <@${body.user.id}> is heRE!`,
    });
    await respond({
      response_type: 'ephemeral',
      text: 'yaYY! i sent message!!!',
    });
  } catch (err) {
    logger.error(err);
    await respond({
      response_type: 'ephemeral',
      text: 'nOOOOO!!!!! sOmething went wrong!!',
    });
  }
};
