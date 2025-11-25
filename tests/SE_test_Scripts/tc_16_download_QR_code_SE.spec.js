import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProvisionsPage } from '../../pages/ProvisionsPage';
import qrCodeData from '../../test-data/QA/ProvisionData.json';

test('TC_Download QR Code for Provision', async ({ page }) => {
  const login = new LoginPage(page);
  const provisions = new ProvisionsPage(page);

  // 1. Login handled by your existing login flow

  // 2. Go to Provisions and select the asset based on JSON data
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);
  await provisions.navigateToProvisions();
  await provisions.selectProvisionByAssetId(qrCodeData.downloadQRCode.assetId);

  // 3. Open the QR Code tab (from JSON)
  await page.getByRole('tab', { name: qrCodeData.downloadQRCode.tabName }).click();

  // 4. Start QR Code download and verify message
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: qrCodeData.downloadQRCode.downloadButtonName }).click();
  const download = await downloadPromise;
  await expect(page.locator('#swal2-html-container')).toContainText(qrCodeData.downloadQRCode.successMessage);

  // 5. Click OK (from JSON)
  await page.getByRole('button', { name: qrCodeData.downloadQRCode.okButtonName }).click();

  // Optional: Print the downloaded filename
  console.log('Downloaded file:', await download.suggestedFilename());
});
