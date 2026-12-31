# fp16ai

OpenAI-compatible API for abliterated (low-refusal) DeepSeek, GLM and Kimi models.

- Website: https://www.fp16ai.com/
- Docs: https://www.fp16ai.com/docs/
- Pricing: https://www.fp16ai.com/pricing.html
- Price comparison: https://www.fp16ai.com/compare/
- API base: `https://www.fp16ai.com/v1`
- Support: https://www.fp16ai.com/support/
- Telegram: https://t.me/pojia_ai_bot

## Models

| Model | Model ID | Context | Max output | Input (CNY / 1M) | Output (CNY / 1M) |
|---|---|---|---:|---:|---:|
| DeepSeek V4.1 1214 (stable) | `deepseek-v4.1-flash-1214-cyber` | 1M | 128K | 0.75 | 2.50 |
| DeepSeek V4.1 1214 (low-price promo) | `deepseek-v4.1-flash-1214-cyber2` | per model plaza | 128K | 0.70 | 2.80 |
| DeepSeek V4.1 1214 (budget 900K, off-peak) | `deepseek-v4.1-flash-1214-un` | 900K | 128K | from 0.56 | from 2.66 |
| GLM 5.4 | `glm-5.4-cyber` | 1M | 128K | 8.8 | 28.6 |
| GLM 5.3 | `glm-5.3-cyber` | 1M | 128K | 8.8 | 22 |
| GLM 5.3 Flash | `glm-5.3-flash-cyber` | 1M | 128K | 1.32 | 4.4 |
| Kimi 3.1 Pro | `kimi-k3.1-pro-ad` | 1M | 128K | 24.2 | 44 |

Prices are shown in CNY per 1M tokens and are a snapshot. See the pricing page and model plaza for live prices, peak-hour pricing and group availability. The budget 900K plan uses off-peak pricing and may rise during 09:00-18:00 Asia/Shanghai peak hours.

- DeepSeek V4.1 1214 supports streaming, tool calling and up to 32 images on the stable plan (4 images on the special plan).
- GLM 5.4 supports 1M context and 128K output; image, video and file input follow the model plaza.
- GLM 5.3 Flash supports image input and tool calling.
- Kimi 3.1 Pro supports image input (no video) and up to 64 tools per session.

All listed models use abliterated weights: refusal behaviour is reduced at the weight level, not by prompt tricks, and outputs are not rewritten. Low refusal does not mean every request will be answered; use the service for lawful purposes only.

## Data retention

ZRD (zero retention): prompts and model outputs are not stored and are not used for training. Metadata such as model, token counts, latency and status codes is retained short-term for billing, reconciliation, troubleshooting and abuse prevention. See [data processing and retention](https://www.fp16ai.com/legal/data-processing.html).

## Quick start

### curl

```bash
export FP16AI_API_KEY="sk-..."
curl https://www.fp16ai.com/v1/chat/completions \
  -H "Authorization: Bearer $FP16AI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek-v4.1-flash-1214-cyber",
    "messages": [{"role": "user", "content": "Hello"}],
    "stream": false
  }'
```

### Python (standard library)

```python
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
```

### Node.js (built-in fetch)

```js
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
```

## Files

- [`models.json`](models.json) — machine-readable model IDs and snapshot prices.
- [`curl-example.sh`](curl-example.sh) — curl example.
- [`python-example.py`](python-example.py) — Python standard-library example.
- [`node-example.mjs`](node-example.mjs) — Node.js built-in fetch example.

## Tools

- [OpenAPI 3.1 spec](https://github.com/kenfwa/fp16ai-openapi)
- [MCP server](https://github.com/kenfwa/fp16ai-mcp)
- [Python SDK / setup-fp16ai CLI](https://github.com/kenfwa/fp16ai-python)
- [SillyTavern provider extension](https://github.com/kenfwa/fp16ai-sillytavern)

## Links

- [Docs](https://www.fp16ai.com/docs/)
- [Pricing](https://www.fp16ai.com/pricing.html)
- [Price comparison](https://www.fp16ai.com/compare/)
- [Cost calculator](https://www.fp16ai.com/tools/cost-calculator.html)
- [Acceptable use policy](https://www.fp16ai.com/legal/aup.html)
- [Privacy policy](https://www.fp16ai.com/legal/privacy.html)
- [Data processing and retention](https://www.fp16ai.com/legal/data-processing.html)

## License

MIT — see [LICENSE](LICENSE).
