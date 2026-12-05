# playwright-kickstart

**Zero to Automation Engineer · P0 Playwright Kickstart**
Write your first 3 Playwright tests in one live session.

Class: Thu 10 Dec 2026, 8:30–10:00pm on Zoom.

In this repo you will build 3 tests for [saucedemo.com](https://www.saucedemo.com) (a public practice shop):

1. **Login** – a user logs in and sees the products page.
2. **Failed login** – a wrong password shows an error message.
3. **Add to cart** – a user adds an item and the cart shows 1.

At the end you push them to **your own GitHub**.

---

## 1. What you need first

| Tool | Version | Check it with |
|---|---|---|
| Node.js | 20 LTS or newer | `node -v` |
| npm | comes with Node.js | `npm -v` |
| Git | any recent | `git --version` |
| VS Code | latest | open it |
| Playwright Test for VSCode extension | latest | VS Code → Extensions → search "Playwright" |

You also need a free GitHub account.

> **Tip:** When you open this folder in VS Code, it will suggest the Playwright extension. Click **Install**.

---

## 2. Install (do this before class)

Open a terminal. On Windows, use **PowerShell** or the VS Code terminal (`` Ctrl + ` ``).

```bash
# 1. Download the repo
git clone https://github.com/zuhairradzi/playwright-kickstart.git
cd playwright-kickstart

# 2. Go to the class start branch
git switch p0-class-01-start

# 3. Install the packages listed in package.json
npm install

# 4. Download the browser Playwright will control (Chromium)
npx playwright install chromium
```

`npx` runs a tool from your project without installing it globally.

### Prove it works

```bash
npm run setup-check
```

You should see **1 passed** in green. That test opens saucedemo.com and checks the page title is "Swag Labs".
If it is green, you are ready for class. 🎉

If it is red, see [Where people get stuck](#6-where-people-get-stuck).

---

## 3. Run the tests

| What you want | Command |
|---|---|
| Run all tests (no browser window) | `npm test` |
| Run all tests and watch the browser | `npm run test:headed` |
| Open UI mode (click to run, see each step) | `npm run test:ui` |
| Run only the setup check | `npm run setup-check` |
| Run one file | `npx playwright test tests/setup-check.spec.ts` |
| Open the HTML report from the last run | `npm run report` |
| Check your TypeScript for mistakes | `npm run typecheck` |

You can also run tests from VS Code: click the **Testing** icon (the flask) on the left, then the ▶ button next to a test.

### Trace Viewer

Every run records a **trace**: a step-by-step replay of the test with screenshots, clicks and network calls.
This repo turns it on for every test (`trace: 'on'` in `playwright.config.ts`).

Two ways to open it:

```bash
# From the HTML report: open it, click a test, then click the trace
npm run report

# Or open one trace file directly (the path is printed when a test fails)
npx playwright show-trace test-results/<test-folder>/trace.zip
```

---

## 4. Switch branches

Each class has two branches:

- **`start`** – where you begin in class. Code to fill in.
- **`solution`** – the finished code. Use it to check your work or catch up.

```bash
# See all branches
git fetch --all
git branch -a

# Go to a branch
git switch p0-class-01-start
git switch p0-class-01-solution
```

**Got changes you don't want to lose?** Git will stop you from switching. Save them first:

```bash
# Option A: save your work as a commit
git add .
git commit -m "My class 1 work"

# Option B: put your changes aside for now
git stash
git switch p0-class-01-solution
# ...look around...
git switch p0-class-01-start
git stash pop        # bring your changes back
```

**Compare your code with the solution:**

```bash
git diff p0-class-01-solution -- tests/
```

### Branch plan

| Class | Date | Branch | What it adds |
|---|---|---|---|
| — | — | `main` | The scaffold: config, tsconfig, README, `.gitignore` and the setup check. |
| 1 | Thu 10 Dec 2026 | `p0-class-01-start` | Same as `main`, plus empty test files for login, failed login and add to cart with `// TODO` steps to fill in during class. |
| 1 | Thu 10 Dec 2026 | `p0-class-01-solution` | The 3 finished tests (login, failed login, add to cart), all green, using `getByRole` and Playwright's auto-waiting. |

---

## 5. Push to your own GitHub (for your certificate)

This repo belongs to the instructor. You push your work to **your own** copy.

1. On GitHub, click **New repository**. Name it `playwright-kickstart`. Leave it **empty** (no README, no .gitignore).
2. In your terminal, inside this folder:

```bash
# Keep the instructor's repo as "upstream", so you can still get updates
git remote rename origin upstream

# Point "origin" to your own repo (copy the URL from GitHub)
git remote add origin https://github.com/<your-username>/playwright-kickstart.git

# Commit your work
git add .
git commit -m "My first 3 Playwright tests"

# Push your branch and make it the main branch of your repo
git push -u origin HEAD:main
```

3. Open your repo on GitHub and check your test files are there.

### Certificate rule

You get the e-certificate when:

- your **3 tests are green**, and
- they are **pushed** to your own GitHub, and
- you **submit your GitHub link** in the form shared in class.

---

## 6. Where people get stuck

| Problem | What you see | Fix |
|---|---|---|
| Node.js not on PATH | `'node' is not recognized...` or `command not found: node` | Reinstall Node.js 20 LTS from [nodejs.org](https://nodejs.org) and tick "Add to PATH". Then **close and reopen** the terminal (and VS Code). |
| Browser not installed | `Executable doesn't exist at ...` | Run `npx playwright install chromium`. |
| Forgot `await` | Test passes too fast, or fails with strange errors like "Target page has been closed" | Put `await` in front of every `page.` action and every `expect(...)` check. |
| Wrong folder | `npm ERR! enoent Could not read package.json` | `cd playwright-kickstart` first. Run `ls` (or `dir` on Windows) and look for `package.json`. |
| Can't switch branch | `Your local changes would be overwritten` | Commit or stash first (see section 4). |
| Push asks for a password | GitHub rejects your password | GitHub needs a token, not your password. Easiest fix: install [GitHub Desktop](https://desktop.github.com) or the GitHub CLI and sign in once. |

---

## 7. Two ideas to remember

- **Auto-waiting:** Playwright waits for an element to be ready before it clicks or types. So you almost never need `sleep` or fixed waits.
- **`getByRole`:** find elements the way a user sees them, for example `page.getByRole('button', { name: 'Login' })`. These locators break less when the page changes.

---

## Project structure

```
playwright-kickstart/
├── .vscode/
│   └── extensions.json      # suggests the Playwright extension
├── tests/
│   └── setup-check.spec.ts  # proves your setup works
├── .gitignore
├── package.json             # packages and npm scripts
├── playwright.config.ts     # Playwright settings (baseURL, trace, browser)
├── tsconfig.json            # TypeScript settings
└── README.md
```

Practice site only: [saucedemo.com](https://www.saucedemo.com). Never point these tests at a real company system.
