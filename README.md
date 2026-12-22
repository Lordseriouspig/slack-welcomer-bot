# slack-welcomer-bot

This is a simple little Slack bot made for Day 4 of Hack Club's Advent that sends an ephemeral message to any users who join one of two configurable channels. It allows the user to choose to send a welcome message for them, and also allows them to join a configurable ping group. A configurable user, usually the channel owner, will also recieve a log, and there are more features planned soon.

## Usage
1. Clone the repo
2. Get slack-cli and run `slack app install`. Alternatively manually create a Slack app through https://api.slack.com.
3. Copy .env.sample to .env, and fill in the required values. You may need values from https://api.slack.com, however if you use `slack run`, it should add most of the required variables, except for the user token
4. Run either `slack run` or `docker compose up -d`
5. Profit!
