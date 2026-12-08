# Gaps in workspace setup: verified facts for a small team without security staff

Research date: 2026-12-07. Scope: the gaps left by `workspace_setup.md`. Official pages first. Nothing was logged into or signed up for. Each finding is tagged **fetched** (read on the official page), **snippet** (seen only in search results), or **unverified** (not confirmed on a page). Where a page could not be read, that is stated.

## Q1. Claude Team: training default, retention, SSO, connectors, sharing, memory, price, minimum seats

### Takeaway
Claude Team has a clear price and a two-member minimum (fetched). Training use needs user feedback or an explicit opt-in, and owners can turn off the feedback path (fetched). Retention, SSO setup, connector controls, sharing and memory were not confirmed on fetched pages.

### Cited Findings
- Standard seats are listed at $25 per member per month billed monthly, or $20 billed annually. Premium seats are $125 monthly or $100 annually. US prices, excluding tax, vary by region — [Anthropic, Claude plans pricing support article](https://support.claude.com/en/articles/9266767) (fetched)
- "Team plans require a minimum of two members." Team plans support up to 150 seats — [same page](https://support.claude.com/en/articles/9266767) (fetched)
- Single Sign-On (SSO) and Domain Capture are listed under advanced identity and access management. The page does not describe setup requirements — [same page](https://support.claude.com/en/articles/9266767) (fetched)
- "By default, we will not use your inputs or outputs from our commercial products" to train models. Training use happens if the user explicitly reports feedback or bugs, or otherwise chooses to allow it — [Anthropic privacy help](https://privacy.claude.com/en/articles/7996868) (fetched)
- Owners of a Team or Enterprise plan can disable member feedback submission to Anthropic in Organization settings > Data and Privacy ("Rate chats") — [same page](https://privacy.claude.com/en/articles/7996868) (fetched)
- Primary Owner manages the account and its data, including data exports — [Anthropic, Who owns and manages the data of my team?](https://support.claude.com/en/articles/9265372) (snippet from earlier pass; re-check if relied on)
- Data retention period, deletion, audit logs, memory, and connector admin controls: not found on any page read in this pass — unverified

### Inferences
- The training default for Team is "off unless the user gives feedback or opts in." The owner can also close the feedback route for the whole team. That is one setting to write into the team policy.
- Price for a 5-person team on monthly Standard is about $125/month (5 × $25), or $100/month on annual billing. Arithmetic from the fetched list price, not a vendor quote.

### Gaps
- Retention period for Team chats and deletion timelines — not found.
- Memory on/off for Team admins — not found.
- Connector (app/MCP) admin controls and sharing controls for Team — not found on fetched pages.
- SSO setup requirements (which identity provider, whether it needs an Enterprise plan) — not found.

## Q2. ChatGPT Business: price, minimum seats, SSO, MFA, connector/app admin controls, retention

### Takeaway
The official pricing page was read through a redirect. It gives the seat range and billing options, but no Business price or SSO/MFA/retention detail appeared in the readable text. Those are unverified.

### Cited Findings
- openai.com/chatgpt/pricing redirects to chatgpt.com/pricing. The readable text says "Each Business workspace supports 1–200 seats," and that monthly plans exist for Business and annual plans for Business and Enterprise — [ChatGPT pricing](https://chatgpt.com/pricing) (fetched; the price cards showed Free, Go, Plus and Pro figures only, and the page text was truncated)
- Business data is "excluded from training by default" and is encrypted in transit and at rest; "OpenAI won't train on your workspace's data" — [OpenAI, Managing data in ChatGPT Business](https://help.openai.com/en/articles/8798634-managing-data-in-chatgpt-business) (fetched, from the earlier pass)
- Admins cannot disable shared links workspace-wide. That control is Enterprise-only per the same page — [same page](https://help.openai.com/en/articles/8798634-managing-data-in-chatgpt-business) (fetched, earlier pass)

### Inferences
- The seat cap of 200 is a real limit for a small team but not a problem for one. A team above 200 would need Enterprise.

### Gaps
- Business price per user per month — not shown in the readable pricing text. Check the live pricing page before setting a budget.
- Minimum seats — the pages read gave none. Unverified.
- SSO, MFA enforcement, connector/app admin controls, and retention controls — not on the pages read. The enterprise privacy page lists retention for Enterprise, not Business (snippet, earlier pass). Unverified.

## Q3. Google Workspace Business Standard: Gemini controls (service on/off, history, sharing), price

### Takeaway
The Gemini "Feature access" panel is documented only for Enterprise and education editions, not Business Starter, Standard or Plus (fetched). The Gemini app itself can be switched off, and Business Standard is listed in one snippet as supporting it. Price is about $16.80 per user per month monthly, or $14 on an annual contract (snippet, conflicting sources).

### Cited Findings
- Feature access for Gemini in Workspace apps is "Available only with these editions": Enterprise Standard, Enterprise Plus, Teaching and Learning add-on, Education Plus, and Google AI Pro for Education. Business Starter, Business Standard and Business Plus are not in the list — [Google Workspace Admin Help, manage access to Gemini features](https://knowledge.workspace.google.com/admin/gemini/manage-access-to-gemini-features-in-workspace-services?hl=en) (fetched)
- That page has no statements on history, sharing, or training. Its menu links to "Manage Gemini in Workspace conversation history settings" and "Turn conversation sharing on or off" — same page (fetched; link titles only)
- Gemini app (gemini.google.com) can be switched off in the Admin console under Generative AI > Gemini app. Google says changes can take up to 24 hours. Business Standard is listed among the editions in a search result — [Google, Turn the Gemini App on or off](https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/turn-the-gemini-app-on-or-off?hl=en) (snippet; the page was not fetched)
- The Gemini app switch "has no effect on other AI features in Google Workspace services." There is no admin control for the Gemini mobile app; use device management — [Google, Turn access to gemini.google.com on or off](https://support.google.com/a/answer/14571493?hl=en) (snippet)
- Business Standard list price: $16.80 per user per month on monthly billing, $14 on a 1-year contract. Some regional pages show lower promotional prices, one limited to the first 20 users for 12 months — [Google Workspace business editions AI and pricing update](https://knowledge.workspace.google.com/admin/billing/ai-features-and-pricing-updates-for-google-workspace-business-editions?hl=en) and [Google Workspace pricing](https://workspace.google.com/pricing) (snippets; sources conflict, so confirm in the admin console)

### Inferences
- On Business Standard, the admin probably cannot switch Gemini off inside Gmail, Docs and Drive individually. The reliable central lever is turning off the Gemini app itself. Confirm in the admin console before writing policy.
- The sharing and history controls are user-facing guides, so they are controlled by each user, not by an admin, unless the admin console shows otherwise. Not verified.

### Gaps
- Whether the Business Standard admin console shows any Gemini "Feature access" panel — the official list says no. Verify in the console.
- Memory, connector, and training-use controls for Gemini on Business plans — not found.
- Sharing controls for Gemini conversations for Business admins — not found.

## Q4. Microsoft 365 Copilot Business: admin controls over data access and web search; oversharing

### Takeaway
The Microsoft licence page (fetched, updated 2026-12-04) says Copilot is available with Microsoft 365 E7 or as an add-on to eligible plans. The Copilot Business FAQ could not be read. Oversharing controls exist in SharePoint Advanced Management and Purview, but most guides are for E3 + SAM or E5. No Copilot Business-specific web-search control was confirmed.

### Cited Findings
- Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education plans. Users also need licences for the Microsoft 365 apps they use with Copilot — [Microsoft Learn, What you need to use Microsoft Copilot](https://learn.microsoft.com/en-us/copilot/plan/copilot-license-options) (fetched)
- Launch pricing of $21 per user per month, up to 300 seats per tenant, and promotional pricing before 1 July — [Microsoft Learn Copilot Business FAQ](https://learn.microsoft.com/microsoft-365/copilot/copilot-business-faq) and [Microsoft Tech Community pricing post](https://techcommunity.microsoft.com/t5/microsoft-365-copilot-blog/act-now-lock-in-current-pricing-on-microsoft-365-copilot/ba-p/4502628) (snippets; the FAQ fetch returned the licence page instead; sources conflict on the figure)
- SharePoint Advanced Management's Restricted Access Control limits a site to members of designated groups, "overriding existing permissions and sharing links for everyone else." Restricted Content Discovery keeps a site's content out of Copilot and tenant-wide search without changing access — [Microsoft Tech Community, security and governance](https://techcommunity.microsoft.com/t5/microsoft-365-copilot-blog/security-and-governance-innovations-for-microsoft-365-copilot/ba-p/4476172) (snippet)
- Purview data loss prevention for Copilot prompts can block sensitive data from being sent as web queries. Microsoft says it is available to all Microsoft 365 Copilot and Copilot chat users — [Microsoft Learn, SharePoint Copilot best practices](https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices) (snippet)
- Purview DSPM Activity Explorer can review Copilot prompts and responses and web search keywords — same search result set (snippet)

### Inferences
- An "oversharing" check is needed before turning Copilot on for a team. If old SharePoint or Drive sharing is broad, Copilot will surface content that staff could already reach but never found.
- The Copilot Business web-search toggle, if it exists, is not confirmed. Treat DLP as the documented control, pending the admin page for the actual plan.

### Gaps
- Copilot Business FAQ fetch: minimum seats and exact price in the user's market — not confirmed.
- Whether SharePoint Advanced Management and Purview DLP are included in Copilot Business or need E3/E5 — not verified. Check the licence comparison page.
- Memory and retention admin controls for Copilot Business — not found.

## Q5. Claude desktop / Cowork and browser agents: folder access, approval, site permissions

### Takeaway
Cowork's safety page (fetched) says local access is limited to folders the user connects, and that Claude asks before permanently deleting files in those folders. The approval level depends on the mode chosen. Network egress limits do not cover web fetch, web search, MCP tools or Claude in Chrome. Team and Enterprise owners can turn off web search and Claude in Chrome for the organisation.

### Cited Findings
- Claude reaches the computer "only for the folders you've connected." Computer use "isn't limited to those folders" — [Anthropic, Using Cowork safely](https://support.claude.com/en/articles/13364135-using-cowork-safely) (fetched)
- Claude asks before permanently deleting files in connected folders, but not before deleting files a task keeps for itself — same page (fetched)
- Modes: "Automatically approve" reviews actions for safety before they run, but connector tools set to "Always allow" are not screened "unless the connector marks the tool as destructive." "Skip all approvals" means nothing checks Claude's actions. Manual approval is recommended for sensitive files, accounts or sites, new tools or sites, and actions hard to undo — same page (fetched)
- Computer use: Claude "asks for your permission before accessing each application" — same page (fetched)
- Browser: "Extend internet access only to sites you trust." Network egress permissions "don't apply to the web fetch or web search tools or MCPs, including Claude in Chrome." Detection of passwords, card details and one-time codes "isn't complete" — same page (fetched)
- Team and Enterprise owners can turn off web search for Cowork and Chat under Organization settings > Capabilities, or turn off Claude in Chrome under Organization settings > Claude in Chrome — same page (fetched)
- Team and Enterprise: an admin setting controls whether members can skip per-task approval for write-capable connector tools. Off by default — [Anthropic, Cowork for Team and Enterprise plans](https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans) (snippet; not fetched)
- Known issues reported by users (not confirmed by Anthropic): "Always allow" on a folder prompt still prompting on later operations; no way to revoke folder access at runtime — [search results on Cowork folder permissions](https://claude.com/docs/cowork/3p/local-access) (snippet; third-party and user reports, unverified)

### Inferences
- For non-technical staff, the safest default is Manual approval, one dedicated working folder, and web search and Claude in Chrome turned off for the organisation unless needed.
- Folder access can reach any file the OS account can read in an attached folder. Keep client folders out of Cowork.
- Computer use and Claude in Chrome have different limits from folder access. Each needs its own check.

### Gaps
- Claude in Chrome permissions guide (per-site approval) — not fetched. The search result for it exists: support.claude.com article 12902446. Unverified.
- ChatGPT agent or Gemini agent modes, and other browser agents — not researched in this pass.
- Whether the "Always allow" and runtime-revoke issues are fixed — not checked.

## Q6. GitHub organisation: restrict repo creation and visibility to owners, enforce 2FA, Secret Protection price

### Takeaway
Owners control whether members can create repos and what kind (fetched). Private-only creation is an Enterprise Cloud option, per the same page. Visibility changes to existing repos are not stopped by the creation setting. Owners can require 2FA; members without it keep their seat but lose access (fetched). Secret Protection is listed at $19 per active committer per month in GitHub's 2025 launch post (snippet); not re-checked on the current pricing page.

### Cited Findings
- Owners decide whether members and GitHub Apps can create repositories at all. If allowed, owners choose public and private, or public only. Owners can limit members to private repositories — [GitHub Docs, Restricting repository creation in your organization](https://docs.github.com/en/organizations/managing-organization-settings/restricting-repository-creation-in-your-organization) (fetched)
- "Organizations using GitHub Enterprise Cloud can also restrict members to creating private repositories only." The page implies that restricting to private only needs Enterprise Cloud — same page (fetched; wording is slightly inconsistent across sections)
- "Organization owners can always create any type of repository." — same page (fetched)
- "does not prevent changing the visibility of existing repositories." A separate page covers visibility changes, not read — same page (fetched)
- Owners require 2FA in the organisation's Authentication security section: "Require two-factor authentication for everyone in your organization." Members without 2FA "will not be able to access your organization's resources," and "will retain membership even without 2FA, including consuming seats." Outside collaborators without 2FA "will be removed from the organization" — [GitHub Docs, Requiring two-factor authentication in your organization](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization) (fetched)
- Secret Protection: $19 per month per active committer, per GitHub's April 2025 changelog; Code Security is $30. An active committer is one whose commits were pushed to a repository with the product enabled in the last 90 days — [GitHub changelog, Introducing GitHub Secret Protection and GitHub Code Security](https://github.blog/changelog/2025-03-04-introducing-github-secret-protection-and-github-code-security/) and [GitHub Docs, estimate price](https://docs.github.com/en/code-security/how-tos/secure-at-scale/configure-organization-security/configure-specific-tools/estimating-the-price-of-secret-protection) (snippets; price not re-checked for December 2026)

### Inferences
- The "private repositories only" option is stated as requiring Enterprise Cloud. A small org on a lower GitHub plan should check Member privileges in its own settings to see which repository-creation options it actually offers. Not verified for each plan.
- 2FA enforcement does not remove a person from the seat count. A team should remove inactive members manually.
- At 5 active committers, Secret Protection would be about $95/month ($19 × 5), from the launch price. Arithmetic only.

### Gaps
- Whether Secret Protection is offered on the Team plan at the stated price — not verified on the current pricing page.
- Restricting repository visibility changes — separate page not read.
- Password manager team-vault and browser DLP for AI sites — not researched in this pass.

## Summary of what was verified

| Area | Verified (fetched) | Snippet or conflicting | Still unverified |
|---|---|---|---|
| Claude Team | price, 2-member minimum, 150 seat max, training default, owner can disable feedback | Team admin skip-approval setting | retention, SSO setup, connectors, sharing, memory |
| ChatGPT Business | 1–200 seats, monthly and annual billing, no training by default | retention for Enterprise only | price, SSO, MFA, connectors, retention |
| Google Workspace (Business Standard) | Feature access panel limited to Enterprise and education editions | Gemini app switch; price $16.80 monthly / $14 annual, conflicting | memory, connectors, sharing controls |
| Microsoft 365 Copilot Business | licence path (E7 or add-on) | $21 launch price (conflicting); SAM and DLP controls | FAQ, minimum seats, web-search control, retention |
| Cowork and browser agents | folder limit, delete prompt, approval modes, egress scope, admin web-search and Chrome toggles | admin skip-approval setting for connectors | Claude in Chrome per-site rules; other agent products |
| GitHub | repo creation options, owner exemption, Enterprise Cloud limit, 2FA enforcement | Secret Protection $19 per active committer | current Secret Protection price, Team plan availability |

## Suggested next steps
1. Confirm the Google Business Standard admin console directly, since the official edition list says the Feature access panel is not included.
2. Read the Copilot Business FAQ and licence comparison to confirm price, seats, and which admin controls apply.
3. Check the ChatGPT Business price and SSO/MFA on the live pricing page or a logged-in admin view (not done here, to avoid logging in).
4. Read the Claude in Chrome permissions guide (support article 12902446) before setting browser-agent rules.
