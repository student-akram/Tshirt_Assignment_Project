const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);

exports.generateDescription = async (productName) => {

    try {

        const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash"
        });

        const result =
            await model.generateContent(

`Generate a professional ecommerce description for:

${productName}

Keep it under 50 words.`
            );

        return result.response.text();

    } catch (error) {

        console.log(
            "Gemini quota exceeded. Using fallback."
        );

        return `Premium ${productName} made from high-quality fabric, offering comfort, durability, and a stylish look for everyday wear.`;
    }
};