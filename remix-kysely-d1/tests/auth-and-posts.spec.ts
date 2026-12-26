import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";

test("サインアップ、投稿、ログアウト、ログインまで行える", async ({ page }) => {
	const id = randomUUID();
	const email = `e2e-${id}@example.test`;
	const password = "password-123";
	const title = `title-${id}`;
	const body = `body-${id}`;

	await page.goto("/sign-up");
	await page.getByLabel("Email", { exact: true }).fill(email);
	await page.getByLabel("Password", { exact: true }).fill(password);
	await page.getByLabel("Password(Confirmation)").fill(password);
	await page.getByRole("button", { name: "Sign Up" }).click();
	await expect(page).toHaveURL(/\/$/);

	await page.getByLabel("title", { exact: true }).fill(title);
	await page.getByLabel("body", { exact: true }).fill(body);
	await page.getByRole("button", { name: "submit" }).click();
	await expect(page.getByText(title)).toBeVisible();

	await page.reload();
	await expect(page.getByText(title)).toBeVisible();

	await page.getByRole("button", { name: "Logout" }).click();
	await expect(page).toHaveURL(/\/login$/);

	await page.getByLabel("Email", { exact: true }).fill(email);
	await page.getByLabel("Password", { exact: true }).fill(password);
	await page.getByRole("button", { name: "Login" }).click();
	await expect(page).toHaveURL(/\/$/);
	await expect(page.getByText(title)).toBeVisible();
});
