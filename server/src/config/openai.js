import Openai from "openai";
import dotenv from "dotenv";
dotenv.config();

const openai = new Openai({
    apiKey: process.env.OPENAI_API_KEY,
});

export default openai;