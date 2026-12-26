# TensorPass AI Connect — Release & QA Automation Demo

End-to-end Playwright test suite and GitHub Actions CI pipeline validating the `@tensorpass/aiconnect-elements` Web Component (`<aiconnect-chat>`).

## What is Tested
- **Shadow DOM & Custom Element Mounting:** Verifies `<aiconnect-chat variant="popup">` initializes cleanly with zero uncaught page errors.
- **Client-Side Tool Registration & Execution:** Validates `listTools()` and `callTool()` for a custom `find_item` inventory tool.
- **Argument Sanitization Edge Case:** Ensures tool queries still match when free-tier models wrap arguments in `<query#id>` metadata tags.
- **Popup Lifecycle & Fallback UI:** Tests launcher open/close toggling (`aiconnect-toggle` state) and no-wallet/free-tier rendering in headless Chromium.
- **Automated CI:** Runs the full Playwright suite on every push and pull request via GitHub Actions.

## Run Locally
```bash
npm install
npx playwright install chromium
npx playwright test
```