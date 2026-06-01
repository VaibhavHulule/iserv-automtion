import { test, expect } from '@playwright/test';
import { entity } from '../../utils/entity/entity.js';
import { resolveTestData } from '../../utils/entity/resolveTestData.js';
import { LoginPage } from '../../pages/LoginPage.js';
import { TicketPage } from '../../pages/TicketPage.js';
import ticketDataRaw from '../../test-data/QA/ticketData.json';
const ticketData = resolveTestData(ticketDataRaw);

test('TC_Post Internal Notes and Verify Notification', async ({ page }) => {
  const login = new LoginPage(page);
  const ticket = new TicketPage(page);

  // Login
  await login.gotoLoginPage();
  await login.loginSE(process.env.SERVICEENGINEERUSERNAME, process.env.PASSWORD);

  // Navigate to Tickets and open specific ticket
  await ticket.openTicketsMenu(entity('ticket'));
  await ticket.switchToTableView(ticketData.postInternalNotes.tableViewButton);
  await ticket.openTicketByNumber(ticketData.postInternalNotes.ticketNumber);

  // Go to Threads tab
  await ticket.goToThreadsTab(
    ticketData.postInternalNotes.threadsTabLabel,
    ticketData.postInternalNotes.threadsTabText
  );

  // Post first internal note
  await ticket.fillNoteEditor(
    ticketData.postInternalNotes.editorSelector,
    ticketData.postInternalNotes.firstNote
  );
  await ticket.postInternalNote(ticketData.postInternalNotes.postButton);

  // Post second internal note
  await ticket.fillNoteEditor(
    ticketData.postInternalNotes.editorSelector,
    ticketData.postInternalNotes.secondNote
  );
  await ticket.postInternalNote(ticketData.postInternalNotes.postButton);

});
