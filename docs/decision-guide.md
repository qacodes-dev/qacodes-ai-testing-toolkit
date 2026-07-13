# Which tool for which task?

Use `npm run toolkit -- recommend "<your task>"` for a quick match, or this guide.

| I want to… | Start with | Why |
|---|---|---|
| Give my AI agent reusable QA skills | `qacodes-agent-skills-starter` | Versioned SKILL.md library |
| Grab copy-ready QA prompts | `qacodes-ai-qa-prompt-packs` | Prompt packs with metadata |
| Let an agent drive Playwright | `qacodes-playwright-mcp-testing` | Runnable Playwright + MCP demo |
| Set up MCP servers safely | `qacodes-mcp-qa-starter` | Least-privilege configs + workflows |
| Answer questions from my QA docs | `qacodes-rag-for-qa-starter` | Local RAG with citations |
| Test a chatbot / AI feature | `qacodes-llm-chatbot-testing` | Evaluation suite across categories |
| Measure an existing RAG | `qacodes-rag-evaluation-suite` | Precision/recall/groundedness metrics |
| Guard prompts against model updates | `qacodes-prompt-regression-testing` | Format + hallucination + model diff |
| Assess release risk | `qacodes-ai-release-risk-agent` | Ranked risks + go/no-go (human-owned) |

## How the layers fit

1. **Foundation** — Agent Skills, Prompt Packs (reusable content).
2. **Connect** — MCP configs + Playwright MCP (agents use real tools).
3. **Knowledge** — RAG for QA (ground answers).
4. **Evaluate** — chatbot testing, RAG evaluation, prompt regression (measure quality).
5. **Decide** — release-risk agent (evidence-based go/no-go for a human).

Shared **rubrics** (`rubrics/`) and **reporting templates** (`templates/`) tie the
outputs together for review and sign-off.
