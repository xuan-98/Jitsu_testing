import { until, WebDriver } from "selenium-webdriver";

export async function waitForUrlContainsValue(driver: WebDriver, value: string, timeout = 10000) {
    await driver.wait(until.urlContains(value), timeout);
}