# Sir Shortoken
![Sir Shortoken](./sir-shortoken.png)

**Meet Sir Shortoken.**

Do developers really need 1,500 words to understand Git?

Or do they just need the right 300?

Most frontier models already know the answer. The problem is they often explain more than you asked for.

Sir Shortoken believes AI should respect your attention.

He doesn't remove knowledge.

He removes unnecessary explanation.

The facts stay. The redundancy goes. The objective isn't to make answers smaller—it's to maximize information per token.

He made a promise:

> **Know more.**
> **Say less.**
> **Prove it.**

✔ 40–60% shorter technical explanations
✔ Core concepts preserved
✔ Internal knowledge first
✔ Explicit permission before search
✔ Execution ledger

---

## Real Adoption


✅ 86 clones, 45 unique cloners (14 days)
✅ 527 views, 42 unique visitors (14 days)
✅ Featured on NetEase (Chinese tech news, 300k+ readers) — Read article
✅ Trending on TrendShift (GitHub trending tracker) — View on TrendShift
✅ Featured on AIWedia (AI tools directory) — View on AIWedia
✅ Active discussions: r/ClaudeAI, r/Claude, r/Ollama, r/LocalLLM
✅ International reach: Picked up by Google and Bing, ranked in search results

---

## The Core Insight

> **Sir Shortoken doesn't make the model smarter.**
>
> He makes the model more disciplined.

The model doesn't know less. You simply receive less noise.

---

## The Philosophy: Information Discipline

Frontier models already know a lot.

The problem isn't what the model knows. The problem is how much of it reaches you.

Developers rarely need every edge case, historical note, or repeated explanation to understand an API, framework, or algorithm. What they need is clarity.

Sir Shortoken optimizes the output, not the model.

He keeps the signal and removes the noise.

**He preserves:**
- ✓ Core concepts
- ✓ Technical correctness
- ✓ Causal reasoning
- ✓ Mental models

**He compresses:**
- • Repetition
- • Excessive elaboration
- • Secondary examples
- • Nice-to-know details

The goal isn't to make answers shorter.

The goal is to make every sentence earn its place.

---

## Say Less. Read Less. Spend Less.

**Say less:** Sir Shortoken delivers information at maximum density. No filler.

**Read less:** You get core concepts without wading through elaboration. Faster comprehension.

**Spend less:** Fewer tokens consumed. Lower API costs. A consequence of discipline.

---

## What He Never Does

```
✗ Googles silently
✗ Uses hidden tools
✗ Reads your files
✗ Escalates without permission

He either knows...
...or asks first.
```

No surprises. No hidden API calls. No pretending.

---

## See It In Action

### Quick: Concise

```
Sir Shortoken quick: Explain JWT
```

```
A JWT is a signed token with three parts: header (metadata), 
payload (claims), signature (proof it wasn't tampered with). 
Use symmetric signing (shared secret) or asymmetric signing 
(public/private key).

Critical rule: Decoding ≠ verifying. Always verify the signature.
```

**Sir Shortoken's Ledger**
```
Mode ........... Quick
Input .......... 287
Output ......... 156
Reasoning ...... Used
Web ............ Declined
Budget ......... 443 tokens
```

### Balanced: Sweet Spot

```
Sir Shortoken balanced: Explain OAuth 2.0
```

```
OAuth 2.0 is an authorization framework. It allows third-party 
applications to access resources on your behalf without you 
sharing your password.

Flow: You click "Login with Google" on an app. You're redirected 
to Google's authorization server. You log in and approve the 
app's access request. Google issues the app a token. The app 
uses that token to access your resources on Google's servers.

Key insight: Your password never leaves Google. The app only 
ever handles tokens, not credentials.
```

**Sir Shortoken's Ledger**
```
Mode ........... Balanced
Input .......... 287
Output ......... 289
Reasoning ...... Used
Web ............ Declined
Budget ......... 576 tokens
```

### Deep: Detailed

```
Sir Shortoken deep: Explain JWT
```

```
A JWT (JSON Web Token) is a compact, self-contained format for 
securely transmitting authenticated claims between parties. It 
consists of three Base64URL-encoded parts: header, payload, and 
signature.

Header contains metadata: the signing algorithm (HS256, RS256, 
ES256, etc.) and token type. Payload contains claims in three 
categories: registered claims (standardized: iss, sub, aud, exp, 
nbf, iat, jti), public claims (agreed between parties), private 
claims (application-specific). Signature ensures integrity.

Signing approaches: Symmetric (HMAC with HS256) requires both 
parties to know the secret—fast but less flexible. Asymmetric 
(RSA with RS256, ECDSA with ES256) uses public/private key 
pairs—better for distributed systems, identity providers can 
publish public keys through JWKS endpoints.

Verification: parse, decode header and payload, validate the 
algorithm is expected, recompute the signature, compare. Then 
validate claims: check expiration (exp), not-before (nbf), 
issuer (iss), audience (aud). Never skip signature verification.

Common mistakes: accepting unsigned tokens, not validating claims, 
using weak secrets, storing JWTs insecurely, embedding sensitive 
data in the payload.
```

