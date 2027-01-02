# App critique, 2027-01-01

**These are simulated opinions.** Claude wrote them after reading the code and content of app/ (index.html, lab.html, content.js, logic.js, tutor.py). No student, teacher or observer used the app, and nobody looked at it in a browser for this. Code facts are marked (code). The rest is judgment.

## Most serious problems, ranked
1. **The first visit shows the whole proof before any attempt.** At level 0 no step is hidden, and the page says "Read the proof" (code). This breaks the app's own rule, attempt first. Fix now.
2. **At review time your old proof is already in the answer box.** `db.notes` keeps one text per theorem and reloads it (code). "Prove it from the statement" can then be done by rereading. The due dates and "solid" counts would measure little. Fix now.
3. **Three theorems and one physics lab cannot carry a master's degree.** Nothing shows what is missing, what comes next, or that data science has no content. A map makes the gap visible; it does not fill it.
4. **Proofs are typed as plain text.** The stated goal is writing proofs in LaTeX, but the box has no preview and no way out to a .tex file.
5. **"Solid" has no meaning on the page.** The learner can press it after only reading, and the level rises (code). The saved history records only a time and a score, so nobody can later tell a proof from memory from a proof just read.
6. **Saved data can be lost quietly.** Each tab writes back the copy it loaded, so two open tabs overwrite each other. Unreadable saved data is replaced by an empty record (code). More pages would make both worse.
7. **Much of what the learner writes is never seen again.** Reasons from "Check your last line" are only in the export. Predictions in the Atwood lab are not saved at all (code).

## Model student
- Good: every step has a "Why?" and a fuller "Explain more", and the nudge comes before the diagnosis.
- "I opened the Contraction Lemma and the proof was just there, so I read it. I felt I understood. I am not sure I could do it tomorrow."
- "Seven things are on one page: proof, hypotheses, debugging, last line, questions, prompt, rating. When I am tired I do not know which one is enough."
- "I see what is due, but not what I am working toward."

## Model teacher
- Good: wrong arguments to debug, and hypotheses tied to the steps that use them. Few textbooks do this.
- "At the highest level the steps are hidden, yet the hypothesis exercise asks which numbered step uses each one. That question cannot be answered until the steps are opened."
- "Nothing judges the written proof, only the student does. The app should say what 'solid' requires."
- "The field for prerequisites is empty for all three theorems, so the app cannot send a struggling student one step back."

## Model observer
- Good: attempts come before the tutor prompt, AI answers are labeled as unchecked, and use is limited and logged.
- "I cannot tell from the data whether learning happened. I would record which level was shown, how many steps were opened, and whether the learner skipped the attempt."
- "Motivation rests on due dates. Showing what each topic lets you do is a better reason to return than a streak."
- "The scheduler is a rule of thumb, as its own comment says. With so few reviews it cannot be tuned yet."

## What this changes in today's build
- Problems 1 and 2: an attempt box comes first, with "I'm tired, show me the proof" beside it. Earlier attempts are kept, but folded away.
- Problem 3: the map says plainly which units have no content.
- Problem 4: the notebook.
- Problem 5, in part: the page says what each rating means, and the level, opened steps and skipped attempts are saved.
- Problem 6: all pages share one storage file that rereads before each write, and damaged data is set aside, not erased.
- Problem 7, in part: the new data lab saves predictions and answers and shows recent rounds. The older two are not fixed.

## Still open
More theorems (the real bottleneck), prerequisites per theorem, showing last-line reasons again at review, saving Atwood predictions, turning pictures of handwriting into LaTeX.
