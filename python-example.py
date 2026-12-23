import os

from openai import OpenAI

client = OpenAI(
    api_key=os.environ["FP16AI_API_KEY"],
    base_url="https://www.fp16ai.com/v1",
)

resp = client.chat.completions.create(
    model="deepseek-v4.1-flash-1214-un",
    messages=[{"role": "user", "content": "Hello"}],
)
print(resp.choices[0].message.content)
