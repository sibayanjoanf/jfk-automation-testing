import { Page, Locator, expect } from "@playwright/test";
import { config, navUrl } from "./landingdata";

export class LandingPage {
  private readonly page: Page;
  private readonly heroHeading: Locator;
  private readonly headerNav: Locator;
  private readonly homeNavigation: Locator;
  private readonly aboutNavigation: Locator;
  private readonly collectionNavigation: Locator;
  private readonly allCollectionLink: Locator;
  private readonly faqNavigation: Locator;
  private readonly contactNavigation: Locator;
  private readonly viewCollectionButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heroHeading = this.page.getByText("Product Category");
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
    this.viewCollectionButton = this.page.getByRole("button", {
      name: "View Our Collection",
    });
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

  async navigateToHeaderNavs(): Promise<void> {
    const headerNavs = [
      await this.navigateToHome(),
      await this.navigateToAbout(),
      await this.navigateToCollection(),
      await this.navigateToFaq(),
      await this.navigateToContact(),
    ];

    for (const goToHeaderNavs of headerNavs) {
      goToHeaderNavs;
      await this.navigateToHome();
    }
  }

  // Hero
  async clickCollection(): Promise<void> {
    await this.viewCollectionButton.click();
  }
}
