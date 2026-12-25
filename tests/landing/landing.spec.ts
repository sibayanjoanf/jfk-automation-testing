import { test } from "@playwright/test";
import { LandingPage } from "./landing.page";

test.describe("Landing Management", async () => {
  let landingPage: LandingPage;

  test.beforeEach(async ({ page }) => {
    landingPage = new LandingPage(page);
  });

  // no collection drawer assertion yet
  test("navigateToHeaderNavs - navigate to header navigations", async ({}) => {
    await landingPage.goToBaseUrl();
    await landingPage.navigateToHeaderNavs();
  });

  test("navigateAndAssertHero - navigate to collection page and assert hero elements", async ({}) => {
    await landingPage.goToBaseUrl();
    await landingPage.navigateAndAssertHero();
  });

  test("navigateToCategories - navigate to product categories section", async ({}) => {
    await landingPage.navigateToCategories();
  });
});
