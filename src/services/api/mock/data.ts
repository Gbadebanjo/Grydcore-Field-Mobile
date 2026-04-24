import type { Ticket, Notification, User, AuthSession } from '@/types';

export const MOCK_USER: User = {
  id: 'usr_001',
  name: 'Marcus Adeyemi',
  email: 'marcus.adeyemi@gryd.com',
  phone: '+234 801 234 5678',
  avatarInitials: 'MA',
  role: 'Field Engineer',
  region: 'Lagos South',
  lastSync: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
};

export const MOCK_SESSION: AuthSession = {
  accessToken: 'mock_access_token_abc123',
  refreshToken: 'mock_refresh_token_xyz789',
  expiresAt: Date.now() + 24 * 60 * 60 * 1000,
  user: MOCK_USER,
};

const now = new Date();
const hoursFromNow = (h: number) => new Date(now.getTime() + h * 3600000).toISOString();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600000).toISOString();

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 'tkt_001',
    ticketNumber: 'GRY-4821',
    title: 'Generator failure — Site offline',
    description:
      'Diesel generator at BTS site went offline at 02:14. Remote monitoring shows zero output voltage. Site is running on battery backup with estimated 3h reserve remaining.',
    status: 'in_progress',
    priority: 'critical',
    site: {
      id: 'site_101',
      name: 'Lekki Phase 1 — BTS 12',
      address: '14 Admiralty Way, Lekki Phase 1, Lagos',
      lat: 6.4281,
      lng: 3.4219,
      contactName: 'Chidi Okonkwo',
      contactPhone: '+234 802 345 6789',
    },
    slaDeadline: hoursFromNow(1.5),
    assignedAt: hoursAgo(2),
    pendingSync: false,
    activity: [
      {
        id: 'act_001',
        type: 'arrival',
        content: 'Arrived on site. Security check completed.',
        createdAt: hoursAgo(0.5),
        author: 'Marcus Adeyemi',
      },
      {
        id: 'act_002',
        type: 'note',
        content: 'Generator AVR board appears burned. Requesting replacement part from depot.',
        createdAt: hoursAgo(0.25),
        author: 'Marcus Adeyemi',
      },
    ],
  },
  {
    id: 'tkt_002',
    ticketNumber: 'GRY-4798',
    title: 'AC unit fault — Equipment overheating',
    description:
      'Shelter AC unit showing error code E5 (compressor fault). Internal temperature rising above threshold. Risk of equipment damage if not resolved within SLA.',
    status: 'open',
    priority: 'high',
    site: {
      id: 'site_102',
      name: 'Victoria Island — BTS 07',
      address: '42 Adeola Odeku St, Victoria Island, Lagos',
      lat: 6.4281,
      lng: 3.4219,
      contactName: 'Funmi Adeyemi',
      contactPhone: '+234 803 456 7890',
    },
    slaDeadline: hoursFromNow(3),
    assignedAt: hoursAgo(1),
    pendingSync: false,
    activity: [],
  },
  {
    id: 'tkt_003',
    ticketNumber: 'GRY-4776',
    title: 'Fibre cut — Backhaul down',
    description:
      'Backhaul link down due to suspected fibre cut along Eti-Osa corridor. Coordinating with civil team for physical inspection.',
    status: 'pending_parts',
    priority: 'high',
    site: {
      id: 'site_103',
      name: 'Eti-Osa — BTS 03',
      address: 'Ozumba Mbadiwe Ave, Eti-Osa, Lagos',
      lat: 6.4541,
      lng: 3.4384,
      contactName: 'Emeka Nwosu',
      contactPhone: '+234 804 567 8901',
    },
    slaDeadline: hoursFromNow(5),
    assignedAt: hoursAgo(3),
    pendingSync: true,
    activity: [
      {
        id: 'act_003',
        type: 'note',
        content: 'Fibre break confirmed at 3.2km marker. Civil team ETA 2 hours.',
        createdAt: hoursAgo(1),
        author: 'Marcus Adeyemi',
      },
    ],
  },
  {
    id: 'tkt_004',
    ticketNumber: 'GRY-4755',
    title: 'Power meter replacement',
    description: 'Faulty power meter causing incorrect billing readings. Scheduled replacement during low-traffic window.',
    status: 'open',
    priority: 'medium',
    site: {
      id: 'site_104',
      name: 'Surulere — BTS 21',
      address: '5 Adeniran Ogunsanya St, Surulere, Lagos',
      lat: 6.5046,
      lng: 3.3532,
      contactName: 'Tunde Salami',
      contactPhone: '+234 805 678 9012',
    },
    slaDeadline: hoursFromNow(24),
    assignedAt: hoursAgo(6),
    pendingSync: false,
    activity: [],
  },
  {
    id: 'tkt_005',
    ticketNumber: 'GRY-4741',
    title: 'Antenna alignment drift',
    description: 'KPI reports 18% drop in sector throughput. Remote scan indicates 4° azimuth drift on sector 2 antenna.',
    status: 'open',
    priority: 'medium',
    site: {
      id: 'site_105',
      name: 'Yaba — BTS 08',
      address: 'Herbert Macaulay Way, Yaba, Lagos',
      lat: 6.5108,
      lng: 3.3697,
      contactName: 'Bola Fashola',
      contactPhone: '+234 806 789 0123',
    },
    slaDeadline: hoursFromNow(48),
    assignedAt: hoursAgo(12),
    pendingSync: false,
    activity: [],
  },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif_001',
    title: 'Critical SLA Warning',
    body: 'GRY-4821 is due in 90 minutes. Generator still offline at Lekki BTS 12.',
    type: 'sla_warning',
    read: false,
    createdAt: hoursAgo(0.1),
    ticketId: 'tkt_001',
  },
  {
    id: 'notif_002',
    title: 'New ticket assigned',
    body: 'GRY-4798: AC unit fault at Victoria Island BTS 07. Priority: High.',
    type: 'assignment',
    read: false,
    createdAt: hoursAgo(1),
    ticketId: 'tkt_002',
  },
  {
    id: 'notif_003',
    title: 'Parts approved',
    body: 'Replacement AVR board for GRY-4821 approved and dispatched from Ikeja depot.',
    type: 'update',
    read: false,
    createdAt: hoursAgo(2),
    ticketId: 'tkt_001',
  },
  {
    id: 'notif_004',
    title: 'Sync complete',
    body: '3 pending actions synced successfully.',
    type: 'system',
    read: true,
    createdAt: hoursAgo(4),
  },
  {
    id: 'notif_005',
    title: 'New ticket assigned',
    body: 'GRY-4776: Fibre cut backhaul down at Eti-Osa BTS 03.',
    type: 'assignment',
    read: true,
    createdAt: hoursAgo(6),
    ticketId: 'tkt_003',
  },
];
