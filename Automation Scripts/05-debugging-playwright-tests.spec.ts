import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';

type AccountFile = {
  users: { username: string; password: string; role: string; name: string }[];
};

const accountsPath = join(dirname(fileURLToPath(import.meta.url)), '../fixtures/accounts.json');
const accounts = JSON.parse(readFileSync(accountsPath, 'utf8')) as AccountFile;
const admin = accounts.users.find((user) => user.role === 'admin');

if (!admin) {
  throw new Error('Demo admin account is missing from fixtures/accounts.json');
}

// A readable assertion message is the debug aid this suite always runs.
// page.pause() opens the inspector only when PWDEBUG=pause. A normal run does not stop.
test.describe('debugging @foundation', () => {
  test('shows a readable error for a bad password', async ({ page }) => {
    if (process.env.PWDEBUG === 'pause') {
      await page.pause();
    }

    await page.goto('/login');
    await page.getByLabel('Username').fill(admin.username);
    await page.getByLabel('Password').fill('wrong-password');
    await page.getByRole('button', { name: 'Sign in' }).click();
    // The second argument is the sentence Playwright prints if this check fails.
    await expect(
      page.getByRole('alert'),
      'A bad password should show the sign-in error.',
    ).toHaveText('The username or password is incorrect.');
  });
});
