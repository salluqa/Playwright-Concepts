# Debugging Playwright Tests

### 1. What Is Debugging a Test?

Debugging means finding why a test failed, not only that it failed. Start with the error message. It shows the expected value and the actual value. When that is not enough, you can watch or pause the run.

A VS Code breakpoint stops on a line in your test so you can inspect variables. Playwright Inspector opens when you run with `--debug` and lets you step through actions. `page.pause()` stops at a line you choose and opens that inspector. Headed mode, the `--headed` flag, shows the browser window instead of hiding it.

Each tool answers a different question. The error message is the comparison. Headed mode shows the page. A breakpoint or `page.pause()` lets you stop at one moment.

The script does not pause on a normal run. A pause waits for a person and would hang a pipeline. It runs only when you set an environment variable.

### 2. Why Do We Need It?

A failed login can be a wrong locator, a wrong password, or a changed message. Rerunning the whole file and guessing is slow. If the alert text differs, the assertion error already shows the actual sentence.

Watch the browser when the message is not enough. Headed mode helps when a click hits an unexpected control. Inspector helps when you want to try a locator on the live page. A breakpoint helps when the failure is in your TypeScript, such as a value read from a file.

### 3. Implementation

The useful failure includes a short message on `expect`:

```ts
await expect(page.getByRole('alert'), 'A bad password should show the sign-in error.').toHaveText(
  'The username or password is incorrect.',
);
```

The second argument is text for you, printed with the mismatch.

The practical test signs in with a bad password and gates the pause.

```ts
if (process.env.PWDEBUG === 'pause') {
  await page.pause();
}
await page.getByLabel('Password').fill('wrong-password');
await page.getByRole('button', { name: 'Sign in' }).click();
```

On a normal run the condition is false, so `page.pause()` is not called.

Set `PWDEBUG` to `pause` in your shell when you want Inspector at that line.

`npx playwright test --debug` opens Inspector from the start.

`--headed` only shows the window.

In VS Code, a breakpoint on `fill` stops before the password is entered.

Do not commit a bare `page.pause()`.

The gate keeps the default run moving.

### 4. Expected Result

A passing run shows the alert "The username or password is incorrect." A failing run prints your expect message plus the expected text and the actual text. If you set `PWDEBUG` to `pause`, the test stops at `page.pause()` until you resume. A normal `npm test` does not stop there.

### 5. Takeaways

- Read the assertion error before you open a debugger.
- Use headed mode to watch, and Inspector or a breakpoint to stop on one line.
- `page.pause()` and `--debug` are local tools. Do not leave a pause in the default run.
- Put a short message on `expect` when the matcher text alone would be unclear.

**Interview question:** When would you use `page.pause()` instead of only reading the error?

**Answer:** Use it when you need the live page at a specific line. The error comes first. A pause should not run in a pipeline.

### 6. References

- [Debugging tests](https://playwright.dev/docs/debug)
- [Playwright Inspector](https://playwright.dev/docs/debug#playwright-inspector)

**SEO video title:** How to Debug Playwright Tests (Step-by-Step Guide)

Join the TechNexuz WhatsApp Community to discuss tech, test automation, and QA strategies:  https://chat.whatsapp.com/HPaOvG8XfDWAotDX2mHfFM

#QA #QAEngineer #QualityAssurance #SoftwareTesting #SQA #TestAutomation #AutomationTesting #SDET #QAAutomation #Playwright #TypeScript  #WebAutomation  #APITesting  #TestFramework #AITesting #SoftwareQuality
