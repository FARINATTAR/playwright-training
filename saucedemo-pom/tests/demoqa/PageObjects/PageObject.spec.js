import { BaseClass } from "../BaseLibrary/BaseClass.spec";

export class PageObject extends BaseClass {
    constructor(page, expect) {
        super(page, expect);

        // Home Page Cards
        this.elementsCard = this.page.locator("xpath=//h5[text()='Elements']");
        this.formsCard = this.page.locator("xpath=//h5[text()='Forms']");

        // Left Menu - Elements & Forms
        this.textBoxMenu = this.page.locator("xpath=//span[text()='Text Box']");
        this.checkBoxMenu = this.page.locator("xpath=//span[text()='Check Box']");
        this.radioButtonMenu = this.page.locator("xpath=//span[text()='Radio Button']");
        this.buttonsMenu = this.page.locator("xpath=//span[text()='Buttons']");
        this.practiceFormMenu = this.page.locator("xpath=//span[text()='Practice Form']");

        // Text Box Page
        this.fullNameInput = this.page.locator("xpath=//input[@id='userName']");
        this.emailInput = this.page.locator("xpath=//input[@id='userEmail']");
        this.currentAddressInput = this.page.locator("xpath=//textarea[@id='currentAddress']");
        this.permanentAddressInput = this.page.locator("xpath=//textarea[@id='permanentAddress']");
        this.submitButton = this.page.locator("xpath=//button[@id='submit']");
        this.outputBox = this.page.locator("xpath=//div[@id='output']");

        // Check Box Page
        this.homeCheckbox = this.page.getByRole("checkbox", { name: "Select Home" });
        this.checkBoxResult = this.page.locator("xpath=//div[@id='result']");

        // Radio Button Page
        this.yesRadioLabel = this.page.locator("xpath=//label[@for='yesRadio']");
        this.impressiveRadioLabel = this.page.locator("xpath=//label[@for='impressiveRadio']");
        this.radioSuccessText = this.page.locator("xpath=//span[@class='text-success']");

        // Buttons Page
        this.doubleClickButton = this.page.locator("xpath=//button[@id='doubleClickBtn']");
        this.rightClickButton = this.page.locator("xpath=//button[@id='rightClickBtn']");
        this.dynamicClickButton = this.page.locator("xpath=//button[text()='Click Me']");
        this.doubleClickMessage = this.page.locator("xpath=//p[@id='doubleClickMessage']");
        this.rightClickMessage = this.page.locator("xpath=//p[@id='rightClickMessage']");
        this.dynamicClickMessage = this.page.locator("xpath=//p[@id='dynamicClickMessage']");

        // Practice Form Page
        this.firstNameInput = this.page.locator("xpath=//input[@id='firstName']");
        this.lastNameInput = this.page.locator("xpath=//input[@id='lastName']");
        this.femaleGenderLabel = this.page.locator("xpath=//label[@for='gender-radio-2']");
        this.mobileNumberInput = this.page.locator("xpath=//input[@id='userNumber']");
        this.formModalTitle = this.page.locator("xpath=//div[@id='example-modal-sizes-title-lg']");
    }
}
