const { Client, GatewayIntentBits } = require("discord.js");
require("dotenv").config();

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages]
});

client.on("ready", () => {
    console.log(`Bot connecté en tant que ${client.user.tag}`);
});

client.on("messageCreate", (message) => {
    if (message.content === "!ping") {
        message.reply("Pong !");
    }
});

client.login(process.env.TOKEN);
