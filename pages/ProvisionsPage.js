exports.ProvisionsPage = 
class ProvisionsPage {

    constructor(page) {
        this.page = page;

        // Locators (kept for future reference even if not used everywhere)
        this.provisionsLabel = "//label[normalize-space()='Provisions']";
        this.dataGrid = "[role='grid'], .data-grid, .provisions-grid";
        this.qrCodeTab = "//div[@role='tab']//span[normalize-space()='QR Code']";
        this.downloadQRButton = "//button[normalize-space()='Download QR Code']";
        this.successMessageContainer = "#swal2-html-container";
        this.okButton = "//button[normalize-space()='OK']";
        this.dialogBox = "//div[@role='dialog']";
    }

    // Navigate to the Provisions section/menu
    async navigateToProvisions() {
        await this.page.getByLabel('Provisions').click();
    }

    // Select a specific provision using the Asset ID from grid
    async selectProvisionByAssetId(assetId) {
        await this.page.getByRole('gridcell', { name: assetId }).click();
    }

    // Open the QR Code tab inside Provisions
    async openQRCodeTab() {
        await this.page.getByRole('tab', { name: 'QR Code' }).click();
    }

    // Click "Download QR Code" and return the download event
    async clickDownloadQRButton() {
        const downloadPromise = this.page.waitForEvent('download');
        await this.page.getByRole('button', { name: 'Download QR Code' }).click();
        return await downloadPromise;
    }

    // Click OK button on dialog popup
    async clickOKButton() {
        await this.page.getByRole('button', { name: 'OK' }).click();
    }
}
