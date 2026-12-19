# Module 7 Assignment — Selenium Dynamic Controls

This repository contains automated Selenium WebDriver tests for the Module 7 Dynamic Controls assignment.

**Target site:** https://the-internet.herokuapp.com/dynamic_controls

## Technology

- Node.js
- Selenium WebDriver for JavaScript
- Node.js built-in test runner (`node:test`)
- Google Chrome

## Requirements

- Node.js 22 or newer
- Google Chrome
- Internet connection for the target site and Selenium Manager's driver setup

The submitted test run was performed with **Node.js v26.15.0**. Selenium Manager is used to resolve the matching ChromeDriver; no manual ChromeDriver download is configured.

## Install and run

Open a terminal in the project directory and run:

```bash
npm install
npm test
```

The test command is:

```bash
node --test --test-reporter=spec
```

To run Chrome in headless mode:

**Windows PowerShell**

```powershell
$env:HEADLESS="true"
npm test
```

To change the name entered in Test 2, set `TEST_NAME`. The default used by the submitted run is `S. M Masum`:

**Windows PowerShell**

```powershell
$env:TEST_NAME="Your Name"
npm test
```

## Automated tests

### Test 1 — Remove the checkbox

1. Starts a new Chrome WebDriver session and opens a fresh page.
2. Confirms the checkbox is initially present and visible.
3. Clicks **Remove**.
4. Uses explicit waits for the `It's gone!` message and for the checkbox element to be removed from the DOM.

### Test 2 — Enable the text field

1. Starts a separate new Chrome WebDriver session and opens a fresh page.
2. Confirms the text field is initially disabled.
3. Clicks **Enable**.
4. Uses an explicit wait until the field is enabled.
5. Types the configured name and verifies the field value.
6. Verifies that the `It's enabled!` message appears.

Each test creates and closes its own WebDriver session, so each test starts from a freshly opened page. Synchronization is performed with Selenium explicit waits (`driver.wait` and `until`); no `driver.sleep()` or fixed sleep is used.

## Test run evidence

The following screenshot was captured from the actual local terminal run supplied for this assignment. It shows both tests passing, with **2 tests, 2 passed, and 0 failed**.

![Terminal screenshot showing both Selenium tests passing](./screenshots/terminal-tests-passed.png)

## Repository contents

```text
Module_7_Selenium_Assignment/
├── .gitignore
├── AI_ASSISTANCE_NOTE.txt
├── package.json
├── README.md
├── screenshots/
│   └── terminal-tests-passed.png
└── tests/
    └── dynamic-controls.test.js
```

`node_modules/` is excluded by `.gitignore` and must not be committed.

## GitHub submission

1. Create a new **public** GitHub repository.
2. Upload the contents of this project folder (the files and folders listed above).
3. Confirm that `README.md`, `.gitignore`, the test code, and the terminal screenshot are visible in the repository.
4. Do not upload `node_modules/`.
5. Submit the public repository URL.