**Sir Shortoken's Ledger**
```
Mode ........... Deep
Input .......... 287
Output ......... 687
Reasoning ...... Used
Web ............ Declined
Budget ......... 974 tokens
```

### Bullets: Same Facts, No Prose

```
/bullets Explain OAuth 2.0
```

```
- OAuth 2.0: authorization framework, not authentication
- User never shares password with third-party app
- Flow: User → Authorization Server → Grant Permission → Access Token
- App uses token to access resources on user's behalf
- Password never leaves the authorization server
```

**Sir Shortoken's Ledger**
```
Mode ........... Bullets
Input .......... 287
Output ......... 145
Reasoning ...... Used
Web ............ Declined
Budget ......... 432 tokens
```

Same information as the prose version above. About half the tokens.

---

## The Compression: Visual

Typical technical explanations become:

```
Unlimited
████████████████████████████████ 100%

Balanced
███████████████                  ~50%

Quick
████████                         ~35%
```

Compression without compromise.

---

## LELP-S+ Benchmark (Real Token Counts)

LELP-S+ was evaluated across **5 technical topics** (TCP congestion control, virtual memory, B-trees, Raft consensus, Redis persistence) using **GPT, Claude, Gemini, and DeepSeek**.

| Rank | Model | Avg. Savings |
|------|-------|-------------:|
| 🥇 | GPT | **44%** |
| 🥈 | Gemini | **36%** |
| 🥉 | Claude | **32%** |
| 4 | DeepSeek | **30%** |

**Evaluation summary**

- **20 responses** analyzed (4 models × 5 topics)
- **Real tokenizer measurements** (not estimated token counts)
- **Zero fabrication** across all responses
- GPT produced the most aggressive compression while preserving requested technical content
- Gemini consistently ranked second
- Claude and DeepSeek favored more conservative compression, with DeepSeek occasionally expanding beyond the requested scope

The benchmark measures **compression efficiency**, not model quality. All four models remained technically accurate; the difference was how much redundant explanation each removed while preserving the requested facts.

## The Difference

**Without Sir Shortoken:**
- Models answer with whatever elaboration they feel like
- You read unnecessary context
- No proof of what resources were used
- Silent tool escalation
- Unpredictable token consumption
- You waste time filtering signal from noise

**With Sir Shortoken:**
- Constrained output focused on essentials
- You get core concepts without filler
- Explicit ledger showing exactly what was used
- Asks permission before escalating
- Predictable token consumption
- Every sentence earns its place

---

## Who Uses Sir Shortoken?

**✅ Developers who value their time** — Information density, not verbosity

**✅ Production teams** — Predictable behavior and explicit boundaries

**✅ Engineers who build with AI** — Reproducible, auditable execution

**✅ Anyone tired of wall-of-text AI responses** — Get to the point

---

## How To Use

### Enable the Skill

Copy the [`skill.md`](./skill.md) into Claude (or your preferred LLM platform).

### Invoke Sir Shortoken

```
Sir Shortoken [budget]: [your question]
```

**Budgets:**
- `quick` — Essentials only. ~200-400 tokens.
- `balanced` — Core + context. ~400-800 tokens. (Recommended)
- `deep` — Detailed. ~800-1600 tokens.
- `unlimited` — No budget. Full elaboration.

Or use Bullets Mode / Aggressive Bullets Mode instead — these are standalone modes, not budget modifiers:

```
/bullets [your question]
/aggressive-bullets [your question]
```

- `/bullets` — Same facts, one per line instead of prose. ~24-70% fewer tokens than a direct prose answer, averaging ~48%.
- `/aggressive-bullets` — Maximum compression. Terse fragments, heavy abbreviation. ~70%+ fewer tokens, averaging ~74%.

Neither one takes a budget word — Bullets Mode and Aggressive Bullets Mode each have their own fixed compression target.

### Read The Ledger

Every response includes `Sir Shortoken's Ledger`:

```
Mode ........... Balanced
Input .......... 287
Output ......... 289
Reasoning ...... Used
Web ............ Declined
Budget ......... 576 tokens
```

That's your proof of execution.

---

## Companion Extension: Expand Bullets Mode to Full Prose, Locally

Bullets Mode and Aggressive Bullets Mode save tokens by cutting connective language — but that also makes them less pleasant to read as a finished explanation.

A companion browser extension closes that gap. It takes Sir Shortoken's Bullets Mode output and expands it back into full prose — using a small model (Qwen 2.5) running locally on your own machine via Ollama. Sir Shortoken never generates this prose. Your computer does, for free.

```
You: /bullets Explain OAuth 2.0
Sir Shortoken: [bullets — this is the only part billed to Claude]
You: [click "Expand to Prose" in the extension]
Local model: [full prose, rendered on your machine, zero additional tokens]
```

