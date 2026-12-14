# Cắt chữ trên slide, deck 2.1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cắt chữ trên 29 slide nặng nhất của deck 2.1 "Break the Brief". Ý bị cắt chuyển xuống speaker notes.

**Architecture:** Sửa thẳng file HTML từng slide của artifact Slides, chỉ thay chữ, giữ khuôn và thứ tự. Làm 5 slide mẫu trước, Winnie duyệt ảnh chụp rồi mới làm 24 slide còn lại và publish.

**Tech Stack:** Artifact Slides `2639488e-7454-4772-b2e1-84b5ed72dcc5`, Python, headless Chrome, `lint_vi.py`, `check_deck.py`.

**Spec:** không có file riêng. Yêu cầu của Winnie: "chữ trên slide còn nhiều quá, mình muốn giảm thêm nữa".

## Hiện trạng

- Deck 2.1 có 83 slide, 3.946 chữ. 14 slide sau `s63` là Appendix.
- Phần chính có 30 slide trên 60 chữ, plan này sửa 29 (từ 2.555 xuống khoảng 1.270 chữ). Nặng nhất: `mine-examples` 189, `rp-sources` 127, `s41` 116, `move-challenge` 109, `rq-compare` 108.

## Global Constraints

- Ngưỡng: slide thường tối đa 45 chữ; bảng, so sánh, ví dụ tài liệu, prompt, bài tập và quiz tối đa 70 chữ; riêng bảng năm dòng `mine-examples` tối đa 100.
- Chữ trên slide tiếng Anh, notes tiếng Việt ("chúng ta" cho cả nhóm, "bạn" cho từng người).
- Ý bị cắt phải có trong notes. Notes đã nói ý đó rồi thì không chép thêm. Notes giữ dạng gọn: câu mở, nhóm đánh số theo thứ tự slide, tối đa một "Câu hỏi cho lớp:".
- Không đổi số liệu, ID nguồn, ghi công tác giả ("after David J. Bland"), chữ "Illustrative example".
- Không đổi khuôn, cỡ chữ (tối thiểu 24px), màu, thứ tự slide, click reveal.
- Đọc lại file ngay trước khi sửa. Winnie sửa trên trang thì giữ bản của Winnie.
- Không commit, không push.

## Ngoài phạm vi

- Appendix, deck 2.2, deck Practice.
- Slide từ 60 chữ trở xuống, và `assumption-map` (chữ trên đó là nhãn sticky và ghi công).

## Review Focus

1. Cắt mất một ý mà notes không có: mỗi ý bỏ đi phải tìm lại được trong notes (Task 2, Step 3).
2. Câu trích ở `move-reframe` không còn khớp nguyên văn với `brief-example` (Task 2, Step 2).
3. Publish đè lên chỗ Winnie vừa sửa, nhất là `feed-know` (Task 3, Step 1).
4. Card trống hoặc lệch chiều cao sau khi chữ ngắn đi (Task 2, Step 4).
5. `s41` lệch việc cần làm với file practice (Task 3, Step 3).

## Chữ mới

Mỗi khối là toàn bộ chữ còn lại trên slide. `/` ngăn các khối chữ trên slide.

### Mẫu (Task 1)

#### mine-examples
```text
Example · Evidence in the context library / Check the assumption
Five assumptions, checked against what we already have.
Assumption / Type / Evidence / Validation
Customers struggle to change a slot / Problem / “Couldn’t change the slot” (I02) / Passed
Price makes customers leave / Problem / I02: the wait bothers more / Failed
Push notifications get read / User / No user source / Not tested → interview
A day-7 reminder works / Solution / No source for day 7 / Not tested → analytics
Reorder rate +9 points / Business / No source for timing / Not tested → stakeholders
B: brief · R: review · F: forum · I: interview
```

#### rp-sources
```text
Pick the source / Match the question to a source
Check first
Team knowledge: context library / Market: desk research / Limits: stakeholders
What people say / What people do / Why / How many
Interview / Why, in context / Not: how many
Observation / Actions, in context / Not: how many
Analytics / What, how often / Not: why
Survey / How many agree / Not: the unknown
```

