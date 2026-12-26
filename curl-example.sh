#!/usr/bin/env bash
set -euo pipefail

: "${FP16AI_API_KEY:?set FP16AI_API_KEY first}"

curl https://www.fp16ai.com/v1/chat/completions \
  -H "Authorization: Bearer ${FP16AI_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek-v4.1-flash-1214-cyber",
    "messages": [{"role": "user", "content": "Hello"}],
    "stream": false
  }'