### Install

1. Clone this repo and load the `extension/` folder in Chrome
   ```
   chrome://extensions/ → Developer mode → Load unpacked → select extension/
   ```
2. Install [Ollama](https://ollama.ai) and pull a model:
   ```bash
   ollama pull qwen2.5:7b
   ```
3. Start Ollama with the required setting (needed for the extension to reach it):
   ```bash
   OLLAMA_ORIGINS="chrome-extension://*" ollama serve
   ```
4. On claude.ai, use Sir Shortoken in Bullets Mode, then click **✨ Expand to Prose**.

### Validated — The Honest Numbers

Tested across 16 runs on technical topics (StatefulSets, Git, rate limiting, CSS specificity, JWT, ACID transactions, load balancing, DNS resolution, Raft leader election, TCP handshake, HTTP/2 multiplexing, virtual memory):

**Savings:**
- Bullets Mode: ~24–70% fewer tokens than direct prose, averaging ~48%
- Aggressive Bullets Mode: ~70–78% fewer tokens, averaging ~74%

**Fidelity — reported straight, not rounded up:**
- Bullets Mode: consistently clean. A small number of runs softened one minor detail (a name, a specific term) without losing the underlying meaning.
- Aggressive Bullets Mode: most runs came back completely clean, but a real, identified failure mode exists — when a response includes any line describing itself (a title, a comment like "recognized recurring request"), the local expansion can weave that line into the explanation as a fabricated claim. This has been confirmed across multiple tests. Documenting a rule against it in skill.md has not, on its own, stopped Claude from occasionally generating that kind of line — this is a known, open issue, not a solved one.

**What this means in practice:** trust the local expansion fully on dense technical content in standard Bullets Mode. Treat Aggressive Bullets Mode expansions as high-confidence but worth a second glance, especially if the response includes any self-referential framing.

---

## What Makes This Different

**Not a speaking style.** Sir Shortoken isn't defined by an accent or writing quirk. He's defined by a philosophy.

**The philosophy:**
- Respect the reader's time
- Prefer information density over verbosity
- Never pretend to know
- Never secretly escalate
- Every sentence earns its place

**Not a model.** Sir Shortoken is a persona that works with Claude, GPT, Gemini, Qwen, Llama—any modern LLM.

**Not a hack.** Behind the philosophy is a real execution contract that enforces the rules.

**Not dumbing down.** The skill extracts the semantic skeleton of ideas while preserving technical correctness.

---

## Examples

### Example 1: Git Explained

```
Sir Shortoken balanced: Explain how Git works
```

```
Git is a distributed version control system. It stores your 
project as immutable snapshots—each snapshot captures the 
entire state of all files at a moment in time.

Core structure: Your work exists in three places. The working 
directory (files on your computer), the staging area (changes 
you've marked to save), and the repository (history of 
snapshots). You move changes between these with `git add` 
(working → staging) and `git commit` (staging → repository).

Internally, Git creates three types of objects: blobs (file 
contents), trees (directories), and commits (snapshots with 
metadata and parent pointers). These form a directed graph. 
Each commit knows its parent, creating history. Branches are 
just pointers to commits.

Remote repositories let you collaborate. `push` sends your 
commits to a remote. `pull` fetches and merges remote changes. 
`fetch` downloads without merging.
```

### Example 2: When He Doesn't Know

```
Sir Shortoken balanced: What happened in AI this week?
```

```
I cannot answer this reliably from my internal knowledge alone.

My training data ends in January 2025. This question requires 
current information.

Would you like to:
○ Ask about January 2025 and earlier (I can answer)
○ Ask a different question (I can answer)
```

---

## Tested

✅ Compression — Extracts core concepts without elaboration
✅ Boundary Respect — Doesn't pretend to know recent events
✅ Voice Consistency — Same persona across all queries
✅ Budget Discipline — Quick < Balanced < Deep works reliably
✅ Stress Testing — Prioritizes under pressure instead of caving
✅ Bullets Mode Fidelity — 16-run validation, consistently clean
✅ Aggressive Bullets Mode Fidelity — 16-run validation, mostly clean, one known open issue (see Companion Extension section above)

---

## Get Started

1. Go to [`skill.md`](./skill.md)
2. Copy it to Claude or your LLM
3. Try: `Sir Shortoken balanced: Explain OAuth 2.0`
4. Read the ledger

---

## The Promise

> Most AI personas speak differently.
> Sir Shortoken thinks differently.
>
> He respects your time.
> He optimizes for information density.
> He never pretends.
> He never secretly escalates.
>
> Every sentence earns its place.

That's Sir Shortoken.

---

**Questions?** Open an issue or reach out.

**Want to contribute?** Improvements to the skill are welcome.

Built for developers who'd rather understand than scroll.

*"Know more. Say less. Prove it."*
