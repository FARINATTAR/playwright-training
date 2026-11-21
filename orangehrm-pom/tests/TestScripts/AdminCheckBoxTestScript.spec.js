const { test, expect } = require('@playwright/test');
const { LoginAction } = require('../PageActions/LoginPageAction.spec.js');
const { AdminPageCheckBoxAction } = require('../PageActions/AdminPageCheckBoxAction.spec.js');

const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';


test('Delete the selected Admin user', async ({ page }) => {
  const login = new LoginAction(page, expect);
  const admin = new AdminPageCheckBoxAction(page, expect);

  await login.launchbrowserandgotourl(loginUrl);
  await login.enterusername('Admin');
  await login.enterpassword('admin123');
  await login.clickonloginbutton();
  await admin.clickOnAdmin();
  await admin.selectuserrole('ESS')
  await admin.enterusername('FarinAttar');
  await admin.clickOnSearch();
  await admin.selectCheckbox();
  await admin.clickOnDelete();
  await admin.confirmDelete();
  await admin.verifydeleteSuccess();
});