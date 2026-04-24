import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Colors, Spacing, Radius, Typography } from '@/theme';
import { PriorityBadge } from '@/components/ui/PriorityBadge';
import { StatusChip } from '@/components/ui/StatusChip';
import { SlaCountdown } from '@/components/tickets/SlaCountdown';
import { useColorScheme } from '@/hooks/useColorScheme';
import type { Ticket } from '@/types';

interface Props {
  ticket: Ticket;
}

export function TicketCard({ ticket }: Props) {
  const { theme } = useColorScheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => router.push(`/ticket/${ticket.id}`)}
      style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}
    >
      {ticket.pendingSync && (
        <View style={styles.pendingBar} />
      )}

      <View style={styles.header}>
        <Text style={[styles.ticketNumber, { color: theme.textSecondary }]}>
          {ticket.ticketNumber}
        </Text>
        <PriorityBadge priority={ticket.priority} />
      </View>

      <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>
        {ticket.title}
      </Text>

      <Text style={[styles.site, { color: theme.textSecondary }]} numberOfLines={1}>
        {ticket.site.name}
      </Text>

      <View style={styles.footer}>
        <StatusChip status={ticket.status} />
        <SlaCountdown deadline={ticket.slaDeadline} compact />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.xs + 2,
    overflow: 'hidden',
  },
  pendingBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: Colors.amber,
    borderTopLeftRadius: Radius.md,
    borderTopRightRadius: Radius.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ticketNumber: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.medium,
    letterSpacing: 0.4,
  },
  title: {
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
    lineHeight: 21,
  },
  site: {
    fontSize: Typography.sizes.sm,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
});
