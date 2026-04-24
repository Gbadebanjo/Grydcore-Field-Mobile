export type Priority = 'critical' | 'high' | 'medium' | 'low';
export type TicketStatus = 'open' | 'in_progress' | 'pending_parts' | 'resolved' | 'closed';
export type ActivityType = 'note' | 'status_change' | 'photo' | 'arrival' | 'completion';
export type NotificationType = 'assignment' | 'sla_warning' | 'update' | 'system';
export type SyncStatus = 'synced' | 'pending' | 'offline' | 'error';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarInitials: string;
  role: string;
  region: string;
  lastSync: string; // ISO date
}

export interface Site {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  contactName: string;
  contactPhone: string;
}

export interface ActivityEntry {
  id: string;
  type: ActivityType;
  content: string;
  createdAt: string; // ISO date
  author: string;
  photoUri?: string;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: Priority;
  site: Site;
  slaDeadline: string; // ISO date
  assignedAt: string; // ISO date
  activity: ActivityEntry[];
  pendingSync: boolean;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: NotificationType;
  read: boolean;
  createdAt: string; // ISO date
  ticketId?: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
  totp?: string;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: number; // unix ms
  user: User;
}

export interface LogWorkPayload {
  ticketId: string;
  note: string;
  photoUris: string[];
}

export interface CompleteTicketPayload {
  ticketId: string;
  resolutionNote: string;
  photoUris: string[];
  requiresFollowUp: boolean;
}
