# Lesson 5 review against current AI prototyping evidence (2026-12-08)

Follows [company evidence](2026-12-08-ai-prototyping-company-evidence.md). Pages were read through a summarising fetch tool: open the original before quoting it word for word.

## Verdict

The core is sound: give AI the design system first, fix at the right layer, a prototype is not proof, use fake data. The lesson teaches **one kind** of prototype (systematic, close to the real product) and never asks what the prototype is for.

| # | Lesson says or skips | Evidence says | Change |
|---|---|---|---|
| 1 | Starts at Rules. Never asks what question the prototype answers or who will see it | NN/g: match fidelity to the discussion. WRI: polish before the problem is clear narrows thinking. Houde and Hill (1997): a prototype explores role, look and feel, or implementation | Add. Biggest gap |
| 2 | Design system always goes in first | WRI deliberately used rough sketches to widen options | Say when One View does not apply |
| 3 | Context matters more than the prompt | NN/g: detailed prompts, realistic mock data and an attached Figma frame all raised quality | Soften the claim; add reference screen and mock data to the build inputs |
| 4 | Review against rules and inventory | NN/g: outputs still had weak hierarchy, poor contrast, uneven spacing | Add these three to Review |
| 5 | Public repo means public data | Real incidents and an audit (below) | Add evidence; add secrets and default-public tools |

## Real examples

| Example | What happened | Limit | Use for |
|---|---|---|---|
| [WRI Product Studio](https://www.wri.org/update/how-wri-product-studio-using-ai-sharpen-product-discovery), 2026-09 | Dozens of rough AI concepts, five kept, 46 practitioners ranked them; one got 11 "most valuable" votes and no "least valuable" | Project update, not a study; article says all five tested well | Rough prototype, answers "which idea" |
| [Adobe Firefly](https://adobe.design/ideas/unexpected-lessons-from-an-ai-assisted-prototyping-experiment) | 1 PM, 3 engineers, 1 designer built two features in the real codebase in 8 business days; building exposed timing, state and accessibility issues static mocks missed; merged after engineering review | One team, author says no finished playbook; no date on the page | Code prototype, answers "how does it behave" |
| [NN/g](https://www.nngroup.com/articles/ai-prototyping/), 2025-10 | Redesigned a real profile page with three kinds of AI tools and three prompt levels, compared with their designers | No counts of tools, runs or raters on the page | Input quality, review |
| [RedAccess via Security Boulevard](https://securityboulevard.com/2026/05/thousands-of-vibe-coded-apps-exposing-corporate-personal-data-redaccess/), 2026-05 | About 380,000 public AI-built apps and assets found; about 5,000 held sensitive company data; some tools defaulted to public | Vendor's own figures, method not described, platforms dispute them | Share |
| [Deng, Fan, Meng, arXiv 2606.23130v4](https://arxiv.org/html/2606.23130v4), 2026-09 | 182 of 200 audited deployed vibe-coded web apps had at least one vulnerability | Preprint; open-source apps with backends, not static prototypes | Why a prototype is not production code |

## Numbers already on the slides

| Claim | Check |
|---|---|
| BILL, input tokens down 45% | Matches (input tokens; four tasks, one run each, own engineers judged). The older evidence file says "total": wrong |
| Vercel, 39 against 91, six pages | Matches (failures counted by code checks) |
| Atlassian, about 70% in one pass from a screenshot | Matches; no method given |
| Uber, specs for three platforms under 2 minutes | Matches [Uber's post](https://www.uber.com/us/en/blog/automate-design-specs/) (seen as a search summary only). The lesson has no link. It is about writing specs, not prototyping |

## Not verified

- Figma 2026 AI report (61% of "product builders" build interactive prototypes, up from 10%): PDF too large to read. Do not use.
- WhatsApp, Miro, Adobe write-up from Into Design Systems: paywalled.
- Houde and Hill: only a search summary was read ([PDF](https://creativetech.mat.ucsb.edu/readings/Prototypes_prototype.pdf)).
- No independent study found that measures the rules, shell, flow, build order.
