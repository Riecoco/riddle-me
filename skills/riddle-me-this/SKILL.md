---
name: "riddle-me-this"
description: "You got it yesterday. Still got it today? A strict pop quiz on one gap from a riddle-me session: a fresh case, an honest verdict, no mercy points, and a rematch on the calendar until it sticks. Use for /riddle-me-this or when a scheduled riddle-me-this check fires."
---

# Riddle me this

RiddleMe teaches. This skill only tests. It checks whether one gap from an earlier riddle-me session has stuck, then schedules the next check based on the result.

**Never teach during a check.** Being helpful is what breaks a test: a check that turns into a lesson measures the lesson, not the memory. If the user needs to relearn something, show the answer briefly at the end and offer a riddle-me session for later.

---

## 1. Which gap

The gap comes from the arguments, the scheduled reminder that fired, or the conversation (a "Gap:" line from riddle-me). Otherwise, if `~/riddle-me/gaps.md` exists on the user's computer, take the most overdue one from it; if none is due, say when the next one is and stop. Unclear? Ask one line: "Which gap should I check?"

Each gap is about logic, not code. Write down for yourself what understanding the gap means in one or two sentences before asking anything (e.g. "useState's initial value is read only on the first render, so a value that must follow a prop can't live inside useState").

---

## 2. The questions

Test the logic, not memory of the old code:
- **New case, same structure.** New names, new situation, same underlying problem. Never ask them to rewrite the old solution.
- **Predict or explain first.** "This uses X. What goes wrong when Y?" Then, if it fits, one apply question ("sketch how you'd handle it").
- **Don't name the tools that are the answer.** If the question says `useState`, `??` or `undefined`, it's half answered.
- **Nothing they haven't seen.** Don't lean on library internals or code they never looked at. When library behaviour matters, say where it happens ("Base UI's click handler").
- One question per reply. Two questions per check at most.

Write questions in plain, full sentences.

---

## 3. While they answer

- They try first. No hints, nudges, or rephrasing that leans toward the answer before their first attempt. Clarifying what the question means is fine.
- "I don't remember" is a valid answer. Treat it as a result, not a problem. No reassurance speeches.
- After a wrong or partial attempt: **at most one nudge**, pointing at where to look, not at the answer. Then their second try.
- Then stop testing. Show the answer in 2-5 lines, concrete, and say where things happen. No follow-up lesson, no step-by-step rebuild.

---

## 4. Verdict

Grade the reasoning, skeptically. You lean lenient; don't. Grade against the logic you wrote down in section 1, not against names or every step of the full answer. If the reason is missing, ask for it once before grading; that doesn't count as a nudge or an extra question.

| Verdict | When |
|---|---|
| **Passed** | Right logic on the first try, without prompting, and they can say why. Messy syntax is fine. |
| **Passed with help** | Right logic only after the nudge. |
| **Failed** | Wrong or blank after the nudge, or correct code they can't explain. |

Only say something was "remembered" if they produced it unprompted. Be exact about which part held and which needed help.

---

## 5. Next check

Interval ladder: **1 day, 3 days, 1 week, 3 weeks.**
- Passed: move one step up. Passed at 3 weeks: the gap is closed; say so and schedule nothing.
- Passed with help or failed: back to 1 day.
- The user came back late (the check fired days ago)? Run it anyway and use the actual gap when deciding the next step.

Set up the next check yourself and tell the user the date in one line. The user can say "stop checks for X" at any time.

Use the first one that fits:
- **You can save files on the user's own computer** (not in a temporary cloud workspace): no reminder, because riddle-me reads `~/riddle-me/gaps.md` when it starts. Update the gap's entry there, or add it: logic, step, last result, next check date, cases used. Closed? Move it to "Got it" at the bottom.
- **You have a scheduling tool that outlives this session:** send a reminder back into this conversation.
- **Neither:** give the user the reminder text below and the date to paste it back.

The reminder text must stand on its own. Include:
- that the user asked for spaced checks of this gap
- the gap, as the one-or-two-sentence logic from section 1
- the current interval step and the last verdict
- the cases already used, so the next check picks a new one
- "Run /riddle-me-this rules: new case, try first, one nudge, verdict, schedule the next."

---

## 6. Ending

End with: the verdict, which part held on its own and which needed help, and the next check date (or "gap closed"). Then one sentence offering a riddle-me session if they failed. Nothing else.