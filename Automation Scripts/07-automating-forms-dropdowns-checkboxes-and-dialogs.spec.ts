import { expect, test } from '@playwright/test';

// Form controls and browser dialogs. Register a dialog listener before the click
// that opens the dialog, or the event can fire before the test is listening.
test.describe('form controls @foundation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/forms');
  });

  test('selects a size, a checkbox, and a radio button', async ({ page }) => {
    // selectOption uses the option value, which is "medium".
    await page.getByLabel('Size').selectOption('medium');
    await expect(page.getByLabel('Size')).toHaveValue('medium');

    // Checked and unchecked are two states of the same checkbox.
    const extraShot = page.getByRole('checkbox', { name: 'Extra shot' });
    await extraShot.check();
    await expect(extraShot).toBeChecked();
    await extraShot.uncheck();
    await expect(extraShot).not.toBeChecked();

    const oat = page.getByRole('radio', { name: 'Oat' });
    await oat.check();
    await expect(oat).toBeChecked();
  });

  test('shows an HTML message and does not open a browser dialog', async ({ page }) => {
    let sawDialog = false;
    // If a window.alert appeared, this listener would record it.
    page.on('dialog', async (dialog) => {
      sawDialog = true;
      await dialog.dismiss();
    });

    await page.getByRole('button', { name: 'Save order' }).click();
    // The page uses an in-page alert, not a browser dialog.
    await expect(page.getByRole('alert')).toHaveText('Choose a size');
    expect(sawDialog).toBe(false);
  });

  test('accepts an alert', async ({ page }) => {
    let message = '';
    page.once('dialog', async (dialog) => {
      message = dialog.message();
      await dialog.accept();
    });

    await page.getByRole('button', { name: 'Notify the kitchen' }).click();
    expect(message).toBe('Kitchen notified');
    await expect(page.getByRole('status')).toHaveText('Kitchen notified');
  });

  test('dismisses a confirmation', async ({ page }) => {
    let type = '';
    page.once('dialog', async (dialog) => {
      type = dialog.type();
      // dismiss() is the Cancel button on a confirm dialog.
      await dialog.dismiss();
    });

    await page.getByRole('button', { name: 'Clear the form' }).click();
    expect(type).toBe('confirm');
    await expect(page.getByRole('status')).toHaveText('Clear cancelled');
  });
});
