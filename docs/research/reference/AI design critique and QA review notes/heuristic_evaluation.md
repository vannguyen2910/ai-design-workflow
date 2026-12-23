# AI-assisted heuristic evaluation of user interfaces

Researched 2026-12-23. **Access limit:** direct fetch failed for arxiv.org, measuringu.com and people.eecs.berkeley.edu (hosts not reachable from this session), so **no primary source was opened in this pass**.
Tags: **[SS]** = read only as a search-engine summary. **[IN]** = taken from an earlier internal note in this repo. Every number needs checking against the original before it goes on a slide.

## Q1. Accuracy, false positives, duplicates, severity agreement, run-to-run consistency

### Takeaway
Results range widely with model, input, matching rule and definition of "correct", so there is no single "AI accuracy" figure. The recurring pattern is partial overlap with experts, more false alarms and duplicates, weak severity agreement, and output that changes between runs. The best results reported are for human plus AI.

### Cited Findings

**Re-check of the GPT-4o study (Guerino et al., INTERACT 2025; arXiv June 2025)**
- Model GPT-4o, 20 screenshots of one system, compared with experts: 21.2% of expert-found issues were also found by GPT-4o, and GPT-4o raised 27 new issues. [SS] — [arXiv 2506.16345](https://arxiv.org/pdf/2506.16345)
- The same summary says most issues from both sides were severity 2 or 3 and that GPT-4o's severity "resembled" the experts'. This is a similarity of distributions, not per-issue agreement; no kappa against experts appeared. It also reports false positives from hallucination and from predicting what the screenshot does not show. [SS] — [arXiv 2506.16345](https://arxiv.org/pdf/2506.16345)
- GPT-4o did better on "match with the real world" and "aesthetic and minimalist design", and struggled with flexibility/efficiency and control heuristics. [SS] — [arXiv 2506.16345](https://arxiv.org/pdf/2506.16345)
- Counts recorded earlier: 14 of 66 expert problems matched (three experts); 111 raw findings, 43 duplicates, 68 unique; 27 false positives, reported as 24.3%; one run. [IN] — [arXiv 2506.16345](https://arxiv.org/abs/2506.16345)

**Other heuristic-evaluation comparisons**
- Zhong, McDonald, Hsieh, "Synthetic Heuristic Evaluation" (preprint, July 2025; GPT-4 per internal note), two mobile apps: AI found 73% and 77% of usability issues against 57% and 63% for five experienced evaluators. [SS] — [arXiv 2507.02306](https://arxiv.org/abs/2507.02306). The internal note records "many non-issues" and that the paper gives 77% in one place and 78% in another. [IN]
- "Will AI also replace inspectors?" (SBQS 2025; arXiv Oct 2025), ChatGPT and Gemini, screenshots, Nielsen heuristics: human inspectors precision .917, recall .567; false positives 18 (ChatGPT) and 13 (Gemini), more than inspectors; duplicate reports 30 (ChatGPT) and 8 (Gemini); humans + Gemini precision .880, recall .843, F1 .861. The precision difference from humans was significant for ChatGPT (p = .042), not for Gemini (p = .105). Exact model versions and sample size did not appear. [SS] — [arXiv 2510.17056](https://arxiv.org/pdf/2510.17056), [SBC copy](https://sol.sbc.org.br/index.php/sbqs/article/download/38990/38762/)
- Farias et al. (SAST 2026), **GPT-5.4**, 12 web UIs, Nielsen heuristics, against expert-derived ground truth, screenshots only: few-shot gave the best balance (F1 = 0.51, precision 0.40, κ = 0.193); chain-of-thought gave the highest recall (0.76) with more false positives; all strategies stayed in "slight agreement". High recovery for H8 and H10; frequent unsupported predictions for H4, H5, H6 (affected by uneven ground truth). [SS] — [SBC](https://sol.sbc.org.br/index.php/sast/article/view/45855), [PDF](https://cbsoft.sbc.org.br/2026/data/papers/sast/An%20Exploratory%20Study%20on%20Prompting%20Strategies%20for%20LLM-Assisted%20Heuristic%20Evaluation%20of%20Web%20User%20Interfaces.pdf)
- Lubos et al., multimodal LLMs on Nielsen heuristics with severity ranking (arXiv Aug 2025, revised April 2026): the earlier version reports agreement with experts near or below zero in places, with at least one model reaching fair agreement (0.2 ≤ κ < 0.4) per expert. Numbers may differ in the revision. [SS] — [arXiv 2508.16165](https://arxiv.org/html/2508.16165v2), [arXiv 2604.25420](https://arxiv.org/pdf/2604.25420)
- Duan et al. (CHI 2024), GPT-4 on Figma mockups passed as **JSON**, 12 UIs, 12 design experts: 100 violations in total from both; 29 found by both, 9 only by GPT-4, 62 only by experts. [SS] — [arXiv 2403.13139](https://arxiv.org/pdf/2403.13139). A secondary page gives precision 0.63 vs 0.85 (GPT-4 vs humans) and recall 0.67 vs 0.61; these do not obviously fit the counts and are unconfirmed. [SS] — [alphaXiv](https://www.alphaxiv.org/abs/2403.13139)
- Baymard Institute (2023, old model), GPT-4, 12 pages, compared with 6 UX professionals: about 80% error rate (19.9% of suggestions accurate) and only 14–26% of actual UX issues found. [SS] — [Baymard](https://baymard.com/blog/gpt-ux-audit)
- A UX Tigers roundup (Oct 2025) cites Gemini 2.5 Flash finding 82 problems with 17% false positives vs about 7% for human experts. Secondary; underlying study not identified. [SS] — [UX Tigers](https://www.uxtigers.com/post/ux-roundup-20251027)

**Adjacent: AI analysing usability-test video (NOT heuristic evaluation)**
- MeasuringU (May 2026), one video, four human researchers: ChatGPT found 60–71% and Gemini 33–60% of each researcher's problems; AIs raised 11 problems no researcher had (validity unresolved). [SS] — [MeasuringU](https://measuringu.com/ai-vs-human-usability-problem-analysis-of-a-video/). Search summaries disagree on the model version (ChatGPT-5.4 Thinking vs 5.6).
- MeasuringU replication (Lewis & Sauro, 11 Aug 2026), one OpenTable reservation video: AI found 3 of 4 problems one researcher reported and raised 6 false alarms; mean any-2 agreement across four ChatGPT runs and the researcher was 35%; relying only on the repeated AI runs would have missed a quarter of real problems. [SS] — [MeasuringU](https://measuringu.com/does-ai-find-real-usability-problems-a-replication/)

**Consistency between runs**
- Platt, Luchs, Nizamani (arXiv Dec 2025), GPT-4o doing heuristic evaluation of **source code**, independent sessions as raters: issue detection average pairwise Cohen's κ ≈ 0.50, exact agreement 84%; severity exact agreement about 56%, weighted κ about 0.6. This is AI agreeing with itself, not with experts. [SS] — [arXiv 2512.04262](https://arxiv.org/html/2512.04262v1). An aggregator adds Krippendorff's α near zero for severity; unconfirmed. [SS] — [emergentmind](https://api.emergentmind.com/papers/2512.04262)

**Human baseline (humans also disagree)**
- Jacobsen, Hertzum & John (1998), four evaluators on the same usability-test videos: only 20% of 93 problems found by all four, 46% by just one; for severe problems 41% and 22%. [SS] — [record](https://researchprofiles.ku.dk/en/publications/the-evaluator-effect-in-usability-studies-problem-detection-and-s/)
- Hertzum, Molich & Jacobsen (2014): participants reported on average 33% of the problems reported by their group; 24% (moderated) and 30% (unmoderated) of multiply-reported problems were rated critical by one and minor by another. [SS] — [record](https://ideas.repec.org/a/taf/tbitxx/v33y2014i2p144-162.html)

### Inferences
- **The 24.3% needs care.** 27 / 111 = 24.3%, so it is a share of *raw* findings. Of 68 *unique* findings (14 matched + 27 new + 27 false), 27 false = 39.7%. My arithmetic from [IN] counts; verify in the paper. For teaching: "about 1 in 5 expert problems found; false positives 24% of raw output, roughly 4 in 10 unique findings".
- 73–77% (Zhong) and 21% (Guerino) are not comparable: different denominators (pooled issue set vs expert list), apps, models and matching. Do not present them as a trend.
- Newer models do not clearly remove the problem: the GPT-5.4 study still reports precision 0.40 and κ 0.19, though with a different ground truth, so it is not a like-for-like model comparison.
- "Severity looks similar on average" does not show AI rates the same issue the same way. Severity should stay a human decision.

### Gaps
- No kappa against experts for the GPT-4o study.
- No severity-agreement figure (AI vs expert, per issue) that I could confirm from any heuristic study.
- No confirmed run-to-run figure for screenshot-based heuristic evaluation. A blog summary says Zhong et al. found "perfect consistency" across repeats; unverified, so not used.
- No peer-reviewed study found on evaluating Vietnamese-language interfaces.
- No study found comparing junior evaluators with AI against junior evaluators alone on real skill or accuracy.

## Q2. What input helps

### Takeaway
Screenshots alone are the weakest setup tested. Examples (few-shot), visual prompting and page code help in specific tasks, but evidence for flows and live agent walkthroughs in heuristic evaluation is thin.

### Cited Findings
- UICrit (UIST 2024; 983 mobile UIs, 3,059 critiques, seven designers): few-shot plus visual prompting improved LLM design feedback by 55% over zero-shot, still below human evaluators. A grid overlay did worse than no visual prompt. [SS] — [arXiv 2407.08850](https://arxiv.org/html/2407.08850v3)
- Follow-up on iterative visual prompting (Dec 2024): localisation stays weak; IoU rose from 0.120 (Gemini) and 0.233 (GPT-4) zero-shot to about 0.35 with the full pipeline. [SS] — [arXiv 2412.16829](https://arxiv.org/html/2412.16829v2)
- SAST 2026 (GPT-5.4): few-shot best for precision and agreement; chain-of-thought for recall. Authors call for DOM, accessibility trees and interaction logs. [SS] — [ResearchGate](https://www.researchgate.net/publication/415290718_An_Exploratory_Study_on_Prompting_Strategies_for_LLM-Assisted_Heuristic_Evaluation_of_Web_User_Interfaces)
- MDPI Applied Sciences (2026), Gemini with screenshot + HTML + retrieved government UI guidelines on synthetic pages with injected defects: for one defect type, precision/recall were 0.842/0.805 (both), 0.744/0.805 (HTML only), 0.650/0.225 (screenshot only). Table headers were garbled and the abstract's MCC (0.87) does not match the table's best (0.772). [SS] — [MDPI](https://www.mdpi.com/2076-3417/16/23/11951)
- Duan et al. (CHI 2024): the JSON input could not capture violations that need the rendered image (8 expert-only violations needed advanced visual understanding). The plugin assessed one static mockup at a time, and feedback got less accurate as designs were iterated. [SS] — [arXiv 2403.13139](https://arxiv.org/pdf/2403.13139)
- NN/g's AI-prototyping evaluation found longer prompts with clear design requirements gave better *generated designs* (this is about generation, not evaluation). [SS] — [NN/g](https://www.nngroup.com/articles/ai-prototyping/). An older NN/g status update on AI design tools reported that more context did not improve response quality. [SS] — [NN/g](https://www.nngroup.com/articles/ai-design-tools-update-2/)
- Agent-based systems exist (UXAgent, CHI EA 2025; a human-in-the-loop multi-agent cognitive walkthrough demo, AVI 2026), but no confirmed head-to-head with screenshot-only heuristic evaluation appeared. [SS] — [UXAgent](https://arxiv.org/pdf/2504.09407), [ACM](https://dl.acm.org/doi/10.1145/3811427.3811500)

### Inferences
- A practical input pack for juniors: ordered screenshots of one flow with each step labelled, the user and task, platform, business constraints, the heuristic list, two or three example findings in the wanted format, and HTML or accessibility tree where available. The examples and code parts have some evidence; the context parts are reasonable practice rather than proven.
- Code and image are complementary: code carries structure, the image carries visual hierarchy.

### Gaps
- No controlled study isolating the effect of adding user/task/business context to heuristic evaluation.
- No confirmed comparison of single screens vs whole flows, or live walkthrough vs screenshots.

## Q3. Recommended workflow

### Takeaway
Treat AI as one extra, over-eager evaluator: humans inspect independently, AI runs more than once, findings are merged and each one verified, and humans set severity.

### Cited Findings
- NN/g (Moran & Gordon, 2023): use three to five independent evaluators; heuristic evaluation does not replace user research; a heuristic violation is not necessarily a real problem. Recorded as read in the original in an earlier session. [IN] — [NN/g](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/)
- NN/g (Nielsen, 1994): severity combines frequency, impact and persistence on a 0–4 scale; average about three raters. [IN] — [NN/g](https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/)
- Human + AI beat either alone on F1 in the SBQS 2025 study (.861 with Gemini). [SS] — [arXiv 2510.17056](https://arxiv.org/pdf/2510.17056)
- MeasuringU (Aug 2026, video analysis): treat AI like an overly enthusiastic junior researcher, not a trusted expert; run it several times but do not rely on those runs alone. [SS] — [MeasuringU](https://measuringu.com/does-ai-find-real-usability-problems-a-replication/)
- Platt et al. (Dec 2025): severity judgments vary and need human oversight. [SS] — [arXiv 2512.04262](https://arxiv.org/html/2512.04262v1)
- Baymard reports a vendor tool (UX-Ray) at 95% accuracy by limiting AI to detecting design patterns and leaving judgment to research-based rules; secondary and vendor self-reported. [SS] — [summary](https://www.hci.today/en/news/32)

### Inferences
Suggested course workflow (my synthesis, not tested as a whole in any study found):
1. Fix scope: user, task, flow, platform, heuristics.
2. **Human inspects first**, alone, so AI output does not anchor them.
3. AI drafts: several runs; each finding states screen, element, heuristic, visible evidence, user consequence; "unknown" for anything not visible.
4. Merge duplicates (duplicate counts in the studies make this a required step).
5. Verify each AI finding in the live product: visible? real violation? would users hit it? Log false positives and what AI missed.
6. Humans set severity, ideally two or three independently, then discuss.
7. Confirm high-severity or uncertain findings with real users.

Order of steps 2 and 3 is a teaching judgement (anchoring risk); I found no study testing it for heuristic evaluation.

### Gaps
- No NN/g article dated 2026 specifically on AI-run heuristic evaluation turned up in search.
- No evidence on how many AI runs are enough.

## Q4. What AI cannot judge from static screens

### Takeaway
Anything that depends on behaviour over time, across screens or on real users cannot be settled from a screenshot; AI should mark it "unknown", not guess.

### Cited Findings
- The GPT-4o study links false positives partly to predicting issues from screenshots without interacting with the interface; flexibility, control and efficiency heuristics were hard. [SS] — [arXiv 2506.16345](https://arxiv.org/pdf/2506.16345)
- Duan et al.: evaluating interactive mockups may need multiple screens or richer UI representations; single static screens limit judgments, and vague heuristics such as aesthetic/minimalist design are hard without surrounding screens. [SS] — [arXiv 2403.13139](https://arxiv.org/pdf/2403.13139)
- Screenshot-only detection found few injected defects other than contrast (synthetic pages). [SS] — [MDPI 2026](https://www.mdpi.com/2076-3417/16/23/11951)
- ChatGPT often reported the same defect again across sequential screenshots. [SS] — [arXiv 2510.17056](https://arxiv.org/html/2510.17056)

### Inferences
Cannot be verified from static screens (reasoned from what a screenshot contains, not separately measured): hover, focus, pressed and disabled behaviour; keyboard order and screen-reader output; loading, latency and animation timing; whether undo, back or cancel work; validation and error messages never captured; empty, offline and edge states; data consistency across the flow unless all screens are compared; accelerators and gestures; how often a problem happens and therefore true severity; what real users understand or expect, including local language and domain conventions.

### Gaps
- No study found that systematically classifies which of Nielsen's ten heuristics are unjudgeable from static input; per-heuristic results come from small studies and conflict in part (H4 weak in one, other heuristics weak in another).
