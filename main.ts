import express from "express";
import { Bot } from "grammy";

if (process.env.NODE_ENV !== "production") require("dotenv").config();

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
	const owner = data.repository.owner.name;
	const repository = data.repository.name;
	const pusher = data.pusher.name;
	const compare = data.compare;
	const branch = data.ref.slice(11);
	const commits = data.commits.map(
		(c: any) => `\`${c.id.slice(0, 7)}\` ${c.message.replace("(", "\\(").replace(")", "\\)")} \\- ${c.author.name}`,
	);

	const template = `*${owner.replace("-", "\\-")}*
[\\[${repository}:${branch.replace("-", "\\-")}\\] ${commits.length} new commits](${compare})
${commits.join("\n")}`;

	await bot.api.sendMessage(CHAT_ID, template, {
		disable_notification: true,
		parse_mode: "MarkdownV2",
		link_preview_options: {
			is_disabled: true,
		},
	});
});

app.listen(PORT, () => console.log(`Server is running on :${PORT}`));
