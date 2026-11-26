const { test, expect } = require("@playwright/test");
const { PageAction } = require("../PageActions/PageAction.spec.js");

test.describe("demoqa", () => {

    test("TC01 - Text Box test", async ({ page }) => {
        const pageActionRef = new PageAction(page, expect);

        await pageActionRef.launchbrowserandgotourl("https://demoqa.com/");
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickElementsCard();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickTextBoxMenu();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.enterFullName("Farin Attar");
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.enterEmail("farin@example.com");
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.enterCurrentAddress("Pune, Maharashtra");
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.enterPermanentAddress("Latur, Maharashtra");
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickSubmitButton();
        await pageActionRef.waitforsometime(1500);
        await pageActionRef.verifyOutputVisible();
    });

    test("TC02 - Check Box test", async ({ page }) => {
        const pageActionRef = new PageAction(page, expect);

        await pageActionRef.launchbrowserandgotourl("https://demoqa.com/");
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickElementsCard();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickCheckBoxMenu();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.selectHomeCheckbox();
        await pageActionRef.waitforsometime(1500);
        await pageActionRef.verifyCheckBoxResultVisible();
    });

    test("TC03 - Radio Button test", async ({ page }) => {
        const pageActionRef = new PageAction(page, expect);

        await pageActionRef.launchbrowserandgotourl("https://demoqa.com/");
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickElementsCard();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickRadioButtonMenu();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.selectYesRadio();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.verifyRadioSelection("Yes");
        await pageActionRef.selectImpressiveRadio();
        await pageActionRef.waitforsometime(1500);
        await pageActionRef.verifyRadioSelection("Impressive");
    });

    test("TC04 - Buttons test", async ({ page }) => {
        const pageActionRef = new PageAction(page, expect);

        await pageActionRef.launchbrowserandgotourl("https://demoqa.com/");
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickElementsCard();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickButtonsMenu();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.performDoubleClick();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.performRightClick();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.performDynamicClick();
        await pageActionRef.waitforsometime(1500);
        await pageActionRef.verifyButtonMessages();
    });

    test("TC05 - Practice Form test", async ({ page }) => {
        const pageActionRef = new PageAction(page, expect);

        await pageActionRef.launchbrowserandgotourl("https://demoqa.com/");
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickFormsCard();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickPracticeFormMenu();
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.fillPracticeForm("Farin", "Attar", "farin@example.com", "9876543210");
        await pageActionRef.waitforsometime(1000);
        await pageActionRef.clickSubmitButton();
        await pageActionRef.waitforsometime(1500);
        await pageActionRef.verifyFormSubmitted();
    });

});
