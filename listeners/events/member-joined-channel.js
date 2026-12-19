export const memberJoinedChannelCallback = async ({client, event, logger}) => {
    const PUB_CHANNEL = process.env.PUB_CHANNEL;
    const PRIV_CHANNEL = process.env.PRIV_CHANNEL;

    if (event.channel !== PUB_CHANNEL &&  event.channel !== PRIV_CHANNEL) return;

    try {
        await client.chat.postMessage({
            channel: event.channel,
            text: `hOi!!! ${event.user} is heRE!`,
        })
    } catch (e) {
        logger.error(e);
    }
}