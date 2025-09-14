import express from "express";
import { Bot } from "grammy";
import "dotenv/config";

const TOKEN = process.env.TOKEN;
if (TOKEN === undefined) throw Error("TOKEN must be provided!");
const PORT = process.env.PORT;
if (PORT === undefined) throw Error("PORT must be provided!");
const CHAT_ID = process.env.CHAT_ID;
if (CHAT_ID === undefined) throw Error("CHAT_ID must be provided!");

const bot = new Bot(TOKEN);

const app = express();

app.use(express.json());

app.post("/github", async (req, res) => {
	res.status(202).send("Accepted");

	const githubEvent = req.headers["x-github-event"];

	console.log(req.body);

	if (githubEvent !== "push") {
		console.log(`Unhandled event: ${githubEvent}`);
		return;
	}

	const data = req.body;

	await bot.api.sendMessage(CHAT_ID, `\`\`\`${JSON.stringify(data)}\`\`\``, {
		disable_notification: true,
		parse_mode: "MarkdownV2",
	});
});

app.listen(PORT, () => console.log(`Server is running on :${PORT}`));
