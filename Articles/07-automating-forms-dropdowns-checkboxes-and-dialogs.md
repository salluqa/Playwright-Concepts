# Automating Forms: Dropdowns, Checkboxes, and Dialogs

### 1. What Is Form Automation?

Form automation drives the controls a person uses to complete an order. A dropdown is a `select` element. `selectOption()` chooses an option by its value, such as `medium`. A checkbox is on or off. `check()` turns it on, and `uncheck()` turns it off. A radio button is one choice in a group. `check()` selects that radio.

A browser dialog is different from text on the page. JavaScript `alert` and `confirm` open a browser window. Playwright does not find OK with a locator. You listen for the `dialog` event, read the message, and accept or dismiss it. An HTML error, such as "Choose a size", is ordinary page text. Locate those like any other element.

### 2. Why Do We Need It?

An order is a set of choices: size, an extra shot, and a milk option. Clicking Save does not prove those choices were recorded. The expected result for a checkbox is that it is checked. The expected result for a dropdown is the selected value.

A dialog that nobody answers leaves the click waiting. The page is blocked until OK or Cancel.

### 3. Implementation

The smallest dropdown check selects a value and reads it back.

```ts
await page.getByLabel('Size').selectOption('medium');
await expect(page.getByLabel('Size')).toHaveValue('medium');
```

`selectOption('medium')` chooses the option whose value is `medium`.

`toHaveValue` confirms it.

The same page also has Extra shot and milk radios.

`check()` turns the checkbox on, `uncheck()` turns it off, and `check()` on the Oat radio selects that milk.

Each action is followed by `toBeChecked` or `not.toBeChecked`.

Saving with no size sets the HTML alert "Choose a size" and does not open a browser dialog.

The test records whether a dialog appeared and expects that flag to stay false.

Notify the kitchen calls `alert`.

The listener is registered before the click, stores the message, and accepts the dialog.

The status must then say "Kitchen notified".

Clear the form calls `confirm`.

Dismissing it must set "Clear cancelled".

Register the listener first, because the click waits until the dialog is handled.

### 4. Expected Result

A passing run sets size to `medium`, checks and unchecks Extra shot, and checks Oat. An empty save shows "Choose a size" with no browser dialog. Accepting the alert yields "Kitchen notified". Dismissing the confirm yields "Clear cancelled". A failing run means a control kept the wrong value, or a dialog was left unanswered until the test timed out.

### 5. Takeaways

- Use `selectOption`, `check`, and `uncheck`, then assert the value or checked state.
- Handle `alert` and `confirm` with the dialog event, and register the handler before the click.
- HTML errors and HTML modals are page content. Browser dialogs are not.
- Accept and dismiss are different results. Assert the status that matches the choice.

**Interview question:** How do you handle a JavaScript `confirm` in Playwright?

**Answer:** Wait for the dialog event, then accept or dismiss it. Do not look for OK with `getByRole`, because the confirm box is not an element in the page.

### 6. References

- [Input](https://playwright.dev/docs/input)
- [Dialogs](https://playwright.dev/docs/dialogs)

**SEO video title:** Playwright Forms: Dropdowns, Checkboxes and Dialogs

Join the TechNexuz WhatsApp Community to discuss tech, test automation, and QA strategies:  https://chat.whatsapp.com/HPaOvG8XfDWAotDX2mHfFM

#QA #QAEngineer #QualityAssurance #SoftwareTesting #SQA #TestAutomation #AutomationTesting #SDET #QAAutomation #Playwright #TypeScript  #WebAutomation  #APITesting  #TestFramework #AITesting #SoftwareQuality

**Subheadline:** Choose options, tick boxes, and answer dialogs like a user
