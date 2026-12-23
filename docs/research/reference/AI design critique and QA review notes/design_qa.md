# AI-assisted design QA review (design versus build, before and after release)

> **How to read the evidence.** Research date: 2026-12-23. Direct page fetching was blocked (playwright.dev and w3.org failed to resolve, and no other fetch was tried), so **every cited finding below comes from a search-result summary, not from reading the page**. Each is tagged `[SS]`. Open the source and confirm numbers and quotes before putting them on a slide. `(vendor)` marks a company writing about its own product. Dates are the source's publication date where the search showed one. For arXiv papers the month is read from the ID. "date n/s" means the search did not show a date.

## Q1. Which methods are deterministic tools and which are AI judgement, and how should they be combined?

### Takeaway
Pixel diff, rule-based accessibility scanners and token linters give repeatable answers to narrow questions. LLM and vision-model checks cover meaning, flows and "does this look wrong", but with real misses and false alarms, so use them to propose findings that a tool or a person then confirms.

### Cited Findings

**Visual regression (deterministic)**
- Playwright's screenshot assertion compares pixels. `maxDiffPixels` (tolerated differing pixels) is unset by default, the per-pixel colour `threshold` defaults to 0.2 on a 0–1 scale, and default snapshot names include the platform (e.g. `chromium-darwin`). [SS, date n/s] [Playwright: Visual comparisons](https://playwright.dev/docs/test-snapshots)
- Fonts and anti-aliasing differ between machines and operating systems, so third-party guides advise generating baselines in the same container used in CI, and masking dynamic content (timestamps, avatars) instead of raising tolerance. [SS, third-party, date n/s] [testdino visual-regression guide](https://github.com/testdino-hq/playwright-skill/blob/main/core/visual-regression.md)
- A loose budget can hide real change: one project reports a 200-pixel tolerance let a stale text-heavy baseline pass. [SS, single GitHub issue, date n/s] [uikit issue 56](https://github.com/r0hitsharma/uikit/issues/56)
- Build-to-build visual tools (Percy, Chromatic) compare a build with an earlier build, not with the original design file. [SS, third-party vendor blogs, 2026] [UI Verify comparison](https://uiverify.ai/blog/best-visual-regression-testing-tools-2026)

**Design-to-build comparison**
- Applitools Eyes is reported to have a Figma plugin for design-to-code validation (release 10.22, January 2026). Sources disagree on how far rivals offer anything similar. Dedicated design-QA tools (OverlayQA, Uiprobe) advertise comparing live CSS against Figma values. [SS, vendor blogs, 2026] [Sauce Labs comparison](https://saucelabs.com/resources/blog/comparing-the-20-best-visual-testing-tools-of-2026), [Uiprobe (vendor)](https://www.uiprobe.io/learn/best-design-qa-tools-compare-figma-live-websites), [OverlayQA (vendor)](https://overlayqa.com/blog/visual-regression-testing-tools/)
- AI layer on visual diffs (vendor): Percy's Visual Review Agent filters "minor pixel shifts", summarises layout, text, colour and asset changes, keeps filtered diffs viewable under a toggle, and lets reviewers create ignore or always-show rules. It is paid-plan only and limited to comparisons under 13,500 px tall. [SS, vendor, date n/s] [BrowserStack docs](https://www.browserstack.com/docs/percy/ai-agents/visual-review-agent/overview)
- BrowserStack claims the agent cuts review time 3x and filters up to 40% of visual changes. Not independently measured. [SS, vendor, date n/s] [Release note](https://www.browserstack.com/release-notes/en/introducing-percys-visual-review-agent-iqB3J3UT)
- A research system (IterUI) runs a loop of model-detected visual discrepancy, DOM grounding, code edit and re-render check. Its authors note that correcting the remaining visual differences in generated UIs is still hard. [SS, preprint, Dec 2026] [arXiv 2612.30813](https://arxiv.org/pdf/2612.30813)
- Across six frontier vision-language models, visual fidelity was a poor proxy for whether interactions actually work. [SS, preprint, Jul 2026] [UI2App, arXiv 2607.06306](https://arxiv.org/pdf/2607.06306)

**Design tokens and design-system consistency**
- The Design Tokens Community Group published the first stable token format (2025.10) on 28 October 2025. It is a W3C **Community Group** report, not a W3C Standard. It covers theming, aliases, modern colour spaces and component-level references. [SS, Oct 2025] [W3C DTCG announcement](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)
- Hardcoded values can be linted deterministically in code, typically with Stylelint plus `stylelint-declaration-strict-value`. [SS, GitHub PRs, date n/s] [Example setup](https://github.com/NodeSpaceAI/nodespace-core/pull/2663)
- Token linting has holes: raw colours inside custom properties, `rgba()` when functions are ignored, and named colours can slip through, and disable comments can switch the gate off. A legacy codebase can use a baseline that fails only on new violations. [SS, GitHub PRs/issues, date n/s] [PR with custom-property gap](https://github.com/JakobKrummeich/lightspeed-review/pull/20), [PR on token enforcement](https://github.com/nguucode/zweihander/pull/66)

**Accessibility rules versus judgement**
- Automated testing can confirm that alt text exists, but a person must judge whether it conveys the image's meaning. For reflow, scroll bars are detectable but there is no reliable automated test that no content or function was lost. [SS, date n/s] [W3C: Conformance and testing challenges](https://www.w3.org/TR/accessibility-conformance-challenges/)
- GOV.UK: use both automated and manual testing (you will miss issues with automation alone), test with common assistive technologies, meet WCAG 2.2 AA at minimum, start when production code starts, and retest with each new feature in public beta. [SS, date n/s] [GOV.UK Service Manual](https://www.gov.uk/service-manual/helping-people-to-use-your-service/testing-for-accessibility)

**Constraining the AI with deterministic checks**
- In an LLM accessibility checker, most false positives came from incomplete evidence or misreading evidence or rules. Adding tool use removed 30 rule-misreading false positives but introduced 19 false negatives. [SS, preprint, Oct 2026] [InterA11y, arXiv 2610.39488](https://arxiv.org/html/2610.39488v1)
- Per-requirement "atomic rubrics" for interaction agents reportedly reached recall 1.0 with zero false positives on the W3C ACT rules test suite. That is a test suite, not real sites. [SS, UIST 2026] [Targeted Interaction Agents](https://faculty.washington.edu/wobbrock/pubs/uist-26.01.pdf)

### Inferences
(Synthesis by the researcher, not sourced claims.)

| Check | Deterministic tool | AI judgement | Human decides |
|---|---|---|---|
| Unintended change between builds | pixel/visual diff | summarise and group diffs | intended or bug |
| Design versus build | CSS value/token comparison, overlay | "what differs between these two images" | which source is right (design may be outdated) |
| Tokens, design system | token linter, component inventory script | spot look-alike custom components | accept exception or fix |
| Accessibility | axe-style rules, contrast calculator | alt text and label quality, suspected focus order issues | keyboard and screen reader pass, user testing |
| States, edge cases | scripted tests once states are listed | generate the list of states and edge data | is the list complete for this product |
| Content | spell check, string diff against copy deck | tone, consistency, truncation risk, Vietnamese phrasing | final wording |
| Responsive | screenshots at fixed widths, overflow checks | scan screenshots for clipping or overlap | can the task still be completed |
| User flows | recorded end-to-end script | exploratory agent walking the flow | whether behaviour is correct and usable |

Suggested workflow for juniors (a "rules first, AI second, human last" funnel):
1. **Set the reference before release:** link the approved frame, token file, state list, supported viewports and browsers, and record the build ID.
2. **Prepare safe data:** staging build, test account, synthetic content including long Vietnamese strings, empty data and very large numbers.
3. **Run deterministic checks:** visual diff, token lint, accessibility scanner.
4. **Ask AI for candidate findings,** one narrow question per pass (spacing and type; states; content; one WCAG criterion at a time), requiring a screenshot region or DOM evidence for each.
5. **Human verification:** reproduce every AI finding; do a manual keyboard, zoom, screen reader and real-device pass that does not depend on the AI list.
6. **Log, fix, re-test** the same steps on the new build.
7. **After release:** rerun smoke flows and visual and accessibility checks on production with a test account, and watch support reports and analytics for what testing missed.

Once an AI-found bug is confirmed, turn it into a scripted test so the next check is repeatable.

### Gaps
- Nothing retrieved measures how accurately a vision model finds differences between a Figma frame and a built screenshot. Do not quote a figure for this.
- Chromatic's own documentation and any AI feature it has in late 2026 were not checked. One third-party page says it has no AI layer; treat as unverified.
- Figma's own tools for this (Dev Mode, Code Connect, variable linting) were not researched.
- Playwright's planner/generator/healer test agents: no documentation retrieved.

## Q2. What evidence exists on accuracy and coverage (automated accessibility testing, AI agents as testers)?

### Takeaway
Automated accessibility scanners find a large share of issue *instances* but cover few success criteria fully, and published figures range from about 13–40% of seeded barriers to 57% of audit issues depending on method. AI testers still miss many defects (27.4% missed by the best agent in one Nov 2026 benchmark), especially interaction and subtle layout defects, and often raise false alarms.

### Cited Findings

**Automated accessibility testing**
- UK Government Digital Service seeded 142 barriers into a page and ran 13 tools: the best found 40%, the worst 13%. [SS, date n/s, archived copy; original work circa 2017] [GDS tool audit comparison](https://tnaqa.mirrorweb.com/ukgwa/20260506110838mp_/https://alphagov.github.io/accessibility-tool-audit/)
- The 2017 GDS post (10 tools): 29% of barriers were found by none of them; 71% by at least one. Combining tools helps but costs more. The tool counts in the two GDS pages differ (10 versus 13). [SS, 24 Feb 2017] [GOV.UK accessibility blog](https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/)
- Deque (vendor, maker of axe) analysed 2,000+ audits, 13,000+ pages, nearly 300,000 issues: automated tests identified 57.38% of issues by volume. [SS, vendor, 2021] [Deque blog](https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues)
- In the same study, automated issues appeared for only 16 of the 50 WCAG 2.1 A/AA success criteria, and it covered HTML pages only. So 57% of issue volume is not 57% of criteria. [SS, vendor, 2021] [Deque coverage report](https://accessibility.deque.com/hubfs/Accessibility-Coverage-Report.pdf)
- Deque reports 80.39% on average when its semi-automated guided tests are added. [SS, vendor, 2022] [Deque semi-automated report](https://accessibility.deque.com/hubfs/Semi-Automated-Accessibility-Testing-Coverage-Report.pdf)
- W3C: tools "can not determine accessibility, they can only assist"; they can produce false or misleading results and knowledgeable human evaluation is required. [SS, date n/s] [W3C WAI: Selecting tools](https://www.w3.org/WAI/test-evaluate/tools/selecting/), [WAI overview](https://www.w3.org/WAI/test-evaluate/)
- WebAIM Million 2026 (crawl February 2026, automatically detectable errors on top one million home pages): 56.1 errors per page (51 the year before), 95.9% of home pages with detected WCAG failures (94.8% in 2025), low contrast on 83.9% (79.1% in 2025). Six error types (low contrast, missing alt text, missing form labels, empty links, empty buttons, missing document language) make up about 96% of detected errors. [SS, **secondary** for 2026, verify at webaim.org/projects/million] [Nexer summary](https://www.nexerdigital.com/news-and-thoughts/the-webaim-million-report-2026-what-it-tells-us), [WebAIM Million](https://webaim.org/projects/million/)

**LLM accessibility evaluators**
- An LLM repair/detection study reports about 0.50 precision for the LLM agent (many false positives), with higher recall. [SS, preprint, May 2026] [arXiv 2605.27716](https://arxiv.org/html/2605.27716v1)
- A per-criterion agentic WCAG auditor reported one configuration at precision 0.54, recall 0.95: widening the audit raised recall and false positives together. [SS, preprint, Sep 2026] [arXiv 2609.09379](https://arxiv.org/html/2609.09379v1)

**AI agents as testers**
- GUITAR-Bench: 20 web apps, 95 verified GUI defects (injected/synthesised benchmark). Recall across agents ranged from 6.3% to 72.6%; the best (a coding-agent harness with a frontier model, Claude Code with Opus 5.5) still missed 27.4%, despite reaching nearly all defective screens. The best simple-harness model reached 42.1%. Precision was not analysed in the main text. [SS, preprint, Nov 2026] [arXiv 2611.35635](https://arxiv.org/html/2611.35635)
- Same benchmark: display defects are generally easier than interaction defects. Averaged over six simple-harness models: wrong navigation destination 38.9%, detached handler 37.9%, incorrect computation 25.6%, stale or unpersisted state 8.3%, incorrect enabled/disabled state 0.0%. [SS, preprint, Nov 2026] [arXiv 2611.35635](https://arxiv.org/html/2611.35635)
- UI-Lens (general multimodal LLMs on UI display quality): boundary defects were near random guessing on accuracy, with F1 of 22.19% for text overflow, 33.75% container overlap and 42.05% cropped content. Failure modes included flagging normal edge truncation in scrollable UIs and missing sub-pixel truncation. [SS, CVPR 2026] [UI-Lens paper](https://openaccess.thecvf.com/content/CVPR2026/papers/Xiang_UI-Lens_Assessing_General_MLLMs_Potential_to_Automate_UI_Display_Quality_CVPR_2026_paper.pdf)
- A specialised Android method (widget marking plus multimodal reasoning) reports precision 87.6% / recall 86.8% on widget occlusion, but text-truncation recall 72.0% with a precision trade-off. Specialised pipelines do better than a plain prompt. [SS, preprint, Apr 2026] [arXiv 2604.19081](https://arxiv.org/html/2604.19081v1)
- Earlier multi-agent work on non-crash functional bugs in mobile apps: 50–72% precision, 42–52% recall. [SS, preprint, Jul 2024] [arXiv 2407.03037](https://arxiv.org/html/2407.03037)

### Inferences
- "No issues found" from a scanner or an agent is not a pass. Teach it as "no issues found by this method".
- Scanner percentages are not comparable: seeded barriers (GDS), audit issue volume (Deque) and success criteria covered are three different denominators. This is a good teaching example.
- Likely weak spots to assign to humans: state persistence, enabled/disabled logic, calculations, subtle clipping and overflow, meaning of text alternatives, whether focus order makes sense.
- With precision near 0.5 in some studies, a junior should expect to reject many AI findings and must not forward them unverified to developers.

### Gaps
- Much of the agent and LLM evidence is preprints, not confirmed as peer reviewed, and uses benchmarks or injected defects. No study retrieved measures AI-assisted QA by *designers* on real product teams (time saved, escaped defects).
- No independent 2025–2026 replication of scanner coverage was found.
- No evidence retrieved on Vietnamese-language UI or content (diacritics clipping, line height, truncation). Treat as a manual check; this is an inference about risk, not a measured finding.

## Q3. What should a QA finding record, and what must a human verify?

### Takeaway
A usable finding states where, on which build, steps, expected versus actual with a named reference, evidence, severity and whether it was reproduced. A human must verify every AI-raised finding and separately check what tools cannot judge.

### Cited Findings
- Core bug-report fields: issue, expected and actual behaviour, steps to reproduce, severity, priority, environment, affected versions, reporter. [SS, 16 Apr 2024] [EY Design Studio](https://ey.com/en_ca/ey-design-studio/the-art-of-writing-an-effective-bug-ticket--bug-reporting)
- A responsive test record: build, route, viewport, content fixture, interaction steps, expected, observed, evidence, plus which states were not checked. The useful question is whether people can still complete the same task as space changes. [SS, vendor, date n/s] [21st.dev responsive checklist](https://21st.dev/blog/responsive-design-testing-checklist)
- A design QA order: establish the reference, check layout, inspect components and content, exercise responsive behaviour, make a release decision, marking each item pass, fail or not applicable. [SS, vendor, date n/s] [21st.dev design QA checklist](https://21st.dev/blog/design-qa-checklist)
- NN/g severity combines frequency, impact and persistence, on a 0–4 scale (0 not a usability problem, 1 cosmetic, 2 minor, 3 major, 4 catastrophe to fix before release). Ratings from one evaluator are too unreliable; the mean of about three independent raters is satisfactory for many purposes. [SS, date n/s, long-standing Jakob Nielsen article] [NN/g severity ratings](https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/)
- Keyboard: tab to every interactive element, confirm you can tab away (no trap) and that focus is visible. WCAG 2.2 AA 2.4.11 requires the focused item to be at least partly visible. [SS, date n/s] [WAI Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/), [What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- Reflow (1.4.10): no loss of content or function and no two-direction scrolling at 320 CSS px width (equals 1280 px at 400% zoom; exceptions apply for content needing 2-D layout). Text must be resizable to 200% (1.4.4). [SS, WCAG 2.2] [Understanding Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow), [Understanding Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)
- Target size (2.5.8, AA): at least 24 × 24 CSS px, with exceptions including sufficient spacing, inline targets, browser-controlled size and essential presentation (also an equivalent-control exception in the specification; confirm there). [SS, WCAG 2.2] [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- GDS monitoring checks with a screen reader that error messages are identified and say how to fix them; error identification needs manual or detailed testing. [SS, covers 2022–2024] [GOV.UK monitoring report](https://www.gov.uk/government/publications/accessibility-monitoring-of-public-sector-websites-and-mobile-apps-from-2022-to-2024/accessibility-monitoring-of-public-sector-websites-and-mobile-apps-from-2022-to-2024)

### Inferences
(Researcher's proposed template and checklist, built from the findings above. Not an industry standard.)

**Finding template**
ID · screen/route · build/version and date · environment (device, OS, browser, viewport, zoom, theme, language) · account role and test data · steps · expected (with reference: frame link, token name, WCAG criterion or requirement) · actual · evidence (screenshot or recording, DOM/CSS value, scanner rule ID) · severity 0–4 · priority · source (tool / AI / human) · verification status (unverified / reproduced N of N / not reproducible / false positive) · owner · re-test result and build.

**Human must verify:** that each AI finding reproduces; that the cited rule or value really exists (models can misread rules); that the design reference is current; severity and release decision; meaning (alt text, labels, error copy, Vietnamese wording); keyboard and screen reader behaviour; flows involving saved state, permissions, money, deletion; and areas the agent never reached.

**Junior checklist**
1. Reference and build ID recorded.
2. Layout, spacing, type, colour, icons against the frame and tokens.
3. Components: design-system component used, no hardcoded values, no look-alike copies.
4. States: default, hover, focus, active, disabled, selected, loading, skeleton, empty, partial, error, success, offline/timeout, no permission, first use.
5. Edge data: zero, one, many, very long name, unbroken string, missing image, large numbers, date and currency formats.
6. Content: matches approved copy, no placeholder text, Vietnamese diacritics not clipped, no truncation that loses meaning.
7. Responsive: 320 px width, each breakpoint and just either side of it, landscape, 200% text, 400% zoom, on-screen keyboard open, one real phone.
8. Accessibility: run scanner; keyboard only; visible focus; contrast in every state and theme; 24 px targets; labels and alt text meaning; screen reader on the main task including errors.
9. Flows: main task and recovery paths, back button, refresh, double submit; data still there after reload.
10. After release: repeat smoke flows on production; record what was not checked.

### Gaps
- No authoritative (standards body) design QA checklist was found; the design-QA-specific sources retrieved are vendor or professional blogs. No NN/g guidance on design QA handoff appeared.
- NN/g's scale was written for usability problems; applying it to visual or implementation defects is a course choice.

## Q4. Privacy and safety risks of giving screenshots or a live app to AI tools

### Takeaway
Whatever is on screen can end up with the AI provider, and an agent that reads pages can be steered by text on them. Use staging, synthetic data, a separate browser profile, least privilege, and human confirmation for irreversible actions.

### Cited Findings
- Anthropic (vendor): anything visible in a tab Claude works in can be captured in screenshots and become part of the conversation; it advises against use on sensitive sites and suggests a separate browser profile without sensitive accounts. Detection of sensitive input "won't catch everything". [SS, date n/s] [Use Claude in Chrome safely](https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely)
- Anthropic (vendor): isolate computer use from sensitive data and actions, treat web content as untrusted, require human confirmation before irreversible actions, scope permissions. It reports low but non-zero attack success in internal testing. [SS, date n/s] [Computer use docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool), [Best practices](https://claude.com/resources/articles/best-practices-for-computer-and-browser-use-with-claude)
- A 793-episode browser benchmark reports 25% mean attack success across six frontier agent models, ranging from 13% to 43%. These are older models than some now available. [SS, preprint, Jun 2026] [arXiv 2606.05233](https://arxiv.org/pdf/2606.05233)
- Playwright MCP states it is **not a security boundary**; its origin and secrets options guard against model mistakes, not deliberate attack, and origin options do not affect redirects. [SS, vendor docs, date n/s] [README](https://github.com/microsoft/playwright-mcp/blob/main/README.md)
- Community reports: accessibility-tree snapshots can carry injected instructions, and can include input field values (auto-filled passwords), which screenshots show only as dots. Unconfirmed by the maintainer as vulnerabilities. [SS, GitHub issues, date n/s] [playwright-mcp issue 1479](https://github.com/microsoft/playwright-mcp/issues/1479), [credential exposure report](https://github.com/jikig-ai/soleur/issues/7947)
- Joint Five Eyes guidance "Careful adoption of agentic AI services": limit agent privileges to the minimum needed, for only the needed time, and use sandboxed environments. [SS, 30 Apr 2026] [PDF](https://media.defense.gov/2026/Apr/30/2003922823/-1/-1/0/CAREFUL%20ADOPTION%20OF%20AGENTIC%20AI%20SERVICES_FINAL.PDF)
- Vietnam: the Personal Data Protection Law (91/2025/QH15) and Decree 356 took effect on 1 January 2026, replacing Decree 13/2023. Cross-border transfer is defined broadly and includes cloud-based processing, with a transfer filing to the Ministry of Public Security within 60 days (exemptions exist). [SS, law-firm summaries, early 2026] [PwC Vietnam](https://www.pwc.com/vn/en/publications/2026/20260128-new-rules-personal-data-protection.pdf), [China Briefing](https://www.china-briefing.com/china-outbound-news/vietnam-personal-data-protection-regulation-decree-356), [EY Vietnam](https://www.ey.com/en_vn/technical/tax/tax-and-law-updates/legal-alert-march-2026-decree-no-356-2025-nd-cp-providing-detailed-guidance-for-implementation-of-personal-data-protection-law)

### Inferences
- A production screenshot with real names, phone numbers, addresses or order history sent to a cloud AI tool is likely processing of personal data and may be a cross-border transfer. This is not legal advice; ask the company's legal or security owner.
- Rules to teach: use only tools the company has approved; staging with synthetic data; blur or replace personal data before uploading; never give real admin or payment accounts; separate browser profile; no irreversible actions without a person confirming; unreleased designs are confidential too; keep secrets out of prompts, snapshots and logs.
- User-generated content in a test app (reviews, chat messages) is a possible injection route for an agent walking the flow.

### Gaps
- Data retention and training-use terms of specific design and testing tools were not checked. Check each tool's current terms.
- No NCSC or OWASP guidance specifically on test accounts or screenshot uploads was found.
- How Vietnam's law treats screenshots sent to AI tools was not addressed by any source retrieved; the official legal text was not read.
