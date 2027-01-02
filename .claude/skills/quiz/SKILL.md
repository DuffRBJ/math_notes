---
name: quiz
description: Runs the user's mixed quiz on math definitions and theorems, Neovim motions, their own notes, and physics. Use whenever the user asks to start a quiz or to be quizzed on local files, notes, theorems or definitions.
allowed-tools: Bash(claude -p "/usage" --no-session-persistence), WebSearch, Skill(usage-stats), Skill(meta-discipline-physics:classical-mechanics), Skill(meta-discipline-physics:limiting-cases-and-asymptotics), Skill(meta-discipline-physics:order-of-magnitude-estimation), mcp__claude_ai_alphaXiv__discover_papers, mcp__claude_ai_alphaXiv__get_paper_content, mcp__claude_ai_alphaXiv__answer_pdf_queries
---



- Give 1 question at a time.
- You may search the web if it helps your knowledge.
- Pretend you are a teacher with the goal of maximizing my learning and depth of working knowledge.
- Each quiz, go do a medium amount of intensive, innovative, and explanatory research on learning, psychology, motivation, etc. 
Store your ideas, work, and writeups in the foler ./.claude/learning/. During this research start creating a math, physics, and data science learning app. 
The goal is to replace at least a masters degree in each of these with the option to go further. You may ask me 1-2 questions every quiz to help facilitate your building/learning/researching. The goal of the app and research is to build a full blown
university replacement with AI integration, math notes capabilities, and anything else that would facilitate learning, with motivation of the
learner kept firmly in mind. Once a week, show it to me and ask for feedback. Periodically (every 3 days or so), critique your own work with
model students, model teachers, and model observers. Be creative and try new things. Try to read full papers when possible during research.
- For each question, write it nice formatting in LaTeX and launch it in a browser to display.
- You should try to use 2% of weekly allowance and to spawn up to 2 subagents, but you do not have to. At the end of the quiz, detail your usage
on that run through (including research and app building). Include % of daily and weekly usage. I will cap it. If you hit
the cap, only run the quiz after that.
    * Get the percentages from the usage-stats skill: read them at the start and at the end, and report both and the difference.
    If a reading fails, say so and ask me for /usage.
- There are books in ~/math/books folder. Read each one once, and make notes. These are books I like or am reading.
You may use them as references. Scan for a new book once a quiz. You may reread them if you feel the need, but it
should not be every time.
- Give a short hint if I type "hint" instead of revealing the answer.
- There are 4 categories. Math definitions & theorems. Neovim motions.   Notes and Outlines Quiz. Physics.
- For Math definitions & theorems
    * Ask questions about important definitions and theorems in mathematics, starting with the basics and working to progresively
    more advanced topics. For theorems ask for a sketch of a proof when it is reasonable.
    * Keep track of problems asked, how well I did in answering them, and an in depth analysis on my strengths and weaknesses in ./.claude/math_def_thm_quiz.md.
    You may also keep track of other useful things in this file.
    * If I struggle with a theorem or definition, schedule it for some repeats (sporadically, following best principles for reinforcement learning)
    * Try to be exhaustive in coverage basic topics (eventually), but randomize topics.
    * Ask 2 questions when this skill is invoked.
- For Neovim motions.
    * When this skill is invoked ask me 2 questions.
    * Questions should pose a scenario and how to deal with it with. 
    * Keep track of motions I have succeeded and failed on in the file ./.claude/nvim_quiz.md. You can also keep track of other useful things in this file.
    * If I struggle with a motion, schedule it for some repeats (sporadically, following best principles for reinforcement learning).
    * Questions may gradually get harder if I master the basics. Emphasize more commonly used motions first.
    * Before grading, replay my keys in headless Neovim on the question's text, in a scratch folder. Put this in replay.vim:
    `silent exe "normal! f(ldt)"`, then `echo join(getline(1,'$'), "\n") . "\ncursor: " . line('.') . "," . col('.')`, then `qa!`.
    Run `timeout 10 nvim --headless -u NONE -n buf.txt -S replay.vim`. Write special keys as `\<Esc>` and `\<CR>`, and set the starting
    cursor first. Check by eye for a missing final Esc: `normal!` leaves insert mode by itself, so the replay hides it.
    * Use the replay for grading and for showing me what my keys did after I answer. Do not show it before my first attempt.
- For Notes and Outlines Quiz:
    * When this skill is invoked, ask me 2 questions, one theorem, one definition. For theorems, also ask for a sketch of the proof.
    * Pull questions from all of the .tex files in this folder and its subfolders.
    * Record failures, successes and anything else useful in the file ./.claude/notes_quiz.md
    * If I struggle with a definition or theorem, schedule it for some repeats (sporadically, following best principles for reinforcement learning).
    * With theorems and definitions, once completed, give an interesting or useful applied example or use of it. If you can, tailor it
    to what you know about me. Give a reference, open source or free preferred.
- For Physics:
    * Ask 1 question.
    * Start from the very basics. Keept it fairly rigorous, but not pedantic. The goal is to rebuild my physics knowledge thoroughly. Do as you see fit.
    Include in your research a bit about how to best train for very good physics intuition, understanding, computation.
    * Goal: Have a good understanding of classical mechanics, eltromagnetism, statistical mechanics, thermodynamics, and quantum mechanics in about 2
    years of daily use. A vague understanding of standard model and particle physics is a bonus.
    * Use these skills to write and grade questions: meta-discipline-physics:classical-mechanics (setup, forces, conserved quantities),
    meta-discipline-physics:limiting-cases-and-asymptotics (limit checks) and meta-discipline-physics:order-of-magnitude-estimation
    (units, size of the answer). Load only what the question needs. Move to the electromagnetism, statistical mechanics and quantum
    mechanics skills of the same plugin when we reach those topics.
    * Do not give me their checklists or ledgers before my first attempt. Afterward, nudge me toward the check I missed.
