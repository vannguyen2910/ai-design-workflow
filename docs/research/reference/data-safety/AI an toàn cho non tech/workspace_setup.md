# AI workspace setup for non-technical staff in a small team (no security staff)

Research date: 2026-12-07. Method: vendor help centres and admin docs first (fetched where noted), then government guidance. Items marked UNVERIFIED were seen only in search snippets or could not be fetched. Nothing was signed up for or logged into. Tool-call budget was limited, so several areas (password managers, GitHub org settings, browser DLP, MFA, ICO/ENISA/CISA/OWASP/NIST) are only partly covered and are listed under Gaps.

## Q1. Office AI suites: ChatGPT Business, Claude Team, Google Workspace with Gemini, Microsoft 365 Copilot Business

### Takeaway
Training defaults are the easiest part to check: OpenAI says Business data is excluded from training by default, and Anthropic says feedback is the training path. Admin controls differ a lot by product. Google's Gemini admin switches sit behind editions that many small Business plans do not include. Microsoft's Copilot Business pricing is inconsistent across sources. Retention, memory, connector, and SSO settings could not be verified for most products.

### Cited Findings

**ChatGPT Business**
- Business data is "excluded from training by default" and is encrypted in transit and at rest; OpenAI says "OpenAI won't train on your workspace's data." Described as a default, not an admin toggle — [OpenAI, Managing data in ChatGPT Business](https://help.openai.com/en/articles/8798634-managing-data-in-chatgpt-business) (fetched)
- Admins cannot disable shared links workspace-wide; that control is listed as Enterprise-only. Members see and delete their own links under Settings > Data controls > Shared links > Manage — [same page](https://help.openai.com/en/articles/8798634-managing-data-in-chatgpt-business) (fetched)
- Owners can use Members > ••• > "Export data" for a member, if the option appears. Members cannot export their own Business data from Settings — [same page](https://help.openai.com/en/articles/8798634-managing-data-in-chatgpt-business) (fetched)
- Usage analytics and spend controls "do not automatically give other members full access to a user's private chat history" — [same page](https://help.openai.com/en/articles/8798634-managing-data-in-chatgpt-business) (fetched)
- Codex seats are no longer available to new ChatGPT Business plans from June 24, 2026 — [same page](https://help.openai.com/en/articles/8798634-managing-data-in-chatgpt-business) (fetched)
- Retention controls: search snippets conflict. OpenAI's enterprise privacy page lists retention control for Enterprise, Healthcare, and Edu, not Business; a separate OpenAI business-data page says qualifying organizations can configure retention — [OpenAI enterprise privacy](https://openai.com/enterprise-privacy/) and [OpenAI business data](https://openai.com/business-data/) (search snippets, UNVERIFIED; the help page did not mention retention)
- Minimum seats and price: not stated on the fetched page. UNVERIFIED.

**Claude Team (Claude for Work)**
- Primary Owner manages the account and its data, including data exports — [Anthropic, Who owns and manages the data of my team?](https://support.claude.com/en/articles/9265372) (fetched; page dated 2026-10-30 per the fetch)
- Search snippet: chats are used for training only if a user gives feedback (thumbs up/down) or opts in, and Team/Enterprise owners can turn off the feedback option under Organization settings > Data and Privacy ("Rate chats") — [Anthropic privacy help](https://privacy.claude.com/en/articles/7996868) (search snippet, UNVERIFIED on fetch)
- Admin controls reported in snippets: roles, seats, members, extra usage, user feedback settings, disable public projects, Claude in Academy on/off — [Anthropic admin management](https://support.claude.com/en/collections/9811449-admin-management) (search snippet, UNVERIFIED)
- A third-party ERP blog says Team content is not used for training by default and mentions a "Data Settings" tab. Not confirmed against Anthropic docs; treat as unverified — [Grand Linux blog](https://www.grandlinux.com/en/blogs/claude-team-admin-policy.html) (UNVERIFIED, low-quality source)
- Price, minimum seats, retention period, SSO, audit log, and connector settings: not verified.

**Google Workspace with Gemini**
- Gemini features in Workspace apps are controlled at Menu > Generative AI > Gemini for Workspace > Feature access. Admins need the Gemini Settings privilege. Default state is "on." Group settings override OU settings — [Google Workspace Admin Help, manage access to Gemini features](https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-access-to-gemini-features-in-workspace-services) (fetched)
- The Feature access panel is available only with Enterprise Standard, Enterprise Plus, Teaching and Learning add-on, Education Plus, and Google AI Pro for Education. A plain Business Starter/Standard plan is not listed — [same page](https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-access-to-gemini-features-in-workspace-services) (fetched). This is the key limit for a small team on a Business plan; confirm your edition.
- Users must turn on smart features and personalization to use Gemini in Workspace apps — [same page](https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-access-to-gemini-features-in-workspace-services) (fetched)
- Gemini app (gemini.google.com) can be turned off separately under Generative AI > Gemini app; this does not affect Gemini in Workspace apps. There is no admin toggle for the Gemini mobile app, so block it through device management — [Google support, Turn access to gemini.google.com on or off](https://support.google.com/a/answer/14571493?hl=en) (search snippet, UNVERIFIED on fetch)
- Workspace Studio has its own on/off switch — [Google support, Allow or block Gemini for Workspace steps](https://knowledge.workspace.google.com/admin/studio/allow-or-block-gemini-for-ws-steps) (search snippet, UNVERIFIED)
- Training use, memory, and connector controls: not covered on the fetched page; the page points to separate guides for conversation history, sharing, temporary chats. UNVERIFIED.

**Microsoft 365 Copilot Business**
- Launch price $21 per user per month, requires an eligible Business plan, up to 300 seats per tenant (Learn FAQ and Microsoft Tech Community, from search snippets) — [Microsoft Learn Copilot Business FAQ](https://learn.microsoft.com/microsoft-365/copilot/copilot-business-faq) and [Tech Community launch post](https://techcommunity.microsoft.com/t5/microsoft-365-copilot-blog/introducing-microsoft-365-copilot-business-empowering-small-and/ba-p/4469700) (search snippets, UNVERIFIED on fetch)
- Conflicting: a March 2026 Microsoft post lists a promotional $18 rate before July 1 (regional Singapore page shows $18 from USD 21) and bundle list prices of $33.50 (Business Standard + Copilot Business) and $43 (Business Premium + Copilot Business) — [Microsoft Tech Community, lock in pricing](https://techcommunity.microsoft.com/t5/microsoft-365-copilot-blog/act-now-lock-in-current-pricing-on-microsoft-365-copilot/ba-p/4502628) and [Microsoft pricing, Singapore](https://www.microsoft.com/en-sg/microsoft-365-copilot/pricing) (search snippets, UNVERIFIED). Check the pricing page for your market before relying on any figure.
- Microsoft's licence-options page (updated 2026-12-04) says Copilot requires a qualifying M365 subscription or a standalone purchase, and users need the matching app licences — [Microsoft Learn, What you need to use Microsoft Copilot](https://learn.microsoft.com/en-us/copilot/plan/copilot-license-options) (fetched)
- Admin controls for sharing, connectors, memory, data retention, and audit: not verified. The FAQ fetch returned the licence-options page instead. UNVERIFIED.

**Cross-product**
- Official joint guidance for small businesses names data leaks and privacy breaches, unreliable or manipulated AI output, and supply-chain risk as key AI risks — [NCSC NZ AI guide for small businesses](https://www.ncsc.govt.nz/protect-your-organisation/ai-guide-for-small-businesses/) (fetched; published 14 January 2026; checklist is in the PDF, see Q4)

### Inferences
- For a small team, the first setting to check in each product is whether the training default matches the company's policy. OpenAI Business is default-off; Anthropic Team's training path runs through feedback, which an owner can turn off; Google depends on edition.
- Admin-level "disable shared links" is not available on ChatGPT Business. Plan for user training and periodic review of shared links instead.
- If Google's Business plan does not include the Feature access panel, the admin cannot centrally switch Gemini off in Workspace apps on that plan. Check the edition before relying on that control.
- Cost comparison across the four products is not reliable yet: only Microsoft has a usable price, and it conflicts across sources.

### Gaps
- ChatGPT Business: retention setting, memory, connectors/apps, SSO, audit/compliance logs, price, minimum seats — not found on fetched pages.
- Claude Team: training default text on Anthropic's own pages (only the feedback statement seen in a snippet), retention, deletion, SSO, audit logs, connector controls, price, minimum seats — not fetched.
- Google Workspace: memory, connector, and training-use controls for Gemini; which exact plans get the Feature access panel beyond the list above — not fully verified.
- Microsoft 365 Copilot Business: admin controls (sharing, connectors, memory, retention, audit), exact minimum seats, current price in the user's market — not verified.

## Q2. Agentic tools used by non-tech people (desktop agents, coding agents, browser agents, MCP connectors)

### Takeaway
Claude Code's permission system is the best-documented case in this research: rules are evaluated deny first, then ask, then allow; there are named permission modes; a sandbox enforces filesystem and network limits at the OS level. Deny rules on Bash are not a security boundary by themselves. Other agent products (desktop agents, browser agents, MCP connectors) were not researched in this pass.

### Cited Findings

**Claude Code permissions (fetched)**
- Read-only file access is allowed without approval within the working directory and additional directories. Bash commands, file edits, web fetch, and web search need approval unless pre-approved; "yes, and don't ask again" is saved per repository and command — [Claude Code, Configure permissions](https://code.claude.com/docs/en/permissions) (fetched)
- Rules are evaluated in order: deny, then ask, then allow; the first match decides, and specificity does not change the order. A broad deny such as `Bash(aws *)` blocks narrower allow rules — [same page](https://code.claude.com/docs/en/permissions) (fetched)
- A bare tool name in `deny` (for example `Bash`) removes the tool from Claude's context entirely; a scoped rule such as `Bash(rm *)` only blocks matching calls — [same page](https://code.claude.com/docs/en/permissions) (fetched)
- Permission modes named in the docs include `acceptEdits` (auto-accepts edits and common file commands inside the working directory and additional directories), `dontAsk` (auto-denies anything that would prompt), and `bypassPermissions` (skips prompts; the docs say to use it only in isolated containers or VMs). Auto mode uses a classifier. Plan mode is referenced; the full mode list was not read line by line — [same page](https://code.claude.com/docs/en/permissions) (fetched)
- Organisations can disable `bypassPermissions` and auto mode through `permissions.disableBypassPermissionsMode` and `permissions.disableAutoMode`, best set in managed settings so users cannot override them. `permissions.denyInsteadOfPrompting` denies calls that would wait for a prompt — [same page](https://code.claude.com/docs/en/permissions) (fetched)
- `Read(path)` deny rules block Claude's file-reading tools, Grep/Glob, `@file` mentions, and Edit/Write on the same path. Example: `Read(./.env)`, `Read(./secrets/**)`. `.claudeignore` has no effect; use `Read` deny rules instead — [same page](https://code.claude.com/docs/en/permissions) (fetched)
- Deny rules on Bash match the command text Claude writes. They do not match the same program invoked another way, so they are not a security boundary. Pair them with sandboxing for network restrictions — [same page](https://code.claude.com/docs/en/permissions) (fetched)
- Hooks: a PreToolUse hook cannot override a deny rule, but a mod (plugin) can approve some calls in setups without managed settings or a Team/Enterprise login. Relevant for any organisation-wide policy — [same page](https://code.claude.com/docs/en/permissions) (fetched)
- Sandboxing: sandboxed commands can write only to the working directory by default. Network goes through a proxy that allows only approved domains; a new domain prompts for approval. Enforced by Seatbelt on macOS and bubblewrap on Linux/WSL2. WSL1 is not supported. If the sandbox cannot start, Claude Code runs commands unsandboxed unless `sandbox.failIfUnavailable` is true — [Claude Code, Sandboxing](https://code.claude.com/docs/en/sandboxing) (search snippet, UNVERIFIED on fetch)
- Sandbox docs state that without network isolation a compromised agent could exfiltrate files such as SSH keys, and without filesystem isolation it could escape the sandbox — same source (search snippet, UNVERIFIED)

**Cowork (Claude Desktop)**
- In Cowork sessions, shell commands run through `mcp__workspace__bash`; a managed `Bash` deny rule also blocks these. Allow rules do not carry over — [Claude Code, Configure permissions](https://code.claude.com/docs/en/permissions) (fetched)

**MCP connectors**
- A claude.ai connector tool set to `ask` by the organisation prompts on every call, even in auto and bypass modes; allow rules do not take effect — [Claude Code, Configure permissions](https://code.claude.com/docs/en/permissions) (fetched)

### Inferences
- For non-technical staff, the safest default is a managed-settings file that sets `disableBypassPermissionsMode`, `disableAutoMode`, a `Read` deny list for `.env`, keys, and client folders, and a `sandbox` block with a short network allowlist. This needs an admin (the owner) to set up once.
- Scope permission to specific folders rather than home directories. Keep agents out of folders that hold client data.
- Expect a tool-by-tool policy: Claude Code, Cowork, browser agents, and MCP connectors each need their own check.

### Gaps
- Desktop agents and browser agents other than Claude Code/Cowork (for example ChatGPT agent or Gemini agent modes, browser extensions) — not researched.
- MCP connector authorization and scopes per vendor — not researched.
- Sandboxing details on Windows and macOS for non-developer desktops — only partly covered.
- Whether the exact managed-settings keys named above are current in the English settings reference — not checked against the settings reference page.

## Q3. Low-cost guardrails: password manager, GitHub org settings, browser DLP extensions, MFA

### Takeaway
Not researched in this pass beyond the NCSC UK search snippets. The guidance points to password-based control and backups; no product-specific settings were checked.

### Cited Findings
- NCSC UK small-business guide has a page on using passwords to protect data — [NCSC, Using passwords to protect your data](https://www.ncsc.gov.uk/collection/small-business-guide/using-passwords-protect-your-data) (search snippet, title only; UNVERIFIED content)
- NCSC UK has a page on backing up data — [NCSC, Backing your data](https://www.ncsc.gov.uk/guidance/backing-your-data) (search snippet, title only; UNVERIFIED content)
- NCSC UK Cyber Action Toolkit is the small-business entry point for building basic defences — [NCSC, Cyber Action Toolkit](https://www.ncsc.gov.uk/blog-post/cat-breaking-down-resilience-barriers) (search snippet, UNVERIFIED content)

### Inferences
- Secrets (API keys, passwords) should never be pasted into chat or agent prompts. Store them in a password manager or team vault and give agents only the scoped key they need.
- Turn on MFA for every AI, email, and code-hosting account; this is standard guidance but was not verified against a vendor page here.

### Gaps
- Password manager (team vault, shared folders, admin reporting) — not researched.
- GitHub organisation settings (2FA requirement, base permissions, secret scanning, push protection, repo visibility defaults, OAuth app/Copilot policies) — not researched.
- Browser DLP extensions for AI sites (paste/upload blocking) — not researched; no vendor docs checked.
- MFA enforcement settings per product — not checked.

## Q4. Official SME-oriented guidance: NCSC, CISA, ENISA, ICO, OWASP, NIST

### Takeaway
Two AI-specific government sources were found and one was fetched. The NZ joint guide (co-published with ASD and NCSC-NZ) names the core AI risks for small businesses, and its checklist is in the PDF, which was not read in this pass. ICO, ENISA, CISA, OWASP, and NIST were not searched.

### Cited Findings
- Joint AI guide for small businesses, published 14 January 2026 by NCSC NZ; names data leaks and privacy breaches, unreliable or manipulated output, and supply-chain vulnerabilities as key risks; says a practical checklist is in the PDF — [NCSC NZ, AI guide for small businesses](https://www.ncsc.govt.nz/protect-your-organisation/ai-guide-for-small-businesses/) (fetched). PDF: [Artificial Intelligence for Small Business (PDF, 3.8 MB)](https://www.ncsc.govt.nz/assets/guidance/Documents/Artificial-Intelligence-for-Small-Business_D7.pdf) (not read)
- ASD (Australia) has a matching small-business AI guide with an AI cyber security checklist — [ASD, Artificial intelligence for small business](https://www.cyber.gov.au/business-government/secure-design/artificial-intelligence/artificial-intelligence-for-small-business) (search snippet; fetch timed out, so the checklist items are UNVERIFIED)
- UK NCSC "AI and cyber security: what you need to know" covers AI tool risks and benefits — [NCSC, AI and cyber security](https://www.ncsc.gov.uk/guidance/ai-and-cyber-security-what-you-need-to-know) (search snippet, UNVERIFIED content)
- UK government open letter to business leaders on AI cyber threats — [GOV.UK, AI cyber threats open letter](https://www.gov.uk/government/publications/ai-cyber-threats-open-letter-to-business-leaders) (search snippet, UNVERIFIED content)

### Inferences
- The NZ/AU joint guide is the closest match to the "small team, AI tools" question. Read its PDF checklist before writing the team policy.

### Gaps
- ICO (UK) guidance on AI and data protection for SMEs — not searched.
- ENISA (EU) SME guidance — not searched.
- CISA (US) small-business guidance — not searched.
- OWASP LLM/agentic security guidance (for prompt injection and tool misuse) — not searched.
- NIST AI RMF and generative AI profile — not searched.

## Suggested next steps for the team
1. Check the edition of each Workspace/M365/ChatGPT/Claude plan before setting policy; several controls depend on the plan.
2. Read the NCSC NZ PDF checklist and the ASD checklist; map them to the settings above.
3. Verify the UNVERIFIED items (prices, retention, memory, connectors) on the live vendor pages.
4. Research password manager, GitHub org, DLP, and MFA settings in a second pass.
