import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketDataRaw from '../../test-data/QA/ticketData.json';
const ticketData = resolveTestData(ticketDataRaw);

test('TC_Upload Ticket Attachment', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  await ticket.openTicketsMenu(entity('ticket'));
  await ticket.switchToTableView(ticketData.uploadAttachment.tableViewButton);
  await ticket.openTicketByNumber(ticketData.uploadAttachment.ticketNumber);
  await ticket.goToAttachmentsTab(
    ticketData.uploadAttachment.attachmentsTabLabel,
    ticketData.uploadAttachment.attachmentsTabText
  );
  await ticket.clickAttachmentButton(ticketData.uploadAttachment.attachmentButton);
  await ticket.activateDropRegion(ticketData.uploadAttachment.dropText);

  await ticket.uploadAttachment(ticketData.uploadAttachment.filePath);
  await ticket.clickUpload(ticketData.uploadAttachment.uploadButton);

  await expect(page.getByText(ticketData.uploadAttachment.successMessage, { exact: true }))
    .toBeVisible({ timeout: 10000 });
});
