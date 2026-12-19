'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const PAGE_URL = 'https://the-internet.herokuapp.com/dynamic_controls';
const WAIT_TIMEOUT_MS = 12000;
const TEST_NAME = process.env.TEST_NAME || 'S. M Masum';

// Locators are scoped to each section because the page uses a message element
// inside each dynamic-controls example.
const CHECKBOX_LOCATOR = By.css('#checkbox-example input[type="checkbox"]');
const REMOVE_BUTTON_LOCATOR = By.css('#checkbox-example button');
const REMOVE_MESSAGE_LOCATOR = By.css('#checkbox-example #message');

const TEXT_INPUT_LOCATOR = By.css('#input-example input[type="text"]');
const ENABLE_BUTTON_LOCATOR = By.css('#input-example button');
const ENABLE_MESSAGE_LOCATOR = By.css('#input-example #message');

async function createChromeDriver() {
  const options = new chrome.Options();
  options.addArguments('--start-maximized');

  // Set HEADLESS=true to run without showing the Chrome window.
  if (process.env.HEADLESS === 'true') {
    options.addArguments('--headless=new');
    options.addArguments('--window-size=1440,1000');
  }

  // Selenium Manager resolves the matching ChromeDriver automatically.
  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();

  await driver.manage().setTimeouts({
    pageLoad: 30000,
    script: 10000
  });

  return driver;
}

async function waitForExactText(driver, locator, expectedText) {
  await driver.wait(
    async () => {
      const elements = await driver.findElements(locator);
      if (elements.length === 0) return false;
      return (await elements[0].getText()).trim() === expectedText;
    },
    WAIT_TIMEOUT_MS,
    `Timed out waiting for text: ${expectedText}`
  );
}

test('Test 1: Remove checkbox and verify the confirmation message', async () => {
  let driver;

  try {
    // A new WebDriver session and a fresh page are created for this test.
    driver = await createChromeDriver();
    await driver.get(PAGE_URL);

    const wait = driver.wait.bind(driver);
    const checkbox = await wait(
      until.elementLocated(CHECKBOX_LOCATOR),
      WAIT_TIMEOUT_MS,
      'Checkbox was not found on the fresh page'
    );
    assert.equal(await checkbox.isDisplayed(), true, 'Checkbox should initially be visible');

    const removeButton = await wait(
      until.elementLocated(REMOVE_BUTTON_LOCATOR),
      WAIT_TIMEOUT_MS,
      'Remove button was not found'
    );
    await wait(until.elementIsEnabled(removeButton), WAIT_TIMEOUT_MS);
    await removeButton.click();

    await waitForExactText(driver, REMOVE_MESSAGE_LOCATOR, "It's gone!");

    // Verify that the checkbox is removed from the DOM, not merely hidden.
    await wait(
      async () => (await driver.findElements(CHECKBOX_LOCATOR)).length === 0,
      WAIT_TIMEOUT_MS,
      'Checkbox is still present in the page'
    );

    const message = await driver.findElement(REMOVE_MESSAGE_LOCATOR);
    assert.equal((await message.getText()).trim(), "It's gone!");
    assert.equal((await driver.findElements(CHECKBOX_LOCATOR)).length, 0);
  } finally {
    if (driver) await driver.quit();
  }
});

test('Test 2: Enable text field, enter the name, and verify the message', async () => {
  let driver;

  try {
    // This test also opens its own new WebDriver session and fresh page.
    driver = await createChromeDriver();
    await driver.get(PAGE_URL);

    const wait = driver.wait.bind(driver);
    let textInput = await wait(
      until.elementLocated(TEXT_INPUT_LOCATOR),
      WAIT_TIMEOUT_MS,
      'Text field was not found on the fresh page'
    );

    assert.equal(await textInput.isEnabled(), false, 'Text field should initially be disabled');

    const enableButton = await wait(
      until.elementLocated(ENABLE_BUTTON_LOCATOR),
      WAIT_TIMEOUT_MS,
      'Enable button was not found'
    );
    await wait(until.elementIsEnabled(enableButton), WAIT_TIMEOUT_MS);
    await enableButton.click();

    // Wait for the field to become enabled before sending any keys.
    await wait(
      async () => {
        const inputs = await driver.findElements(TEXT_INPUT_LOCATOR);
        return inputs.length > 0 && (await inputs[0].isEnabled());
      },
      WAIT_TIMEOUT_MS,
      'Text field did not become enabled'
    );

    textInput = await driver.findElement(TEXT_INPUT_LOCATOR);
    await textInput.sendKeys(TEST_NAME);

    await wait(
      async () => {
        const inputs = await driver.findElements(TEXT_INPUT_LOCATOR);
        if (inputs.length === 0) return false;
        return (await inputs[0].getAttribute('value')) === TEST_NAME;
      },
      WAIT_TIMEOUT_MS,
      'The entered name was not found in the text field'
    );

    await waitForExactText(driver, ENABLE_MESSAGE_LOCATOR, "It's enabled!");

    const finalValue = await (await driver.findElement(TEXT_INPUT_LOCATOR)).getAttribute('value');
    const message = await driver.findElement(ENABLE_MESSAGE_LOCATOR);

    assert.equal(finalValue, TEST_NAME, 'Text field should contain the entered name');
    assert.equal((await message.getText()).trim(), "It's enabled!");
  } finally {
    if (driver) await driver.quit();
  }
});
