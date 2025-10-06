import { Builder, By, WebDriver } from 'selenium-webdriver';
import { checkStringMatchRegex, compareEqualStrings, throwErrorIfHaveAnyError } from '../helpers/StringHelpers';
import { getCurrentDateTimeByTimezone } from '../helpers/DateTimeHelpers';
import { waitForVisible } from '../helpers/ElementHelper';
import { waitForUrlContainsValue } from '../helpers/UrlHelper';
import * as fs from 'fs';
import * as path from 'path';

describe('Forecast validation', function () {
    let driver: WebDriver;

    before(async () => {
        driver = await new Builder().forBrowser('chrome').build();
    });

    after(async () => {
        await driver.quit();
    });

    afterEach(async function () {
        if (this.currentTest?.state === 'failed') {
            const image = await driver.takeScreenshot();
            const filename = this.currentTest.title.replace(/\s+/g, '_') + '.png';
            const filepath = path.resolve(__dirname, '../reports/screenshots', filename);
            fs.mkdirSync(path.dirname(filepath), { recursive: true });
            fs.writeFileSync(filepath, image, 'base64');
            console.log(`📸 Screenshot saved: ${filepath}`);
        }
    });

    it('Validate forecast data at city', async () => {
        let softErrors: string[] = [];
        let searchLocation = 'Los Angeles, US';
        await driver.get('https://openweathermap.org/');
        const searchbox = await waitForVisible(driver, By.xpath("//input[@placeholder='Search city']"));
        searchbox.sendKeys(searchLocation);
        const searchButton = await waitForVisible(driver, By.xpath("//div[@class='search']//button[@type='submit']"));
        searchButton.click();
        const optionByValue = await waitForVisible(driver, By.xpath(`//ul[@class='search-dropdown-menu']/li[contains(string(),'${searchLocation}')]`));
        optionByValue.click();
        await waitForUrlContainsValue(driver, 'city');
        const currentTime =await getCurrentDateTimeByTimezone("America/Los_Angeles");
        console.log('US Pacific Time:', currentTime);
        const currentDate = await waitForVisible(driver, By.xpath("//div[contains(@class,'current-container')]//span[contains(@class,'orange-text')]"));
        const currentDateOnUI = await currentDate.getText();
        console.log('Current Date on UI:', currentDateOnUI);
        const currentLocation = await waitForVisible(driver, By.xpath("//div[contains(@class,'current-container')]//h2"));
        const currentLocationOnUI = await currentLocation.getText();
        console.log('Current location on UI:', currentLocationOnUI);
        const currentTemp = await waitForVisible(driver, By.xpath("//div[contains(@class,'current-temp')]"));
        const currentTempOnUI = await currentTemp.getAttribute("innerText");
        console.log('Current temperature on UI:', currentTempOnUI);
        softErrors = await compareEqualStrings(softErrors, currentTime, currentDateOnUI, 'Current date/time does not match');
        softErrors = await compareEqualStrings(softErrors, searchLocation, currentLocationOnUI, 'Current location does not match');
        softErrors = await checkStringMatchRegex(softErrors, currentTempOnUI, /^\d+\s?°[CF]$/, 'Current temperature format is incorrect');
        await throwErrorIfHaveAnyError(softErrors);
    });
});