#### s41
```text
Homework · due Saturday 19/12, 20:00 / Get ready for Sunday
Context library / Add your project files, anonymised
Break the brief / Scope, assumption map, research questions
Research plan / One method per question, timeline, draft questions
User interview / Interview one person. Ask to record
Finished work goes on your hub
```

#### rq-compare
```text
Example / Weak and rewritten
Type / Weak / Rewritten
Yes/no / “Do they drop orders over slots?” / “What makes them give up?”
Preference / “Blue or green button?” / “How do they choose a slot?”
Hypothetical / “Would you use a change button?” / “What did you do last time?”
Fishing / “What do you think of the app?” / “What is hard about picking a slot?”
```

#### move-challenge
```text
What AI does / Challenge the scope
AI challenges / Ask real people
“New customer” is undefined / Who counts as new?
No one confirmed the scope / Who else must agree?
The cancel guardrail can be gamed / Happy, or can’t find cancel?
AI plays the critic. Real people answer.
```

### Còn lại (Task 2)

#### feed-why
```text
Why / Why this is the first step
01 / AI only knows what you give it / Without context, it guesses.
02 / The least effort / The documents already exist.
03 / Reused later / Build it once.
```

#### feed-know
```text
Inside the team / Start with what the team already has
PRD and specs / Team decisions
Support tickets and chats / Reported problems
Reviews and forums / Unprompted opinions
Past research / Earlier findings
Analytics / Real behaviour
Meeting notes / Open discussions
```

#### feed-library
```text
How / Build a context library
01 / Anonymise first
02 / Convert to markdown
03 / Add a file header
04 / One folder with an index
tickets-2026-10.md / --- / source: support tickets / date: 2026-10 / author: Support team / caveat: only users who contacted us / ---
```

#### feed-scratch
```text
Nothing yet? / A new project: where to start
01 / Write team beliefs / Mark each one assumed.
02 / Gather public sources / Note every source.
03 / Ask stakeholders / Save the answers.
No source? Write “no source yet”.
```

#### recap-feed
```text
Recap · Feed / Feed AI what the team knows
Start from what the team has.
One context library, names hidden.
New project: beliefs, public sources, stakeholders.
Your turn / What is still “no source yet”?
```

#### scope-def
```text
Definition / Scope in a brief
WHAT / What we clarify from any brief: question, decision, outcome, metric, beliefs, agreement.
WHY / Agree on success before designing.
WHEN / First, before challenging assumptions.
```

#### brief-example
```text
Example · Delivery App / A brief as it arrives
It can come from / Strategy / Outcome / Request
Discovery doc · Illustrative example
New customer onboarding / Business request
Goal / Lift second orders from 41% to 50%.
What we see / New customers don’t understand the app.
Proposed solution / Add a four-step onboarding.
Team view / Price is the main reason.
Limits / No price changes.
```

#### move-reframe
```text
What AI does / Rip the brief
Type / The brief says
Goal / “from 41% to 50%”
Problem / “don’t understand the app”
Solution / “a four-step onboarding”
Assumption / “Price is the main reason”
Constraint / “No price changes”
Solution, rewritten as a problem: / “New customers don’t understand the app”
```

#### assumption-source
```text
Where it starts / Where do assumptions come from?
Trigger / We believe
Brief: “Send a reorder push” / Customers forget to reorder
Outcome: “Raise the reorder rate” / We can change the cause
CEO or PO: “Add loyalty” / Customers leave for deals
Complaint: “I can’t change my slot” / Many customers hit this
The assumption is what must be true.
```

#### assumption-new-project
```text
New project / No evidence yet? Work it anyway
Start from the request / What must be true?
Sort by importance / Evidence is weak everywhere.
Borrow signals / Not from your users.
Ask real users / Start with the top 3.
“No source yet” tells you what to research.
```

