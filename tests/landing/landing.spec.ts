import { test } from "@playwright/test";
import { LandingPage } from "./landing.page";

test.describe("Landing Management", async () => {
  let landingPage: LandingPage;

  test.beforeEach(async ({ page }) => {
    landingPage = new LandingPage(page);
    await landingPage.goToBaseUrl();
  });

  test("navigateToHeaderNavs - navigate to header navigations", async ({}) => {
    await landingPage.navigateToHeaderNavs();
  });
});
