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
| DeepSeek V4.1 1214 (stable) | `deepseek-v4.1-flash-1214-cyber` | 1M | 128K | 1.65 | 5.5 |
| DeepSeek V4.1 1214 (special) | `deepseek-v4.1-flash-1214-un` | 900K | 128K | from 0.84 | from 2.94 |
| GLM 5.3 | `glm-5.3-cyber` | 1M | 128K | 8.8 | 22 |
| GLM 5.3 Flash | `glm-5.3-flash-cyber` | 1M | 128K | 1.32 | 4.4 |
| Kimi 3.1 Pro (trial price) | `kimi-k3.1-pro-ad` | 1M | 128K | 33 | 60.5 |

Prices are shown in CNY per 1M tokens and are a snapshot. See the pricing page and model plaza for live prices, peak-hour pricing and group availability. Kimi 3.1 Pro is currently a trial price.

- DeepSeek V4.1 1214 supports streaming, tool calling and up to 32 images on the stable plan (4 images on the special plan).
- GLM 5.3 Flash supports image input and tool calling.
- Kimi 3.1 Pro supports image input (no video) and up to 64 tools per session.

All listed models use abliterated weights: refusal behaviour is reduced at the weight level, not by prompt tricks, and outputs are not rewritten. Low refusal does not mean every request will be answered; use the service for lawful purposes only.

## Quick start

### curl

```bash
export FP16AI_API_KEY="sk-..."
curl https://www.fp16ai.com/v1/chat/completions \
  -H "Authorization: Bearer $FP16AI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek-v4.1-flash-1214-un",
    "messages": [{"role": "user", "content": "Hello"}],
    "stream": false
  }'
```

### Python (OpenAI SDK)

```python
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
```

### Node.js (OpenAI SDK)

```js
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
```

## Files

- [`models.json`](models.json) — machine-readable model IDs and snapshot prices.
- [`curl-example.sh`](curl-example.sh) — curl example.
- [`python-example.py`](python-example.py) — Python SDK example.
- [`node-example.mjs`](node-example.mjs) — Node.js SDK example.

## Links

- [Docs](https://www.fp16ai.com/docs/)
- [Pricing](https://www.fp16ai.com/pricing.html)
- [Price comparison](https://www.fp16ai.com/compare/)
- [Cost calculator](https://www.fp16ai.com/tools/cost-calculator.html)
- [Acceptable use policy](https://www.fp16ai.com/legal/aup.html)
- [Privacy policy](https://www.fp16ai.com/legal/privacy.html)

## License

MIT — see [LICENSE](LICENSE).