#### move-mine
```text
How to use AI / Find assumptions in documents
Give it documents / Numbered brief, PRD or research
AI returns assumptions / With quote and location
Check / Open each location
Cross-check / Validated or needs evidence
Example: assumptions-map.md
```

#### rq-def
```text
Definition / What is a research question?
Assumption / Research question
We believe it / We need to learn it
A statement / An open question
“Price is why customers leave.” / “Where does price sit in why they don’t reorder?”
One assumption, one decision.
```

#### rq-ai
```text
Prompt / Let AI draft the questions
Here are our top 3 assumptions, scope and decisions: [paste]
Write one research question per assumption.
No yes/no, preference or hypothetical questions.
Return: Assumption · Question · Decision.
Check: one to one / no weak forms / no built-in answer
```

#### rq-list
```text
Output / Three assumptions, three questions
Assumption / Research question / Decision
Can’t change the slot / What do they do to move it? / Build change-slot?
Price drives churn / Where does price sit? / Which problem first
A day-7 reminder works / When do they reorder? / Which day to send
This list feeds the research plan.
```

#### recap-brief
```text
Recap · Break the brief / From a brief to research questions
Rewrite as a problem, challenge the scope.
Check assumptions, test the risky ones.
Turn the top ones into questions.
Your turn / Which assumption would hurt most if wrong?
```

#### rp-moves
```text
Three ways to use AI / AI drafts, you choose
AI does / You do
01 / What do we know? / Cites sources / Open every ID
02 / Method per question / Offers two / Choose one
03 / Challenge the plan / Flags useless rows / Cut them
```

#### rp-prompt
```text
Prompt / One question at a time
For this research question: [paste]
Propose two different methods: answers, limits, data, effort.
At least one is not an interview. Pick one, not both.
Give context first / Watch the interview default / Skip “write a research plan”
```

#### recap-plan
```text
Recap · Research plan / One question, one way to answer it
Interview is one option.
AI drafts, you choose.
Roll the plan into a timeline.
Your turn / Which question needs no interview?
```

#### s36
```text
How to / Planning with AI
Interview plan / AI drafts goal, profile, screener
Interview questions / AI drafts 10, you cut half
Interview script / AI drafts, you trial-run
“Tell me about the last time you changed a slot.” / Keep
“Aren’t slots too rigid?” / Cut: leading
```

#### s58
```text
From plan to guide / From research question to interview questions
What do they do when they need to move a slot?
“Tell me about the last time you changed a delivery time.” / A story
“What did you do then?” / Actions
“What happened next?” / Outcome
```

#### rec-transcript
```text
Outcome / Recording and transcript
The raw material for every later step.
Session / Context it gives / With AI
User interview / What people say / Pulls quotes
User testing / What people do / Flags friction
```

#### s60
```text
Before giving it to AI / Rules for user data
01 / Consent, including AI use / No? Stop here.
02 / Anonymise on your machine
AI sees P1, P2 only
03 / Keep real names outside the project
```

#### recap-users
```text
Recap · Understand our users / From research question to interview
Every question traces to an assumption.
AI drafts, you moderate.
Check consent, hide names.
Your turn · type it in chat / Which question can’t you trace?
```

#### quiz-discover
```text
Quick check / In Discover, which tasks should go to AI?
A / Find assumptions in documents
B / Play a user you haven’t met
C / Draft method options
D / Guess constraints without documents
E / Check assumptions against the hub
Answer: A, C, E / Users answer the rest.
```

---

### Task 1: 5 slide mẫu

**Files:**
- Modify: `project/slides/{mine-examples,rp-sources,s41,rq-compare,move-challenge}.html` (bản làm việc trong scratchpad, chưa publish)

**Interfaces:**
- Produces: thư mục làm việc `<scratchpad>/cut/project/` chứa `deck.json` và `slides/`; `<scratchpad>/cut/shots/<id>.png` cho Task 2 dùng lại.

