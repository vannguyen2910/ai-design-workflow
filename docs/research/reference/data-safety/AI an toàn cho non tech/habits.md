# Everyday habits that protect data when non-technical people use AI tools and agents

Research notes, December 2026. Scope: habit-level guidance for ordinary employees. Search budget was mostly spent on the main questions, so several sub-questions are thin. Each is marked in Gaps. Most findings come from search snippets, not full-text reads; this is flagged where it matters.

## Official guidance for ordinary staff

### Takeaway
Government bodies agree on the core message: treat AI tools as untrusted systems that can be tricked, keep confidential data out of prompts unless the tool is approved, and assume prompt injection cannot be fully removed. The UK NCSC is the most explicit that prompt injection may never be fully mitigated, so the advice shifts to limiting impact.

### Cited Findings
- The NCSC blog "Prompt injection is not SQL injection (it may be worse)" (10 Dec 2025) argues that SQL injection can be fixed by separating data from instructions, while LLMs have no such separation, so prompt injection may never be totally mitigated. It frames the problem as an "inherently confusable deputy" and advises designers to assume the risk cannot be eliminated; if a system cannot tolerate residual risk, it may be a poor fit for LLMs — [NCSC blog](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection)
- The same NCSC post warns that rushing to bolt AI onto existing apps could cause a wave of breaches similar to the SQL-injection era — [NCSC blog](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection); press coverage such as [TechRadar](https://www.techradar.com/pro/security/prompt-injection-attacks-might-never-be-properly-mitigated-uk-ncsc-warns) reports the same point, some with more sensational framing.
- CISA and partners (NSA AISC, FBI, UK NCSC, NZ NCSC and others), "AI Data Security: Best Practices for Securing Data Used to Train & Operate AI Systems", 22 May 2025 — covers data supply chains, poisoned data and data drift across the AI life cycle — [CISA advisory AA25-142A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-142a); announcement at [CISA alert](https://www.cisa.gov/news-events/alerts/2025/05/22/new-best-practices-guide-securing-ai-data-released). It is written for organisations, not for individual staff, so it is a source for the policy layer rather than habits.
- ASD's ACSC (with CISA, FBI, NSA, UK NCSC and others), "Engaging with Artificial Intelligence", 24 January 2024 — aimed at medium to large organisations using AI; covers prompt injection and data poisoning; advises checking AI services for secure-by-design and having qualified staff set them up — [ACSC publication](https://www.cyber.gov.au/publication/engaging-with-artificial-intelligence); [CISA news item](https://cisa.gov/news-events/alerts/2024/01/23/cisa-joins-acsc-led-guidance-how-use-ai-systems-securely). The companion "An introduction to artificial intelligence" (Nov 2023) is written for people new to AI — [ACSC](https://www.cyber.gov.au/about-us/view-all-content/news-and-media/an-introduction-to-artificial-intelligence).
- OWASP Top 10 for LLM Applications 2025 keeps prompt injection as LLM01. Recommended mitigations in secondary summaries: limit the model's privileges on back-end systems, separate external content from user prompts, and note that system-prompt restrictions can be bypassed — [HackerOne summary](https://www.hackerone.com/blog/owasp-top-10-llms-2025-how-genai-risks-are-evolving); [Trend Micro summary](https://www.trendmicro.com/en/what-is/ai/owasp-top-10.html). "Excessive Agency" is also in the list. Primary OWASP text was not read.
- ICO (UK data protection regulator): the search found ICO's own internal AI use policy (applies to staff and contractors) — [ICO internal AI use policy PDF](https://cy.ico.org.uk/media2/u3ad0ucv/internal-ai-use-policy.pdf). An ICO blog draft by Stephen Almond argues that a flat ban on staff AI use may push use out of sight and suggests approved tools instead — [ICO staff use of AI blog (draft)](https://ico.org.uk/media2/si3ofu0l/ic-362524-z1n3-staff-use-of-ai-blog.pdf). The main ICO AI guidance is at [ICO AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/about-this-guidance/). Snippets did not show a staff-facing habit list.

### Inferences
- Official advice is consistent at the policy level: approved tools, no confidential data in unapproved tools, least privilege, and human oversight. Habit lists for individuals are mostly derived from these, not published by the agencies as standalone checklists.
- The NCSC position that prompt injection may never be fully fixed supports habits built on limiting what an agent can reach or do, rather than on spotting attacks in prompts.
- ICO's draft view that bans drive use underground supports "approved tool plus clear rules" over "ban" as the habit-level message.

### Gaps
- Did not fetch the full NCSC, CISA or ICO documents; statements are from snippets and summaries. Verify wording before quoting.
- No staff-facing one-page guidance from NCSC or ICO was found in this pass.
- Could not confirm the exact current ICO staff-guidance status; the draft blog may not be final.

## Anonymisation and placeholder techniques

### Takeaway
Masking names and identifiers before pasting text into an AI tool is a useful habit, but it is not reliable anonymisation. Recent work shows LLMs can re-identify people from text and pseudonymous accounts, so masking should be treated as risk reduction, not as a guarantee.

### Cited Findings
- RAT-Bench (arXiv 2602.12806, 2026) scores anonymisers by residual re-identification risk rather than just removal of names; finds LLM-based anonymisers give a better privacy–utility trade-off but cost more compute — [arXiv 2602.12806](https://arxiv.org/html/2602.12806v1)
- Yang, Zhu and Gurevych, "Robust Utility-Preserving Text Anonymization", ACL 2025 — LLM framework that lowers re-identification risk more than baselines while keeping utility — [ACL Anthology 2025.acl-long.1404](https://aclanthology.org/2025.acl-long.1404) (abstract read via search snippet only)
- Pasch and Cha, PrivateNLP 2025 — masking entities costs little response quality in personal LLM writing tasks; best strategy depends on the model — [ACL Anthology 2025.privatenlp-main.3](https://aclanthology.org/2025.privatenlp-main.3)
- Lermen, Paleka et al. (Feb 2026), reported in a Cloud Security Alliance research note: an LLM pipeline matched pseudonymous online accounts to real identities; non-LLM baselines achieved near-zero recall on the same tasks — [CSA note (unofficial summary)](https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/03/CSA_research_note_llm_deanonymization_privacy_20260307-csa-styled.pdf). Verify against the original paper before using the figures.
- Older background: an arXiv study (2308.11103, 2023) found LLMs struggled to re-identify court decisions compared with Wikipedia pages — [arXiv 2308.11103](https://arxiv.org/pdf/2308.11103v1.pdf)

### Inferences
- Non-technical habits that help: replace names, client names, amounts and dates with placeholders ("Client A", "[Project X]"); remove the combination of role + place + date that identifies someone even without a name; do not paste full documents if a summary or a short extract works.
- Limit: a single placeholder rarely protects a unique story. Re-identification risk comes from combinations of details. Placeholders do not remove the fact that the text still reaches the vendor.
- Pasting masked data still counts as sharing with the tool provider under most company policies, so masking does not replace approved-tool rules.

### Gaps
- No peer-reviewed study on how well non-technical users actually mask data by hand; no measure of how often masking fails in practice.
- Did not locate a sourced, practical placeholder checklist from a government body.

## Agents, connectors and access

### Takeaway
Limit what an agent can see and do, decide approvals yourself rather than trust a summary the agent writes, and keep the agent's working folder separate from sensitive files. Prompt injection means any document, web page or email the agent reads can carry instructions.

### Cited Findings
- NCSC (Dec 2025) says prompt injection may never be fully mitigated; recommends designing systems on the assumption that residual risk remains — [NCSC blog](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection)
- OWASP LLM01 (prompt injection) and "Excessive Agency" recommend limiting privileges and requiring human approval for high-impact actions — [HackerOne summary](https://www.hackerone.com/blog/owasp-top-10-llms-2025-how-genai-risks-are-evolving)
- AWS Well-Architected agentic AI guidance: classify actions by risk, pause only where human judgment changes the outcome, and log approvals with reviewer and timestamp — [AWS](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html) (vendor guidance)
- CIO opinion piece: if the agent writes the approval description, a harmless-sounding summary can hide a different action; recommends a fresh approval just before high-impact execution — [CIO](https://www.cio.com/article/4227762/5-things-i-would-never-let-an-ai-agent-do-without-a-second-approval.html); the same point is in [TechBloat](https://www.techbloat.com/how-to-set-ai-agent-permissions-and-write-approval-prompts-that-prevent-unauthorized-actions.html) (lower-quality source)
- Okta defines least privilege for agents as access limited to what the current task needs, with task-scoped, short-lived credentials — [Okta](https://www.okta.com/en-se/identity-101/how-to-implement-least-privilege-for-ai-agents/) (vendor guidance)
- ACSC "Engaging with AI" lists prompt injection and data poisoning as threats to manage — [ACSC](https://www.cyber.gov.au/publication/engaging-with-artificial-intelligence)

### Habit list for this section (derived, not directly quoted)
- Grant an agent access to one folder or one account, not your whole drive or inbox.
- Read each approval prompt against what it actually does (the file name, recipient, and destination), not against the agent's summary.
- Do not let an agent act on instructions found inside a document, web page or email it reads; ask it to report what it found instead.
- Keep a separate working folder for agent tasks; keep sensitive files out of it.
- Remove access you no longer need (connectors, extensions, shared folders).

### Gaps
- No peer-reviewed study on whether approval prompts reduce harm in practice, or whether people habitually click through them (approval fatigue). Not searched in this pass.
- Did not find a government page giving non-technical agent habits; the sources above are mostly vendor or practitioner.

## Shared links, screenshots, meeting recorders and AI browser extensions

### Takeaway
AI browser extensions and meeting note-takers collect more data than users expect, and the consent position for recording is legally contested. Screenshots and shared links can expose data the user did not mean to share.

### Cited Findings
- UC Davis-led audit "Big Help or Big Brother?" (arXiv 2503.16586; USENIX Security 2025) of AI browser assistants: some extensions captured full page content including form inputs (banking or health details); one (Merlin) sent a social security number typed into a form to third parties; some shared queries and IP addresses for ad profiling. Perplexity showed no tracking in this study — [arXiv 2503.16586](https://arxiv.org/html/2503.16586v2); [UCL summary](https://www.ucl.ac.uk/engineering/news/ucl-study-exposes-privacy-risks-ai-powered-browser-assistants?hl=en-IN); [UC Davis news](https://www.ucdavis.edu/news/uc-davis-study-reveals-alarming-browser-tracking-genai-assistants). Researchers note there is no strict vetting for extensions in store listings.
- Otter.ai class action (N.D. Cal., case 5:25-cv-06911, filed Aug 2025; consolidated complaint Dec 2025): alleges the meeting bot asks only the host for consent, not other participants, and that recordings were used to train its speech AI. Pending as of the search; no ruling found — [NPR](https://www.npr.org/2025/08/15/g-s1-83087/otter-ai-transcription-class-action-lawsuit); [Bloomberg Law](https://news.bloomberglaw.com/litigation/otter-ai-sued-under-wiretap-laws-over-meeting-transcription-tool). Otter disputes the claims, saying recording starts only when a user starts it.
- Cyberhaven 2025 AI Adoption & Risk Report: 34.8% of data employees put into AI tools was classified as sensitive (up from 27.4%); source code was the largest category at 18.7% — [Cyberhaven](https://info.cyberhaven.com/hubfs/Webflow_Resources/Cyberhaven-AI-Risk-Report-2026.pdf) (vendor research). Earlier figures (2023 ChatGPT paste rate of about 4.2% of workers) are older and not directly comparable.

### Habit list for this section (derived)
- Before you install an AI browser extension, check whether it needs access to "all sites" and whether it reads form fields; remove it if you do not need it.
- Do not type or paste bank, health, ID or client data into a page where an AI assistant is active.
- Before turning on a meeting note-taker, tell everyone on the call and check your company's rules; do not let a bot join from a personal account for work calls.
- Before sharing a screenshot, check for hidden tabs, notifications, file names and names of people in the frame; crop them out.
- Before sharing a link to an AI-generated page or a shared doc, check who has access, and make sure the link is not public.

### Gaps
- Did not search specifically for shared-link risks (public link settings, link previews, AI-generated page sharing) or for screenshot-related incidents. Coverage here is thin.
- Otter lawsuit is pending; no legal conclusion is available.

## Training formats that change behaviour

### Takeaway
Training improves knowledge and attitudes, but the evidence that it changes lasting behaviour is weak or mixed. The strongest signal in the 2024 studies is that short recurring reminders matter more than the content of the lesson. Habit-formation evidence is positive but modest, and the evidence for prompts and cues is contradictory.

### Cited Findings
- Prümmer, van Steen and van den Berg, meta-analysis of cybersecurity training for end users, Computers & Security, 30 Nov 2024: overall positive effect (d = 0.75, 95% CI 0.58–0.92); larger effect on attitudes and knowledge (d = 1.02) than on behaviour; authors recommend a tailored, multifaceted approach — [Leiden University](https://www.universiteitleiden.nl/en/research/research-output/governance-and-global-affairs/assessing-the-effect-of-cybersecurity-training-on-end-users-a-meta-analysis); the same paper was reported by [Cybersecurity Dive](https://www.cybersecuritydive.com/news/security-awareness-training-research-flaws/803201/)
- Lain and colleagues (ETH Zurich), "Content, Nudges and Incentives: A Study on the Effectiveness and Perception of Embedded Phishing Training", arXiv 2409.01378 (2024, preprint): the benefit of embedded phishing training came mostly from periodic reminders rather than lesson content, which employees rarely consumed — [arXiv 2409.01378](https://arxiv.org/html/2409.01378v1). Earlier ETH field study (about 14,000 employees over 15 months): embedded training as commonly deployed did not make employees more resilient to phishing and could cause side effects — [Phishing in Organizations](https://ar5iv.labs.arxiv.org/html/2112.07498) (preprint; read via search snippet only).
- A 2024 Computers & Security systematic review found most studies report positive effects of cybersecurity training, regardless of topic or method — [Cybersecurity Dive](https://www.cybersecuritydive.com/news/security-awareness-training-research-flaws/803201/). Critiques note that lab-based studies have methodological problems and that a University of Chicago and UC San Diego paper found no evidence that annual awareness training reduced phishing susceptibility (reported in coverage; not checked at source).
- Ma et al. (2023), meta-analysis of 10 RCTs on habit-formation interventions for physical activity: standardised mean difference 0.31 (95% CI 0.14–0.48) on habit strength; shorter follow-up (≤12 weeks) showed larger effects — [PubMed 37700303](https://pubmed.ncbi.nlm.nih.gov/37700303/)
- Same Ma et al. meta-regression found no significant effect of prompts and cues on habit. A secondary forum summary of 26 meta-analyses ranked implementation intentions and prompts as effective, which contradicts this — [EA Forum summary](https://forum.effectivealtruism.org/posts/8aBiqvT9uDo56Cckx). Treat the forum summary as weaker than the primary meta-analysis.
- Cooke et al. (2022), on implementation intentions and alcohol: reduce weekly consumption, no effect on heavy episodic drinking — [PMC10087331](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10087331/). This is a boundary condition: intentions help with regular habits more than rare high-risk events.

### Inferences
- Short, recurring reminders at the moment of use (e.g. a line in the tool, or a pinned checklist) look more promising than one-off classes. This is inferred from the ETH finding, which is about phishing and is a preprint.
- Knowledge training alone is unlikely to change habits. Training needs to be paired with a specific, repeatable action (e.g. "before pasting, mask names").
- Phishing evidence does not transfer directly to AI habits; treat the training findings as indirect evidence.

### Gaps
- No peer-reviewed study found on just-in-time prompts or checklists for AI data-protection habits specifically.
- The habit-formation evidence comes from physical activity and alcohol, not security behaviour.
- The ETH 2024 preprint has not been checked for peer review status.
- Did not locate a published study comparing training formats (video, workshop, checklist, in-tool prompt) for AI data habits.

## Public company one-page AI rules

### Takeaway
Public templates and sample policies exist, but the search did not find a named public company's actual one-page rule. Templates converge on the same core rules: no confidential data in unapproved tools, use approved tools, and check outputs.

### Cited Findings
- Fisher and Phillips sample generative AI acceptable-use policy: employees should not enter confidential or proprietary data into any GenAI tool; examples include passwords and protected health information — [Fisher Phillips sample PDF](https://www.fisherphillips.com/a/web/du6wach1kmRuPCgDcMLJ5Z/ai-policy.pdf)
- TechSoup template: short; separates vetted enterprise tools from free public tools the organisation has not reviewed — [TechSoup template](https://page.techsoup.org/hubfs/ai-resources/TechSoup-Generative-AI-Usage-Policy-Template.docx?hsLang=en)
- Pluralsight: argues against long policy documents and for a leaner approach; "don't ban generative AI: write a usage policy" — [Pluralsight](https://www.pluralsight.com/resources/blog/ai-and-data/writing-generative-ai-usage-policy)
- Sophos generative AI use policy guidelines cover who the policy applies to, including contractors and vendors — [Sophos](https://www.sophos.com/en-gb/trust/generative-ai-use-policy-guidelines)
- ICO internal AI use policy (UK regulator, applies to staff and contractors) — [ICO PDF](https://cy.ico.org.uk/media2/u3ad0ucv/internal-ai-use-policy.pdf) (government example, not a company)

### Inferences
- A one-page rule that fits the habit list would cover: what counts as confidential, which tools are approved, what to do before pasting, what to do before granting an agent access, and who to ask.

### Gaps
- No named public company one-page AI policy was found. Searches returned mostly templates. Searching company names or SEC exhibits directly is the next step.
- Did not confirm the length of any real public policy.

## Curated habit list by stage (with evidence strength)

Evidence strength: **Strong** = official guidance plus consistent reviews; **Moderate** = official guidance or a single good study; **Weak** = practitioner or vendor advice, or indirect evidence.

### Before prompting
1. Check whether the tool is company-approved; if not, do not paste work data. Source: Fisher & Phillips sample policy; TechSoup template. Strength: Moderate (policy practice, not measured).
2. Ask: would this text cause harm if a stranger read it? If yes, mask or summarise first. Source: RAT-Bench and Pasch & Cha (masking costs little quality); Cyberhaven 2025 (34.8% of data pasted is sensitive). Strength: Moderate.
3. Replace names, client names, amounts and dates with placeholders; remember that combinations of role, place and date can still identify someone. Source: arXiv 2602.12806; CSA note on deanonymisation. Strength: Moderate (re-identification evidence is recent and partly unverified).

### While prompting and reading output
4. Do not paste bank, health, ID or login details into any AI tool or AI-enabled page. Source: UC Davis browser extension audit (a tool captured a typed social security number). Strength: Moderate.
5. Treat any text the AI reads (web pages, emails, documents) as possibly containing instructions; ask it to report what it found, not to act on it. Source: NCSC Dec 2025; OWASP LLM01. Strength: Strong for the principle, Moderate for the habit.
6. Check output before using or sharing it; do not rely on it for facts you have not verified. Source: OWASP and ACSC mention human oversight; not a measured habit. Strength: Weak.

### When granting an agent or connector access
7. Give an agent one folder or one account, not the whole drive or inbox. Source: Okta least-privilege guidance; OWASP Excessive Agency. Strength: Moderate (principle is official; evidence is vendor).
8. Read each approval prompt against the actual action (file, recipient, destination), not against the agent's summary. Source: CIO and TechBloat pieces; AWS approval logging. Strength: Weak.
9. Keep agent work in a separate folder; keep sensitive files out. Source: practitioner advice; ACSC data-handling principles. Strength: Weak to Moderate.
10. Review and remove connectors, extensions and shared folders you no longer use. Source: UC Davis audit (no vetting of extension stores). Strength: Moderate.
11. Before installing an AI browser extension, check its permissions ("all sites", form-field access). Source: UC Davis audit; UCL summary. Strength: Moderate.

### Meetings, screenshots and sharing
12. Before turning on a meeting note-taker, tell all participants and check company rules. Source: Otter.ai class action (allegations, pending). Strength: Weak (legal status unresolved; the point is about consent).
13. Before sharing a screenshot, crop out tabs, notifications, names and file paths. Source: practitioner advice only. Strength: Weak.
14. Before sharing an AI-generated page or doc link, check who has access and that the link is not public. Source: practitioner advice only. Strength: Weak.

### After use
15. Delete or archive chat history and uploaded files that contain work data, if the tool allows it and policy permits. Source: not found in this pass. Strength: Not researched.
16. Tell your manager or security team about any accidental paste, quickly. Source: ACSC incident reporting advice (not checked at source). Strength: Weak.

### When something goes wrong
17. If you pasted confidential data by mistake, stop, do not repeat it, and report it immediately to the named contact in your company's policy. Source: same as item 16; policy practice. Strength: Weak.
18. If an agent did something unexpected, stop it and check the logs; report it. Source: AWS approval logging guidance. Strength: Weak.

### How to deliver the habits (evidence on training formats)
- Short, recurring reminders at the point of use are the best-supported format, and content alone does little. Source: Lain et al. (ETH Zurich, 2024 preprint). Strength: Moderate (indirect; phishing context).
- Habit-formation interventions have a positive but modest effect (SMD 0.31) on habit strength, with better results over short follow-up. Source: Ma et al. 2023 meta-analysis (physical activity). Strength: Moderate (different domain).
- Prompts and cues showed no significant effect in the same meta-analysis; a forum summary claims otherwise. Strength: Conflicting; do not rely on either claim alone.
- Training improves knowledge and attitudes more than behaviour. Source: Prümmer et al. 2024 (d = 1.02 for attitudes and knowledge vs 0.75 overall). Strength: Moderate.

## Source quality notes
- Government and standards bodies (NCSC, CISA, ACSC, ICO, OWASP): official but mostly written for organisations, not for individuals.
- Peer-reviewed or archived: Prümmer et al. 2024 (Computers & Security); Ma et al. 2023 (habit meta-analysis); Yang et al. 2025 (ACL); UC Davis arXiv audit (USENIX Security 2025).
- Preprints: ETH Zurich 2024 (arXiv 2409.01378); RAT-Bench (arXiv 2602.12806); CSA note on deanonymisation (secondary summary).
- Vendor and commercial: Okta, AWS, Cyberhaven, TechBloat, CIO opinion piece. Use only for practice patterns, not for numbers without checking.
- Secondary or forum summaries: EA Forum habit summary; press coverage of NCSC and Cyberhaven.

## Overall gaps
- Shared links and screenshots: barely researched.
- Approval fatigue and whether people click through agent prompts: not researched.
- Non-technical anonymisation success rates: no evidence found.
- Public company one-page rules: not found.
- Training evidence specific to AI data habits: not found; evidence is indirect (phishing, physical activity, alcohol).
- Most official-body statements were checked through snippets, not full documents.
