import json
import os
import urllib.request

api_key = os.environ["FP16AI_API_KEY"]
payload = {
    "model": "deepseek-v4.1-flash-1214-cyber",
    "messages": [{"role": "user", "content": "Hello"}],
    "stream": False,
}
req = urllib.request.Request(
    "https://www.fp16ai.com/v1/chat/completions",
    data=json.dumps(payload).encode("utf-8"),
    headers={
        "Authorization": "Bearer " + api_key,
        "Content-Type": "application/json",
    },
    method="POST",
)
with urllib.request.urlopen(req, timeout=60) as resp:
    data = json.loads(resp.read().decode("utf-8"))
print(data["choices"][0]["message"]["content"])