- [ ] **Step 1:** `read_file` 5 slide và `deck.json`, ghi lại `version`. Chép vào `<scratchpad>/cut/project/`.
- [ ] **Step 2:** Thay chữ đúng theo khối ở trên. Bỏ thẻ chữ thừa, không để thẻ rỗng.
- [ ] **Step 3:** Thêm ý bị cắt vào `<aside>`: câu trích đầy đủ và ID nguồn của `mine-examples`; dòng "Won’t tell you" và mô tả nguồn của `rp-sources`; "Sunday, in class: review your interviews, then learn to ingest the transcript" và "Drafts can stay in .md" của `s41`; câu rewritten đầy đủ của `rq-compare`; câu challenge đầy đủ của `move-challenge`.
- [ ] **Step 4:** Render từng slide: bỏ `<aside>`, bọc `<section>` vào HTML 1920x1080 (`section{position:relative}x-shape{display:block}`), chụp bằng `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --window-size=1920,1080 --screenshot=...`. Đọc ảnh. Expected: không tràn khung, card cùng hàng bằng nhau, không còn chỗ trống lớn.
- [ ] **Step 5:** Gửi 5 ảnh bằng `SendUserFile` và **dừng chờ Winnie duyệt**.

### Task 2: 24 slide còn lại

**Files:**
- Modify: 24 file trong mục "Còn lại"

**Interfaces:**
- Consumes: thư mục làm việc và cách render của Task 1; mức cắt Winnie đã duyệt (Winnie đổi mức thì sửa các khối chữ trong plan này trước).
- Produces: 29 file đã sửa trong `<scratchpad>/cut/project/slides/`.

- [ ] **Step 1:** `read_file` 24 slide, chép vào thư mục làm việc, thay chữ theo khối.
- [ ] **Step 2:** Kiểm câu trích. Expected: `41% to 50%`, `don’t understand the app`, `a four-step onboarding`, `Price is the main reason`, `No price changes` đều có trong cả `brief-example.html` và `move-reframe.html`.
- [ ] **Step 3:** Đưa ý bị cắt vào notes. Prompt đầy đủ của `rq-ai` và `rp-prompt` chép nguyên văn tiếng Anh vào notes. Rà từng slide: so chữ cũ với chữ mới, ý nào mất thì phải có trong notes.
- [ ] **Step 4:** Render 24 slide và đọc ảnh, tiêu chí như Task 1 Step 4.
- [ ] **Step 5:** Đếm chữ. Expected: theo ngưỡng ở Global Constraints. Slide nào vượt vì nhãn bắt buộc thì ghi vào báo cáo.

### Task 3: Publish và đồng bộ

**Files:**
- Modify: `lessons/02-discover-the-problem/materials/discover-the-problem-slide-outline.md` (dòng `- On-slide:` của 29 slide)

**Interfaces:**
- Consumes: 29 file của Task 2, `version` đọc ở Task 1.

- [ ] **Step 1:** `list_files` lấy version đang live. Khác version đã ghi thì đọc lại các file đó, áp lại thay đổi lên bản mới. Rồi `publish_files` patch 29 file với `base_version` là bản live.
- [ ] **Step 2:** Chạy `python3 <teaching-slide-deck>/scripts/check_deck.py <scratchpad>/cut/project`. Expected: không có lỗi mới so với trước khi sửa.
- [ ] **Step 3:** Sửa `On-slide` trong outline cho khớp. So `s41` với file practice của Lesson 2. Expected: việc cần làm và nhãn (Homework)/(In class) không đổi. Outline sửa cả notes nếu block đó có.
- [ ] **Step 4:** `python3 <vi-edit>/scripts/lint_vi.py <29 slide> --notes-only` và `lint_vi.py <outline>`. Expected: notes 0 ERROR; outline không tăng so với 15 ERROR hiện có.
- [ ] **Step 5:** Báo Winnie: số chữ trước và sau, slide vượt ngưỡng, chỗ chưa xem trên trang thật. `discover-the-problem-lesson.md` không sửa vì không đổi ý nào.
