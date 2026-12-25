import { Page, Locator, expect } from "@playwright/test";
import { config, navUrl } from "./landingdata";

export class LandingPage {
  private readonly page: Page;
  private readonly heroHeading: Locator;
  private readonly heroInfoText: Locator;
  private readonly headerNav: Locator;
  private readonly homeNavigation: Locator;
  private readonly aboutNavigation: Locator;
  private readonly collectionNavigation: Locator;
  private readonly allCollectionLink: Locator;
  private readonly faqNavigation: Locator;
  private readonly contactNavigation: Locator;
  private readonly searchNavigation: Locator;
  private readonly trackOrderNavigation: Locator;
  private readonly cartNavigation: Locator;
  private readonly cartDrawerCloseButton: Locator;
  private readonly viewCollectionButton: Locator;
  private readonly categorySection: Locator;
  private readonly categoryLink: Locator;
  private readonly categoryHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heroHeading = this.page
      .getByRole("heading")
      .filter({ hasText: "We build" });
    this.heroInfoText = this.page.getByText("leading provider");
    this.headerNav = this.page.getByRole("navigation");
    this.homeNavigation = this.headerNav
      .getByRole("link")
      .filter({ hasText: "Home" });
    this.aboutNavigation = this.headerNav
      .getByRole("link")
      .filter({ hasText: "About Us" });
    this.collectionNavigation = this.headerNav
      .getByRole("button")
      .filter({ hasText: "Collection" });
    this.allCollectionLink = this.page
      .getByRole("link")
      .filter({ hasText: "All Collection" });
    this.faqNavigation = this.headerNav
      .getByRole("link")
      .filter({ hasText: "FAQ" });
    this.contactNavigation = this.headerNav
      .getByRole("link")
      .filter({ hasText: "Contact" });
    this.searchNavigation = this.headerNav.getByRole("link").nth(5);
    this.trackOrderNavigation = this.headerNav
      .getByRole("link")
      .filter({ hasText: /^$/ })
      .nth(1);
    this.cartNavigation = this.headerNav
      .getByRole("button")
      .filter({ hasText: /^$/ });
    this.cartDrawerCloseButton = this.page
      .getByRole("button")
      .filter({ hasText: /^$/ });
    this.viewCollectionButton = this.page.getByRole("button", {
      name: "View Our Collection",
    });
    this.categorySection = this.page
      .locator("section")
      .filter({ hasText: "Product Category" });
    this.categoryLink = this.categorySection.getByRole("link");
    this.categoryHeader = this.page.locator("h1");
  }

  async goToBaseUrl(): Promise<void> {
    await this.page.goto(config.url);
    await expect(this.heroHeading).toBeVisible();
  }

  // Header Navigation
  async navigateToHome(): Promise<void> {
    await this.homeNavigation.click();
    await expect(this.heroHeading).toBeVisible();
  }

  async navigateToAbout(): Promise<void> {
    await this.aboutNavigation.click();
    await expect(this.page).toHaveURL(navUrl.about);
  }

  async navigateToCollection(): Promise<void> {
    await this.collectionNavigation.hover();
    await expect(this.allCollectionLink).toBeVisible();
    await this.allCollectionLink.click();
    await expect(this.page).toHaveURL(navUrl.collection);
  }

  async navigateToFaq(): Promise<void> {
    await this.faqNavigation.click();
    await expect(this.page).toHaveURL(navUrl.faq);
  }

  async navigateToContact(): Promise<void> {
    await this.contactNavigation.click();
    await expect(this.page).toHaveURL(navUrl.contact);
  }

  async navigateToSearch(): Promise<void> {
    await this.searchNavigation.click();
    await expect(this.page).toHaveURL(navUrl.search);
  }

  async navigateToTrackOrder(): Promise<void> {
    await this.trackOrderNavigation.click();
    await expect(this.page).toHaveURL(navUrl.track);
  }

  async clickAndCloseCart(): Promise<void> {
    await this.cartNavigation.click();
    await expect(this.page.getByText("Items in Cart")).toBeVisible();
    await this.cartDrawerCloseButton.click();
  }

  async navigateToHeaderNavs(): Promise<void> {
    const headerNavs = [
      await this.navigateToHome(),
      await this.navigateToAbout(),
      await this.navigateToCollection(),
      await this.navigateToFaq(),
      await this.navigateToContact(),
      await this.navigateToSearch(),
      await this.navigateToTrackOrder(),
    ];

    for (const goToHeaderNavs of headerNavs) {
      goToHeaderNavs;
      await this.navigateToHome();
    }

    await this.clickAndCloseCart();
  }

  // Hero
  async navigateAndAssertHero(): Promise<void> {
    await expect(this.heroHeading).toBeVisible();
    await expect(this.heroInfoText).toBeVisible();
    await this.viewCollectionButton.click();
    await expect(this.page).toHaveURL(navUrl.collection);
  }

  // Category Section
  async getCategoriesApi(): Promise<string[]> {
    const [categoryResponse] = await Promise.all([
      this.page.waitForResponse(
        (resp) =>
          resp.url().includes("/api/categories") &&
          resp.request().method() === "GET" &&
          resp.ok(),
      ),
      this.page.goto(config.url),
    ]);

    const body = await categoryResponse.json();
    return body.data.map((category: any) => category.name);
  }

  async navigateToCategories(): Promise<void> {
    const categories = await this.getCategoriesApi(); // array of category names
    const categoriesCount = categories.length;

    for (let index = 0; index < categoriesCount; index++) {
      const category = categories[index];

      await this.categoryLink.nth(index).click();
      await expect(this.categoryHeader).toHaveText(category);
      await this.navigateToHome();
    }
  }
}
