import axios from "axios"


export const askAi = async (message) => {
    try {

        if (!message || Array.isArray(message) && message.length === 0) {
            throw new Error("Message is required")

        }
        const response = await axios.post("https://openrouter.ai/api/v1/chat/completions", {

            model: "openai/gpt-4o-mini",
            messages: message

        },
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    // Optional. Site title for rankings on openrouter.ai.
                    'Content-Type': 'application/json',
                },
            }
        )
        const content=response?.data?.choices?.[0]?.message?.content;
        if(!content || !content.trim()){
            throw new Error("No content in response")
        }
        return content;

    } catch (error) {
        console.error("Error asking AI:", error);
        throw error;
    }
}