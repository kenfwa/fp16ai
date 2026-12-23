import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.FP16AI_API_KEY,
  baseURL: "https://www.fp16ai.com/v1",
});

const resp = await client.chat.completions.create({
  model: "deepseek-v4.1-flash-1214-un",
  messages: [{ role: "user", content: "Hello" }],
});
console.log(resp.choices[0].message.content);
