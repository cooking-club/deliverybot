import express from "express";
import { Bot } from "grammy";
import "dotenv/config";

const TOKEN = process.env.TOKEN;
if (TOKEN === undefined) throw Error("TOKEN must be provided!");
const PORT = process.env.PORT;
if (PORT === undefined) throw Error("PORT must be provided!");

const bot = new Bot(TOKEN);

const app = express();

app.use(express.json());

app.post("/github", (req, res) => {
	res.status(202).send("Accepted");

	const githubEvent = req.headers["x-github-event"];

	console.log(req.body);

	if (githubEvent === "issues") {
		const data = req.body;
		const action = data.action;
		if (action === "opened") {
			console.log(`An issue was opened with this title: ${data.issue.title}`);
		} else if (action === "closed") {
			console.log(`An issue was closed by ${data.issue.user.login}`);
		} else {
			console.log(`Unhandled action for the issue event: ${action}`);
		}
	} else if (githubEvent === "ping") {
		console.log("GitHub sent the ping event");
	} else {
		console.log(`Unhandled event: ${githubEvent}`);
	}
});

app.listen(PORT, () => console.log(`Server is running on :${PORT}`));
