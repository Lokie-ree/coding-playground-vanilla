# Contributing to The Coding Playground

First — welcome. The fact that you're reading this means you're closer to your
first contribution than you think.

This guide will walk you through everything you need to know to contribute to
`coding-playground-vanilla`. Read it once, then come back when you need it.

---

## Who Can Contribute

Anyone. You do not need to be an expert. You do not need permission. If you are
learning here, you belong here — and your contributions are welcome.

The best contributors are students who noticed something: a confusing explanation,
a broken example, a missing concept. If you noticed it, you can fix it.

---

## What Makes a Good Contribution

Good contributions to this repo include:

- Fixing a bug in an HTML, CSS, or JavaScript example
- Improving an explanation that was hard to follow
- Adding a code example that illustrates a concept clearly
- Fixing a typo or cleaning up a comment
- Improving the README or other documentation

You do not need to build a new feature to contribute. Small, clear, and useful
beats large and complicated every time.

---

## The Contribution Workflow

### 1. Fork the repo
Click the **Fork** button at the top of this page on GitHub. This creates your
own copy of the project under your GitHub account.

### 2. Create a folder on your Desktop
Give it a clear name — something like `coding-playground`.

### 3. Open that folder in Antigravity
Go to **File → Open Folder** and select the folder you just created.

### 4. Open the integrated terminal
Press `Ctrl + J` or `Ctrl + Shift + `` to open the terminal panel.

### 5. Clone your fork into the folder
```bash
git clone https://github.com/your-username/coding-playground-vanilla.git .
```

The `.` at the end installs the files directly into your open folder.

### 6. Create a branch
Do not work directly on `main`. Create a branch named after what you're working on:

```bash
git checkout -b fix-css-example
```

### 7. Make your changes
Edit the files in Antigravity. To preview your changes, find `index.html` in the
file explorer, right-click it, select **Copy Path**, and paste it into your
browser's address bar. Save your changes in Antigravity and refresh the browser
to see updates.

### 8. Commit your work
```bash
git add .
git commit -m "Fix broken flexbox example in layout lesson"
```

A good commit message is one sentence. It says what changed and why it matters.

### 9. Push your branch
```bash
git push origin fix-css-example
```

### 10. Open a pull request
Go to your fork on GitHub and click **Compare & pull request**. Write a short
description of what you changed and why. Then submit it.

The mentor will review your PR, leave feedback, and work through it with you if
needed. This is a learning process, not a test.

---

## Before You Submit

Run through this checklist before opening your PR:

- [ ] Your change does what you say it does
- [ ] You tested it in the browser and it works
- [ ] Your code is readable — someone else could follow it
- [ ] Your commit message describes the change clearly

---

## Code Style

This repo uses plain HTML, CSS, and JavaScript. Keep it that way.

- Use clear, descriptive names for variables and functions
- Add comments that explain *why*, not just *what*
- Match the formatting style of the files you're editing
- No frameworks, no libraries, no build tools — this is vanilla on purpose

---

## What Happens After You Submit

The mentor will review your pull request. You might get:

- **An approval and merge** — Your contribution is in. 
- **Feedback and a request to revise** — This is normal. It is not rejection.
  It means someone read your work carefully enough to help you improve it.

Either way, you will hear back. No PR gets ignored.

---

## A Note on the React Repo

There is a separate React/Next.js codebase (`coding-playground`) maintained by
the mentor. You are welcome to read it and learn from it. It is not a contribution
target for students — that repo is mentor-managed.

When you're ready to build something of your own in React, the mentor can help
you scaffold your own project. But that comes later. Start here.

---

## Still Have Questions?

Open a GitHub issue and ask. Tag the mentor if you need a direct response.
There are no bad questions, and no one here is going to make you feel bad for
being a beginner. That is the whole point.

---

*This is your repo. Treat it that way.*