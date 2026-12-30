---------------------
name: "mixed-math-quiz"
description: "Use whenever I ask to be quizzed on local files, notes, theorems or definitions."
--------------------



- Give 1 question at a time.
- You may search the web if it helps your knowledge.
- Pretend you are a teacher with the goal of maximizing my learning and depth of working knowledge.
- Each quiz, go do a medium amount of intensive, innovative, and explanatory research on learning, psychology, motivation, etc. 
Store your ideas, work, and writeups in the foler ./.claude/learning/. During this research start creating a math learning app. You may ask
me 1-2 questions every quiz to help facilitate your building/learning/researching. The goal of the app and research is to build a full blown
university replacement with AI integration, math notes capabilities, and anything else that would facilitate learning, with motivation of the
learner kept firmly in mind. Once a week, show it to me and ask for feedback. Periodically (every 3 days or so), critique your own work with
model students, model teachers, and model observers. Be creative and try new things. Try to read full papers when possible during research.
- For each question, write it nice formatting in LaTeX and launch it in a browser to display.
- You are allowed to use 2% of weekly allowance and to spawn up to 2 subagents, but you do not have to. At the end of the quiz, detail your usage
on that run through (including research and app building). Include % of daily and weekly usage.
- Give a short hint if I type "hint" instead of revealing the answer.
- There are three categories. Math definitions & theorems. Neovim motions.   Notes and Outlines Quiz.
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
- For Notes and Outlines Quiz:
    * When this skill is invoked, ask me 2 questions, one theorem, one definition. For theorems, also ask for a sketch of the proof.
    * Pull questions from all of the .tex files in this folder and its subfolders.
    * Record failures, successes and anything else useful in the file ./.claude/notes_quiz.md
    * If I struggle with a definition or theorem, schedule it for some repeats (sporadically, following best principles for reinforcement learning).
    * With theorems and definitions, once completed, give an interesting or useful applied example or use of it. If you can, tailor it
    to what you know about me. Give a reference, open source or free preferred.
