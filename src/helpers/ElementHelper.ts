import { By, until, WebDriver } from "selenium-webdriver";

export async function waitForVisible(driver: WebDriver, locator: By, timeout = 10000) {
    const element = await driver.wait(until.elementLocated(locator), timeout);
    await driver.wait(until.elementIsVisible(element), timeout);
    return element;
}