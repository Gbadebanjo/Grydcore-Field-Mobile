import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTicket } from '@/hooks/useTickets';
import { PriorityBadge } from '@/components/ui/PriorityBadge';
import { StatusChip } from '@/components/ui/StatusChip';
import { SlaCountdown } from '@/components/tickets/SlaCountdown';
import { Colors, Spacing, Radius, Typography } from '@/theme';
import { useColorScheme } from '@/hooks/useColorScheme';
import type { ActivityEntry, ActivityType } from '@/types';

const ACTIVITY_ICONS: Record<ActivityType, string> = {
  note: '📝',
  status_change: '🔄',
  photo: '📷',
  arrival: '📍',
  completion: '✅',
};

export default function TicketDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: ticket, isLoading } = useTicket(id);
  const { theme, isDark } = useColorScheme();

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.bg }]}>
        <ActivityIndicator color={Colors.amber} />
      </View>
    );
  }

  if (!ticket) {
    return (
      <View style={[styles.center, { backgroundColor: theme.bg }]}>
        <Text style={{ color: theme.textSecondary }}>Ticket not found.</Text>
      </View>
    );
  }

  const canAct = ticket.status !== 'resolved' && ticket.status !== 'closed';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]} edges={['top']}>
      {/* Nav */}
      <View style={[styles.nav, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backIcon, { color: Colors.amber }]}>‹</Text>
        </TouchableOpacity>
        <Text style={[styles.navTitle, { color: theme.text }]}>{ticket.ticketNumber}</Text>
        {ticket.pendingSync && (
          <View style={styles.pendingPill}>
            <Text style={styles.pendingText}>Pending sync</Text>
          </View>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title & badges */}
        <View style={styles.titleSection}>
          <Text style={[styles.title, { color: theme.text }]}>{ticket.title}</Text>
          <View style={styles.badgeRow}>
            <StatusChip status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </View>
        </View>

        {/* SLA */}
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.cardLabel, { color: theme.textSecondary }]}>SLA Deadline</Text>
          <SlaCountdown deadline={ticket.slaDeadline} />
          <Text style={[styles.deadlineDate, { color: theme.textMuted }]}>
            {new Date(ticket.slaDeadline).toLocaleString()}
          </Text>
        </View>

        {/* Site */}
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.cardLabel, { color: theme.textSecondary }]}>Site</Text>
          <Text style={[styles.siteName, { color: theme.text }]}>{ticket.site.name}</Text>
          <Text style={[styles.siteAddress, { color: theme.textSecondary }]}>
            {ticket.site.address}
          </Text>
          <View style={styles.contactRow}>
            <Text style={[styles.contactLabel, { color: theme.textMuted }]}>Contact: </Text>
            <Text style={[styles.contactValue, { color: theme.textSecondary }]}>
              {ticket.site.contactName} · {ticket.site.contactPhone}
            </Text>
          </View>
        </View>

        {/* Description */}
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.cardLabel, { color: theme.textSecondary }]}>Description</Text>
          <Text style={[styles.description, { color: theme.text }]}>{ticket.description}</Text>
        </View>

        {/* Activity */}
        <View style={styles.activitySection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Activity ({ticket.activity.length})
          </Text>
          {ticket.activity.length === 0 ? (
            <Text style={[styles.noActivity, { color: theme.textMuted }]}>
              No activity yet.
            </Text>
          ) : (
            ticket.activity.map((entry, i) => (
              <ActivityItem
                key={entry.id}
                entry={entry}
                isLast={i === ticket.activity.length - 1}
                theme={theme}
              />
            ))
          )}
        </View>

        {/* Actions */}
        {canAct && (
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
              onPress={() => router.push(`/ticket/log-work?id=${ticket.id}`)}
            >
              <Text style={styles.actionIcon}>📝</Text>
              <Text style={[styles.actionLabel, { color: theme.text }]}>Log Work</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.completeBtn]}
              onPress={() => router.push(`/ticket/complete?id=${ticket.id}`)}
            >
              <Text style={styles.actionIcon}>✅</Text>
              <Text style={styles.completeBtnLabel}>Mark Complete</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function ActivityItem({
  entry,
  isLast,
  theme,
}: {
  entry: ActivityEntry;
  isLast: boolean;
  theme: any;
}) {
  return (
    <View style={styles.activityItem}>
      <View style={styles.timelineCol}>
        <View style={[styles.timelineDot, { backgroundColor: Colors.amber }]} />
        {!isLast && <View style={[styles.timelineLine, { backgroundColor: theme.border }]} />}
      </View>
      <View style={styles.activityBody}>
        <View style={styles.activityHeader}>
          <Text style={styles.activityIcon}>{ACTIVITY_ICONS[entry.type]}</Text>
          <Text style={[styles.activityAuthor, { color: theme.textSecondary }]}>
            {entry.author}
          </Text>
          <Text style={[styles.activityTime, { color: theme.textMuted }]}>
            {relativeTime(entry.createdAt)}
          </Text>
        </View>
        <Text style={[styles.activityContent, { color: theme.text }]}>{entry.content}</Text>
      </View>
    </View>
  );
}

function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return new Date(iso).toLocaleDateString();
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: Spacing.sm,
  },
  backBtn: { padding: 4 },
  backIcon: { fontSize: 28, lineHeight: 30 },
  navTitle: { fontSize: Typography.sizes.base, fontWeight: Typography.weights.semibold, flex: 1 },
  pendingPill: {
    backgroundColor: Colors.amberMuted,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: 99,
  },
  pendingText: { color: Colors.amber, fontSize: Typography.sizes.xs, fontWeight: Typography.weights.medium },
  content: { padding: Spacing.md, gap: Spacing.md, paddingBottom: Spacing.xxl },
  titleSection: { gap: Spacing.sm },
  title: { fontSize: Typography.sizes.lg, fontWeight: Typography.weights.bold, lineHeight: 26 },
  badgeRow: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'center' },
  card: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  cardLabel: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  deadlineDate: { fontSize: Typography.sizes.xs },
  siteName: { fontSize: Typography.sizes.base, fontWeight: Typography.weights.semibold },
  siteAddress: { fontSize: Typography.sizes.sm },
  contactRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 },
  contactLabel: { fontSize: Typography.sizes.xs },
  contactValue: { fontSize: Typography.sizes.xs },
  description: { fontSize: Typography.sizes.sm, lineHeight: 20 },
  activitySection: { gap: Spacing.sm },
  sectionTitle: { fontSize: Typography.sizes.base, fontWeight: Typography.weights.semibold },
  noActivity: { fontSize: Typography.sizes.sm },
  activityItem: { flexDirection: 'row', gap: Spacing.sm },
  timelineCol: { alignItems: 'center', width: 16 },
  timelineDot: { width: 10, height: 10, borderRadius: 5, marginTop: 4 },
  timelineLine: { width: 1.5, flex: 1, marginTop: 4 },
  activityBody: { flex: 1, paddingBottom: Spacing.md },
  activityHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, marginBottom: 4 },
  activityIcon: { fontSize: 14 },
  activityAuthor: { fontSize: Typography.sizes.xs, fontWeight: Typography.weights.medium, flex: 1 },
  activityTime: { fontSize: Typography.sizes.xs },
  activityContent: { fontSize: Typography.sizes.sm, lineHeight: 20 },
  actions: { flexDirection: 'row', gap: Spacing.sm },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    height: 52,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  actionIcon: { fontSize: 16 },
  actionLabel: { fontSize: Typography.sizes.sm, fontWeight: Typography.weights.semibold },
  completeBtn: { backgroundColor: Colors.amber, borderColor: Colors.amber },
  completeBtnLabel: { color: '#000', fontSize: Typography.sizes.sm, fontWeight: Typography.weights.bold },
});
