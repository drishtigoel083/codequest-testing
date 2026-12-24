# CodeQuest Testing

Manual and automated testing of [CodeQuest](https://code-quest-teal.vercel.app/), an AI-powered online coding platform.

## What was tested
- 12 manual test cases covering signup, login, code submission and AI assistance
- 2 automated Playwright tests: valid login and wrong password

## Tools
Playwright (JavaScript), Excel

## Suggested improvement
Signing up with a registered email shows "Error registering user".
The message should say that the email is already registered.

## Run the automated tests
Open the folder containing `package.json`, then run:

    npm install
    npx playwright install
    npx playwright test login.spec.js --project=chromium
