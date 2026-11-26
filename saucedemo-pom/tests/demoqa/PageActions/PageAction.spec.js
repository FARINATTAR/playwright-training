import { PageObject } from "../PageObjects/PageObject.spec";

export class PageAction extends PageObject {
    constructor(page, expect) {
        super(page, expect);
    }

    // Navigation
    async clickElementsCard() {
        await this.elementsCard.scrollIntoViewIfNeeded();
        await this.elementsCard.click();
    }

    async clickFormsCard() {
        await this.formsCard.scrollIntoViewIfNeeded();
        await this.formsCard.click();
    }

    async clickTextBoxMenu() {
        await this.textBoxMenu.click();
    }

    async clickCheckBoxMenu() {
        await this.checkBoxMenu.click();
    }

    async clickRadioButtonMenu() {
        await this.radioButtonMenu.click();
    }

    async clickButtonsMenu() {
        await this.buttonsMenu.click();
    }

    async clickPracticeFormMenu() {
        await this.practiceFormMenu.click();
    }

    // Text Box Actions
    async enterFullName(fullName) {
        await this.fullNameInput.fill(fullName);
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async enterCurrentAddress(address) {
        await this.currentAddressInput.fill(address);
    }

    async enterPermanentAddress(address) {
        await this.permanentAddressInput.fill(address);
    }

    async clickSubmitButton() {
        await this.submitButton.scrollIntoViewIfNeeded();
        await this.submitButton.click();
    }

    async verifyOutputVisible() {
        await this.expect(this.outputBox).toBeVisible();
    }

    // Check Box Actions
    async selectHomeCheckbox() {
        await this.homeCheckbox.click();
    }

    async verifyCheckBoxResultVisible() {
        await this.expect(this.checkBoxResult).toBeVisible();
    }

    // Radio Button Actions
    async selectYesRadio() {
        await this.yesRadioLabel.click();
    }

    async selectImpressiveRadio() {
        await this.impressiveRadioLabel.click();
    }

    async verifyRadioSelection(expectedText) {
        await this.expect(this.radioSuccessText).toHaveText(expectedText);
    }

    // Buttons Actions
    async performDoubleClick() {
        await this.doubleClickButton.dblclick();
    }

    async performRightClick() {
        await this.rightClickButton.click({ button: "right" });
    }

    async performDynamicClick() {
        await this.dynamicClickButton.click();
    }

    async verifyButtonMessages() {
        await this.expect(this.doubleClickMessage).toHaveText("You have done a double click");
        await this.expect(this.rightClickMessage).toHaveText("You have done a right click");
        await this.expect(this.dynamicClickMessage).toHaveText("You have done a dynamic click");
    }

    // Practice Form Actions
    async fillPracticeForm(firstName, lastName, email, mobile) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.emailInput.fill(email);
        await this.femaleGenderLabel.click();
        await this.mobileNumberInput.fill(mobile);
    }

    async verifyFormSubmitted() {
        await this.expect(this.formModalTitle).toHaveText("Thanks for submitting the form");
    }
}
