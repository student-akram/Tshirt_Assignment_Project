const {
    generateDescription
} = require("../services/geminiService");

exports.generateProductDescription =
async (req, res) => {

    try {

        const { productName } = req.body;

        const description =
            await generateDescription(
                productName
            );

        res.json({
            description
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "AI generation failed"
        });
    }
};