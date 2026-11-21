const { AdminPageCheckBoxObject } = require('../PageObject/AdminPageCheckBoxObject.spec.js');

class AdminPageCheckBoxAction extends AdminPageCheckBoxObject {
  constructor(page, expect) {
    super(page, expect);
  }

  async clickOnAdmin() {
    await this.AdminTab.click();
  }

  async selectuserrole(role){
    await this.userRoleDropdown.click();
    await this.userRoleOption(role).click();

  }
  async enterusername(username) {
    await this.EnterUsername.fill(username);
  }

  async clickOnSearch() {
    await this.SearchButton.click();
  }

  async selectCheckbox() {
    await this.Checkbox.click();
  }

  async clickOnDelete() {
    await this.deleteButton.click();
  }

  async confirmDelete() {
    await this.NextDeleteButton.click();
  }

  async verifyDeleteSuccess() {
    await this.expect(this.deleteSuccessMessage).toBeVisible();
  }
}

module.exports = { AdminPageCheckBoxAction };