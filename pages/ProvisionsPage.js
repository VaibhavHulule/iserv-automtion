exports.ProvisionsPage = 
class ProvisionsPage {

    constructor(page) {
        this.page = page;
        this.provisionsLabel = "//label[normalize-space()='Provisions']";
        this.dataGrid = "[role='grid'], .data-grid, .provisions-grid";
        this.qrCodeTab = "//div[@role='tab']//span[normalize-space()='QR Code']";
        this.downloadQRButton = "//button[normalize-space()='Download QR Code']";
        this.successMessageContainer = "#swal2-html-container";
        this.okButton = "//button[normalize-space()='OK']";
        this.dialogBox = "//div[@role='dialog']";
    }

    async navigateToProvisions() {
        await this.page.getByLabel('Provisions').click();
    }

    async selectProvisionByAssetId(assetId) {
        await this.page.getByRole('gridcell', { name: assetId }).click();
    }

    async openQRCodeTab() {
        await this.page.getByRole('tab', { name: 'QR Code' }).click();
    }

    async clickDownloadQRButton() {
        const downloadPromise = this.page.waitForEvent('download');
        await this.page.getByRole('button', { name: 'Download QR Code' }).click();
        return await downloadPromise;
    }

    async clickOKButton() {
        await this.page.getByRole('button', { name: 'OK' }).click();
    }
}
