# oriber-launch — 출시 전 점검 + 첫 유저 모으기

AI 코딩 도구(Claude Code · Cursor · GitHub Copilot · Antigravity · Windsurf · Codex)에서 쓰는 **로컬 MCP 서버**예요.

"다 만들었어, 출시하자" 하는 순간에 AI가 이걸 확인해 줘요:

- 🔑 **새는 API 키**: OpenAI · Anthropic · Google · Stripe · AWS · GitHub 키, Supabase `service_role` 키
- 📂 **git에 올라간 `.env`**
- 🔓 **누구나 읽고 쓰는 Firebase 규칙** (`if true`)
- 📄 **출시 준비물**: 개인정보 처리방침, 아이콘, README

**모든 점검은 내 컴퓨터 안에서만 해요.** 파일 내용을 어디로도 보내지 않고, 결과에도 키 값은 앞 6자만 보여 줘요. 계정도 키도 필요 없어요.

점검이 끝나고 첫 유저가 필요하면, [Oriber](https://oriber.co.kr)에 올리는 **등록 링크**를 내용이 채워진 채로 만들어 줘요. Oriber는 새 서비스를 진짜 사람이 써보고 의견을 남기는 한국 플랫폼이에요. 등록은 무료이고, 혜택 없이 '홍보만'도 할 수 있어요. 등록은 대신 하지 않아요. 링크를 열어 확인하고 직접 눌러요.

## 설치

한국어 설치 안내(복사 버튼): https://oriber.co.kr/check#ai

필요한 것: Node.js 18 이상, git

### Claude Code

```
/plugin marketplace add ldu1225/oriber-launch
/plugin install oriber-launch@oriber
```

MCP만 쓰려면:

```
claude mcp add oriber-launch -- npx -y oriber-launch
```

### Cursor

[Cursor에 설치하기](cursor://anysphere.cursor-deeplink/mcp/install?name=oriber-launch&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIm9yaWJlci1sYXVuY2giXX0=) — 또는 `~/.cursor/mcp.json`에:

```json
{
  "mcpServers": {
    "oriber-launch": { "command": "npx", "args": ["-y", "oriber-launch"] }
  }
}
```

### GitHub Copilot (VS Code)

```
code --add-mcp '{"name":"oriber-launch","command":"npx","args":["-y","oriber-launch"]}'
```

또는 프로젝트의 `.vscode/mcp.json`에:

```json
{
  "servers": {
    "oriber-launch": { "type": "stdio", "command": "npx", "args": ["-y", "oriber-launch"] }
  }
}
```

Copilot 채팅을 **Agent 모드**로 두면 도구가 보여요.

### Antigravity

에이전트 패널 `…` → **MCP Servers** → **Manage MCP Servers** → **View raw config**를 열고 `mcp_config.json`에:

```json
{
  "mcpServers": {
    "oriber-launch": { "command": "npx", "args": ["-y", "oriber-launch"] }
  }
}
```

### Windsurf · Codex · Gemini CLI

- Windsurf: `~/.codeium/windsurf/mcp_config.json`에 위 Cursor와 같은 내용
- Codex CLI: `codex mcp add oriber-launch -- npx -y oriber-launch`
- Gemini CLI: `~/.gemini/settings.json`의 `mcpServers`에 위와 같은 내용

## Glama

[![oriber-launch MCP server](https://glama.ai/mcp/servers/ldu1225/oriber-launch/badges/score.svg)](https://glama.ai/mcp/servers/ldu1225/oriber-launch)

[Glama 등록 페이지](https://glama.ai/mcp/servers/ldu1225/oriber-launch)에서 도구 목록과 품질 점수를 보고, [MCP Inspector](https://glama.ai/mcp/inspector)로 설치 전에 바로 써볼 수 있어요.

## 이렇게 말하면 돼요

- "출시 전에 점검해 줘"
- "키 샌 거 없는지 봐 줘"
- "첫 유저 모으고 싶어, Oriber 등록 링크 만들어 줘"

## 도구

| 도구 | 하는 일 |
|---|---|
| `launch_check` | 프로젝트 폴더 점검 (내 컴퓨터 안에서만) |
| `oriber_link` | 내용이 채워진 Oriber 등록 링크 만들기 (등록은 사용자가 직접) |

흔한 실수만 보는 자동 점검이에요. 이걸 통과했다고 안전하다고 보장하지는 않아요.

---

## English

**oriber-launch** is a local MCP server for AI coding tools (Claude Code, Cursor, GitHub Copilot, Antigravity, Windsurf, Codex). It runs a pre-launch check on your project — leaked API keys (OpenAI, Anthropic, Google, Stripe, AWS, GitHub, Supabase `service_role`), committed `.env` files, open Firebase rules (`if true`), and launch basics (privacy policy, icon, README). **Everything runs on your machine**; nothing is uploaded and key values are masked. No account or API key needed.

When you want first users, it builds a prefilled registration link for [Oriber](https://oriber.co.kr), a Korean platform where real people try new apps and leave feedback (free to list). It never registers on your behalf.

Install with `npx -y oriber-launch` as a stdio MCP server in any client (see above).

## License

MIT
