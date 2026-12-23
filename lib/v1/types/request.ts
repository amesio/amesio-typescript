/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type ClientV1AppsCancelAddedEvent } from './request/client-v1-apps-cancel-added-event.ts';
import { type ClientV1AppsUpdateAddedEvent } from './request/client-v1-apps-update-added-event.ts';
import { type ClientV1EventsCreateEvent } from './request/client-v1-events-create-event.ts';
import { type ClientV1EventsCreateEventInvite } from './request/client-v1-events-create-event-invite.ts';
import { type ClientV1FinanceReadInvoiceSummary } from './request/client-v1-finance-read-invoice-summary.ts';
import { type ClientV1FinanceReadInvoiceSummaries } from './request/client-v1-finance-read-invoice-summaries.ts';
import { type ClientV1FinanceReadWorkspacePayments } from './request/client-v1-finance-read-workspace-payments.ts';
import { type ClientV1StaffReadTimeOff } from './request/client-v1-staff-read-time-off.ts';
import { type ClientV1StaffRemoveTimeOff } from './request/client-v1-staff-remove-time-off.ts';
import { type ClientV1StaffUpsertTimeOff } from './request/client-v1-staff-upsert-time-off.ts';
import { type ClientV1UsersWhoami } from './request/client-v1-users-whoami.ts';
import { type ClientV1WebhooksCreateOne } from './request/client-v1-webhooks-create-one.ts';
import { type ClientV1WebhooksDeleteOne } from './request/client-v1-webhooks-delete-one.ts';
import { type ClientV1WebhooksReadOne } from './request/client-v1-webhooks-read-one.ts';
import { type ClientV1WebhooksReadDeliveries } from './request/client-v1-webhooks-read-deliveries.ts';
import { type ClientV1WebhooksReadMany } from './request/client-v1-webhooks-read-many.ts';
import { type ClientV1WebhooksReplayDelivery } from './request/client-v1-webhooks-replay-delivery.ts';
import { type ClientV1WebhooksRotateSecret } from './request/client-v1-webhooks-rotate-secret.ts';
import { type ClientV1WebhooksTestOne } from './request/client-v1-webhooks-test-one.ts';
import { type ClientV1WebhooksUpdateOne } from './request/client-v1-webhooks-update-one.ts';
import { type ClientV1WorkspacesApproveBooking } from './request/client-v1-workspaces-approve-booking.ts';
import { type ClientV1WorkspacesArchiveClient } from './request/client-v1-workspaces-archive-client.ts';
import { type ClientV1WorkspacesCancelBooking } from './request/client-v1-workspaces-cancel-booking.ts';
import { type ClientV1WorkspacesCheckInBooking } from './request/client-v1-workspaces-check-in-booking.ts';
import { type ClientV1WorkspacesCreateBooking } from './request/client-v1-workspaces-create-booking.ts';
import { type ClientV1WorkspacesCreateClient } from './request/client-v1-workspaces-create-client.ts';
import { type ClientV1WorkspacesReadOne } from './request/client-v1-workspaces-read-one.ts';
import { type ClientV1WorkspacesListServiceTypes } from './request/client-v1-workspaces-list-service-types.ts';
import { type ClientV1WorkspacesReadWorkspaceBookings } from './request/client-v1-workspaces-read-workspace-bookings.ts';
import { type ClientV1WorkspacesReadClientBookings } from './request/client-v1-workspaces-read-client-bookings.ts';
import { type ClientV1WorkspacesListClients } from './request/client-v1-workspaces-list-clients.ts';
import { type ClientV1WorkspacesListSlots } from './request/client-v1-workspaces-list-slots.ts';
import { type ClientV1WorkspacesReadWorkspaceStaff } from './request/client-v1-workspaces-read-workspace-staff.ts';
import { type ClientV1WorkspacesMarkNoShow } from './request/client-v1-workspaces-mark-no-show.ts';
import { type ClientV1WorkspacesReadBookingTimeline } from './request/client-v1-workspaces-read-booking-timeline.ts';
import { type ClientV1WorkspacesReadServiceType } from './request/client-v1-workspaces-read-service-type.ts';
import { type ClientV1WorkspacesReadWorkspaceBooking } from './request/client-v1-workspaces-read-workspace-booking.ts';
import { type ClientV1WorkspacesReadClient } from './request/client-v1-workspaces-read-client.ts';
import { type ClientV1WorkspacesRejectBooking } from './request/client-v1-workspaces-reject-booking.ts';
import { type ClientV1WorkspacesRescheduleBooking } from './request/client-v1-workspaces-reschedule-booking.ts';
import { type ClientV1WorkspacesUpdateClient } from './request/client-v1-workspaces-update-client.ts';
import { type ClientV1WorkspacesUpsertClient } from './request/client-v1-workspaces-upsert-client.ts';

/*
 * Module types
 */

/**
 * Union of all API request types supported by the SDK.
 */
export type Request =
  | ClientV1AppsCancelAddedEvent
  | ClientV1AppsUpdateAddedEvent
  | ClientV1EventsCreateEvent
  | ClientV1EventsCreateEventInvite
  | ClientV1FinanceReadInvoiceSummary
  | ClientV1FinanceReadInvoiceSummaries
  | ClientV1FinanceReadWorkspacePayments
  | ClientV1StaffReadTimeOff
  | ClientV1StaffRemoveTimeOff
  | ClientV1StaffUpsertTimeOff
  | ClientV1UsersWhoami
  | ClientV1WebhooksCreateOne
  | ClientV1WebhooksDeleteOne
  | ClientV1WebhooksReadOne
  | ClientV1WebhooksReadDeliveries
  | ClientV1WebhooksReadMany
  | ClientV1WebhooksReplayDelivery
  | ClientV1WebhooksRotateSecret
  | ClientV1WebhooksTestOne
  | ClientV1WebhooksUpdateOne
  | ClientV1WorkspacesApproveBooking
  | ClientV1WorkspacesArchiveClient
  | ClientV1WorkspacesCancelBooking
  | ClientV1WorkspacesCheckInBooking
  | ClientV1WorkspacesCreateBooking
  | ClientV1WorkspacesCreateClient
  | ClientV1WorkspacesReadOne
  | ClientV1WorkspacesListServiceTypes
  | ClientV1WorkspacesReadWorkspaceBookings
  | ClientV1WorkspacesReadClientBookings
  | ClientV1WorkspacesListClients
  | ClientV1WorkspacesListSlots
  | ClientV1WorkspacesReadWorkspaceStaff
  | ClientV1WorkspacesMarkNoShow
  | ClientV1WorkspacesReadBookingTimeline
  | ClientV1WorkspacesReadServiceType
  | ClientV1WorkspacesReadWorkspaceBooking
  | ClientV1WorkspacesReadClient
  | ClientV1WorkspacesRejectBooking
  | ClientV1WorkspacesRescheduleBooking
  | ClientV1WorkspacesUpdateClient
  | ClientV1WorkspacesUpsertClient
