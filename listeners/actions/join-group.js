export const joinGroupCallback = async ({ ack, client, body, logger, respond }) => {
  const USERGROUP = process.env.USERGROUP;
  try {
    await ack();
    const value = JSON.parse(body.actions[0].value);
    const { users: existingUsers = [] } = await client.usergroups.users.list({
      usergroup: USERGROUP,
      token: process.env.SLACK_USER_TOKEN,
    });
    const updatedUsers = Array.from(new Set([...existingUsers, body.user.id]));
    await client.usergroups.users.update({
      usergroup: USERGROUP,
      users: updatedUsers,
      token: process.env.SLACK_USER_TOKEN,
    });
    await respond({
      response_type: 'ephemeral',
      text: "yaYY! you've been added to the ping group!!!",
    });
  } catch (err) {
    logger.error(err);
    await respond({
      response_type: 'ephemeral',
      text: 'nOOOOO!!!!! sOmething went wrong!!',
    });
  }
};
