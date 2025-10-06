import wd from 'wd';

const driver = wd.promiseChainRemote('http://127.0.0.1:4723');

const caps = {
  'appium:platformName': 'Android',
  'appium:deviceName': 'Android Emulator',
  'appium:automationName': 'UiAutomator2',
  'appium:app': 'D:/xuan_project/Jitsu_test/app-staging-release.apk',  // Replace
  'appium:appWaitActivity': '*',
  'appium:noReset': true,
  'appium:fullReset': false,
};

const w3cCaps = {
  capabilities: {
    alwaysMatch: caps,
    firstMatch: [{}]
  }
};

async function main() {
  try {
    await driver.init(w3cCaps);
    const activity = await driver.getCurrentActivity();
    console.log('Current activity:', activity);
    await driver.quit();
  } catch (e) {
    console.error('Error:', e);
  }
}

main();