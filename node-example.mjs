const apiKey = process.env.FP16AI_API_KEY;
if (!apiKey) throw new Error("set FP16AI_API_KEY first");

const res = await fetch("https://www.fp16ai.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "deepseek-v4.1-flash-1214-cyber",
    messages: [{ role: "user", content: "Hello" }],
    stream: false,
  }),
});

if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
const data = await res.json();
console.log(data.choices[0].message.content);
