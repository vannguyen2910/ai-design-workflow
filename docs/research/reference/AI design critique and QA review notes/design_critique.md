# AI-run design critique (screens, mockups, prototypes)

Compiled 23 Dec 2026. **Verification status: no page was opened.** Direct fetching failed (arxiv.org and people.eecs.berkeley.edu did not resolve in this session), so every finding below comes from a WebSearch summary, marked **[S]**. Check numbers against the original before putting them on a slide. Vendor claims are marked **[vendor]**; secondhand claims **[2nd]**.

## 1. How good is AI critique compared with human designers?

### Takeaway
AI critique can surface many issues, including some that experts miss, but it also produces false positives, overrates interaction-dependent usability and trails experienced designers on comment quality. Results vary widely by model, task and scoring method, so no single accuracy figure is safe to quote.

### Cited Findings

**Comment quality and coverage**
- (UIST, Oct 2024) UICrit: 983 mobile screens, 3,059 critiques from 7 experienced designers, each with a bounding box, plus usability, aesthetics and overall quality ratings. [S] — [arXiv 2407.08850](https://arxiv.org/html/2407.08850v3)
- (2024) UICrit few-shot and visual prompting gave a 55% gain in LLM UI feedback, still below human evaluators. Average comment quality: zero-shot 0.31, best few-shot visual prompting 0.48, human designers 0.75. [S] — [UICrit](https://arxiv.org/pdf/2407.08850); [PerceptUI, 2026 preprint](https://arxiv.org/pdf/2606.05697)
- (CHI, May 2024) GPT-4 Figma plugin, static mobile mockups, one screen at a time, 3 raters on 51 mockups: useful for catching subtle errors, improving text and considering UI semantics; usefulness decreased over design iterations. No headline accuracy percentage was retrieved. [S] — [Duan et al.](https://dl.acm.org/doi/10.1145/3613904.3642782)
- (Jun 2025; INTERACT 2025) GPT-4o heuristic evaluation from screenshots of one web system: 24.3% of its issues were false positives (attributed to hallucination and speculation); it found 27 issues the 3 experts had not; its severity ratings were similar to experts'; many misses were tied to seeing static screens only. [S] — [Guerino et al.](https://arxiv.org/pdf/2506.16345)
  - A figure of 14 of 66 expert issues reproduced (21.2%) appeared only in a Medium post that did not name the study. **[2nd, unverified]** — [Medium](https://medium.com/@tahsin.hani/which-ux-tasks-can-you-delegate-to-ai-start-with-how-you-would-check-the-result-9ecf91800ea2)
- (Jul 2025 preprint) Synthetic heuristic evaluation: GPT-4 found 73% and 77% of issues in two cases vs 57% and 63% for five experts aggregated. Caveat: the master issue set included GPT-4's own findings, and it repeated the same issues across screens. [S] — [Zhong, McDonald, Hsieh](https://arxiv.org/pdf/2507.02306)
- (Nov 2025) Usability inspection: human inspectors had the highest precision and overall coverage; AI found many new defects but more false positives and redundant reports; combining both worked best. [S] — [arXiv 2510.17056](https://arxiv.org/html/2510.17056v1)
- (Oct 2023, older model) Baymard: GPT-4 audit of 12 e-commerce pages vs 6 UX professionals: 80.1% false-positive rate, 19.9% accuracy, about 14% of issues found on live pages (26% from screenshots). About 7 of 8 wrong suggestions were wasted time rather than actively harmful. [S] **[vendor: Baymard sells a competing tool]** — [Baymard](https://baymard.com/blog/gpt-ux-audit)
- (Jan 2026) NN/G relays Baymard's lesson: demand documented accuracy from AI UX tools or do not buy; a 2025 Microsoft researchers' evaluation of four AI tools found 50–70% accuracy (another writeup lists 50%, 62%, 67%, 75%: conflict to check). [S] — [NN/G](https://www.nngroup.com/articles/baymard-ai-tool-accuracy/)

**Judging quality scores**
- (Springer chapter, year reported as 2025, unverified) GPT-5, Claude 4 and Qwen-3, zero-shot, reached very high agreement with experts on aesthetics and design quality (κBP ≥ 0.81) but overrated usability, learnability and efficiency by median +1.00 to +3.00 points; few-shot prompting generally lowered agreement (by 0.01–0.27). Gemini 2.5 Pro aligned least. Abstract-level only. [S] — [Springer](https://link.springer.com/chapter/10.1007/978-3-032-30549-7_12)
- (Jun 2026 preprint) Agreement with humans remained low for image-only judges. [S] — [PerceptUI](https://arxiv.org/html/2606.05697)
- (Sep 2026 preprint) A GPT-5 usability judge showed positive bias (false positive rate 0.43); telling it to judge conservatively raised Cohen's kappa from 0.40 to 0.48 against human majority votes. [S] — [arXiv 2609.22971](https://arxiv.org/pdf/2609.22971)

**Sycophancy, generic feedback, grounding**
- (Oct 2025; CHI 2026) In an experiment (n=24, ML debugging, **not design**), most users could not detect excessive sycophancy. [S] — [Bo et al.](https://arxiv.org/abs/2510.03667v2)
- (ICLR 2025) Vision-language models showed notable sycophancy: they gave in to wrong user corrections that contradicted the image (**not a design task**). [S] — [Li et al.](https://proceedings.iclr.cc/paper_files/paper/2025/file/07be1a0850e58ca29e2b6ce31fc0c791-Paper-Conference.pdf)
- (EMNLP 2025) Multimodal models shifted toward user opinions more when an image was present (**not a design task**). [S] — [Pi et al.](https://aclanthology.org/anthology-files/pdf/emnlp/2025.emnlp-main.1020.pdf)
- (2024) GPT-4V could not reliably produce bounding boxes when asked for several at once. [S] — [Ferret-UI](https://arxiv.org/pdf/2404.05719)
- (UIST 2025) The UICrit-style pipeline transferred to slide evaluation reached only macro F1 0.477. [S] — [SlideAudit](https://arxiv.org/pdf/2508.03630)
- (2023, older model) Jakob Nielsen's informal test, ChatGPT-4 on 12 e-commerce screenshots: about 11 bad recommendations per screenshot; good for ideas to investigate, not for finding usability problems; single screenshots cannot reveal between-page problems. Not an NN/G study. [S] — [UX Tigers](https://www.uxtigers.com/post/ai-ux-evaluation)

### Inferences
- Teaching rule of thumb: treat each AI comment as a hypothesis to verify, not a finding.
- AI is stronger on what is visible in one screen (copy, labels, visual consistency) than on what needs interaction or a whole flow.
- "Found more issues than experts" and "80% false positives" are not comparable: different models, years, ground truths and scorers. Show both as a lesson in reading evidence.
- Sycophancy evidence is from adjacent tasks. A class exercise can test it: ask for critique twice, once saying "I'm proud of this" and once "a colleague made this and I doubt it", then compare.

### Gaps
- No study found that measures sycophancy or generic praise in AI **design** critique directly.
- No comparison found using the newest (late-2026) models.
- Nothing found on Vietnamese-language UI or Vietnamese users.

## 2. Workflows and prompt patterns that improve it

### Takeaway
The best-supported moves are supplying explicit criteria or guidelines, grounding each comment to a screen region (in a separate step), iterating on comment and box, and using distinct perspectives. Some common advice (stage, audience, goal) is practitioner consensus rather than tested.

### Cited Findings
- (2024) Without design guidelines in the prompt, GPT-4 still gave plausible feedback but the suggestions were worse and narrower on semantic grouping. [S] — [Duan, CHI 2024](https://dl.acm.org/doi/10.1145/3613904.3642782)
- (2024) Few-shot examples chosen by task and visual similarity helped; splitting critique generation and box localisation into separate calls kept critique quality; coordinate references on screenshot edges improved box accuracy, a plain grid overlay was worse than no visual prompt. [S] — [UICrit](https://arxiv.org/html/2407.08850v3)
- (Dec 2024, rev. May 2025) Iterative refinement of comment text and boxes, showing the model a zoomed crop of its candidate box: experts generally preferred it to baseline, and it halved the gap to human performance on **one** rating metric (Gemini-1.5-pro, GPT-4o). [S] — [Duan et al.](https://arxiv.org/html/2412.16829v2)
- (Feb 2026 preprint; CHI 2026) CritiqueCrew, a Figma plugin with UX, PM and Engineer roles: two studies, N=48 total. Against a single GPT-4o "comprehensive design expert": issue coverage 11.08 vs 9.92, solution effectiveness 5.77 vs 5.02 (numbers **[2nd]**, from a review site). Limits: static mockups, individual designers, possible confounds. [S] — [arXiv 2602.01796](https://arxiv.org/html/2602.01796v1)
- (UIST 2025) PosterMate: audience-persona agents for poster drafts; 12 designers valued perspectives they had overlooked. [S] — [PosterMate](https://faculty.washington.edu/garyhs/docs/shin-uist2025-postermate.pdf)
- (CHI 2024, writing not design) Persona feedback gave useful different perspectives but was often verbose. [S] — [Benharrak et al.](https://dl.acm.org/doi/pdf/10.1145/3613904.3642406)
- (12 Jun 2026) NN/G (Adam Elman): the core skill is turning judgement about user needs into explicit, objective, non-arbitrary evaluation criteria; vague criteria ("feels overly verbose") make evaluators disagree; loop is judge → evaluate → iterate; write separate criteria per response type; an LLM judge is reliable enough around F1 0.8 against human labels; harder to apply to visual interfaces. Context is mainly evaluating AI outputs. [S] — [NN/G](https://www.nngroup.com/articles/ai-era-critique/)
- (undated blogs, practitioner consensus, **untested**) State goal, audience and stage before sharing the design; ask for the exact element, likely user effect and one concrete change; one lens per pass (first impression, task walkthrough, unanswered doubts); treat output as a draft. [S] — [designs24hr](https://www.designs24hr.com/ai-design-critique-prompt/); [aidancreates](https://aidancreates.space/blog/how-to-use-ai-as-a-design-critic-before-the-real-review)

### Inferences
Suggested classroom workflow (assembled from the findings; not tested as a whole):
1. Give context: user, task, stage, platform, constraints.
2. Give criteria (named heuristics or team guidelines), not "what do you think?".
3. Upload the flow in order, not one isolated screen.
4. Require per issue: location, evidence visible on screen, criterion violated, user impact, severity, confidence, and "cannot tell from a screenshot" where relevant.
5. Run separate passes (heuristic, accessibility, content, first-time user), then merge duplicates.
6. Designer verifies each item: keep / reject / test with users.
7. Stop after a small number of rounds; CHI 2024 saw diminishing value.

- Few-shot is not universally good: it helped critique generation (UICrit) but hurt rating agreement (expert-ratings study).
- "Ask for evidence" is sensible but I found no experiment isolating its effect.

### Gaps
- No controlled evidence found on the separate effect of stating goal, audience or stage, or on asking for evidence or confidence.
- No study found comparing region-annotated screenshots supplied **by the user** with unannotated ones.

## 3. What should humans still do, and how to combine with team critique?

### Takeaway
Use AI as a pre-critique that clears low-level issues and widens perspectives; humans keep problem framing, context, verification, prioritisation and the live discussion. Direct research on AI inside team crit sessions was not found.

### Cited Findings
- (23 Oct 2026) NN/G survey, 521 UX practitioners: evaluating/reviewing designs was among the tasks AI shortened least (2.10, scale not confirmed for this item); unreliable output and the burden of verifying it was the most common complaint; mean sentiment 3.57/5. [S] — [NN/G](https://www.nngroup.com/articles/ai-in-ux-survey-26/)
- (undated) Jakob Nielsen (own newsletter, not NN/G): AI pre-critique catches lower-level flaws before stakeholders see the design; AI clusters written feedback so the meeting starts from patterns and tensions; a human facilitator other than the presenter runs the room. Opinion. [S] — [Nielsen](https://jakobnielsenphd.substack.com/p/design-crit)
- (10 Nov 2025) Practitioner essay: facilitation is essential in the AI-prototyping era; separate AI-generated from human ideas during crit to reduce aesthetic bias. Opinion. [S] — [designative](https://www.designative.info/2025/11/10/rethinking-design-critiques-in-the-age-of-ai-prototyping/)
- (2025) Classroom study: 75% of students said AI critique deepened their understanding of critique; some doubted AI on creativity and said human critique suits artistic intent and emotion better. Sample size and venue not confirmed. [S] — [IJGD](https://journal.stekom.ac.id/index.php/ijgd/article/download/2537/1946)
- (2025–2026) Outside design: students found AI feedback sometimes generic or lacking context, peer feedback more interpretive; some over-relied on AI validation over their own judgement. [S] — [feedback-source comparison](https://www.researchgate.net/publication/396676424_Teacher_Peer_or_AI_Comparing_Effects_of_Feedback_Sources_in_Higher_Education)
- (Nov 2025) Human + AI inspection together beat either alone. [S] — [arXiv 2510.17056](https://arxiv.org/html/2510.17056v1)

### Inferences
- Human jobs: state the design intent; judge against business goals, constraints and local culture; check flows and interaction on a working prototype; verify and prioritise; decide; test with real users.
- For juniors: self-critique **first**, then AI, then peers. This limits anchoring and over-reliance (reasoned from the over-reliance findings, not tested in design).
- In team crit: bring an AI list already triaged by the designer (accepted / rejected with reason / open question) and spend the meeting on open questions.
- Persona agents are a brainstorming aid, not a replacement for user research.

### Gaps
- No empirical study of AI combined with team critique sessions, or of effects on junior designers' critique skill over time.

## 4. Tool categories (products named only as cited sources)

### Takeaway
Four categories: general multimodal assistants, agents inside design tools, guideline-based audit tools, and research or persona-based prototypes. Vendor accuracy claims are not independently verified.

### Cited Findings
- **General multimodal assistants** (screenshot plus prompt): the basis of most studies above. [S] — [Guerino et al.](https://arxiv.org/pdf/2506.16345)
- **In-canvas design-tool agents** **[vendor]**: Figma says its agent reviews a file, critiques layouts, checks real components, tokens and styles, evaluates against criteria you specify, and covers accessibility and visual hierarchy (accessed Dec 2026). [S] — [Figma](https://www.figma.com/solutions/ai-design-feedback-agent/); [Figma design review](https://www.figma.com/solutions/design-review/)
  - Third-party reviews (some from competitors) report a mobile layout failure and hard-coded colours despite claiming token use; plan, credit and availability statements conflict (beta May 2026; general availability reported 6 Oct 2026). [S] [2nd] — [UXMagic (competitor)](https://uxmagic.ai/blog/figma-agent-review); [aiagentslist](https://www.aiagentslist.io/agents/figma-agent)
- **Guideline-based audit tools** **[vendor]**: Baymard UX-Ray claims 95% accuracy against its own auditors (2025–2026), e-commerce only, limited guideline set; site counts differ between its posts (79 vs 48 sites). [S] — [Baymard](https://baymard.com/blog/ai-heuristic-evaluations); [2025 review](https://baymard.com/blog/year-in-review-2025-and-2026-roadmap)
- **Research prototypes**: Figma feedback plugin (CHI 2024), multi-role critique (CHI 2026), audience personas (UIST 2025), links above. Also a critique workspace for design education (2026 preprint, title only seen). [S] — [Critsly](https://arxiv.org/pdf/2607.09673)

### Inferences
- Teach categories and evaluation questions, not products: What was it validated on? Who measured it? Does it point to a region? Can it take our criteria? Does it see the flow or one screen? What happens to uploaded designs?

### Gaps
- Data privacy and confidentiality terms for uploading designs were not researched.
- Current official Figma documentation and pricing were not opened.
