
require("dotenv").config();

const express = require("express");
const TelegramBot = require("node-telegram-bot-api");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const bot = new TelegramBot(
    process.env.TELEGRAM_BOT_TOKEN,
    { polling: false }
);

app.post("/api/send-request", async (req, res) => {
    try {
        const { category, message } = req.body;

        if (!category || !message) {
            return res.status(400).json({
                success: false,
                error: "Missing request information"
            });
        }

        const allowedCategories = [
            "water", "pain", "comfort", "emergency"
        ];

        if (!allowedCategories.includes(category)) {
            return res.status(400).json({
                success: false,
                error: "Invalid category"
            });
        }

        const urgent = category === "emergency";

        const telegramMessage =
            `${urgent ? "🚨 URGENT REQUEST" : "🔔 CAREGAZE REQUEST"}\n\n` +
            `Category: ${category.toUpperCase()}\n\n` +
            `Request: ${message}\n\n` +
            `Please attend to this request.`;

        await bot.sendMessage(
            process.env.TELEGRAM_CHAT_ID,
            telegramMessage
        );

        res.json({
            success: true,
            message: "Telegram notification sent!"
        });

    } catch (error) {
        console.error("Telegram error:", error.message);

        res.status(500).json({
            success: false,
            error: "Unable to send Telegram notification"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`CareGaze running at http://localhost:${PORT}`);
});
