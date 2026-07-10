const express = require("express");
const cors = require("cors");
const { translate } = require("@vitalets/google-translate-api");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/translate", async (req, res) => {
    try {
        const { text, source, target } = req.body;

        const result = await translate(text, {
            from: source,
            to: target
        });

        res.json({
            success: true,
            translatedText: result.text
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

app.listen(3000, () => {
    console.log("✅ Server Running at http://localhost:3000");
});