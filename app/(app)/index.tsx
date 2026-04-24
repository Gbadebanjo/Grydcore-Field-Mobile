import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useTickets } from '@/hooks/useTickets';
import { TicketCard } from '@/components/tickets/TicketCard';
import { Colors, Spacing, Typography } from '@/theme';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useAuthStore } from '@/store/auth';
import type { Priority, TicketStatus } from '@/types';

type FilterTab = 'all' | Priority;
const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'critical', label: 'Critical' },
  { key: 'high', label: 'High' },
  { key: 'medium', label: 'Medium' },
];

export default function HomeScreen() {
  const { theme, isDark } = useColorScheme();
  const { user } = useAuthStore();
  const { data: tickets, isLoading, refetch, isRefetching } = useTickets();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const filtered = tickets?.filter(
    (t) => activeFilter === 'all' || t.priority === activeFilter
  );

  const pendingCount = tickets?.filter((t) => t.pendingSync).length ?? 0;
  const criticalCount = tickets?.filter((t) => t.priority === 'critical').length ?? 0;

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <View>
          <Text style={[styles.greeting, { color: theme.textSecondary }]}>
            {getGreeting()}, {user?.name.split(' ')[0]}
          </Text>
          <Text style={[styles.headerTitle, { color: theme.text }]}>My Tickets</Text>
        </View>
        <View style={styles.headerMeta}>
          {criticalCount > 0 && (
            <View style={styles.criticalPill}>
              <Text style={styles.criticalPillText}>{criticalCount} critical</Text>
            </View>
          )}
          {pendingCount > 0 && (
            <View style={styles.pendingPill}>
              <Text style={styles.pendingPillText}>{pendingCount} pending</Text>
            </View>
          )}
        </View>
      </View>

      {/* Filter tabs */}
      <View style={[styles.filters, { borderBottomColor: theme.border }]}>
        {FILTER_TABS.map((tab) => {
          const active = activeFilter === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveFilter(tab.key)}
              style={[styles.filterTab, active && styles.filterTabActive]}
            >
              <Text
                style={[
                  styles.filterLabel,
                  { color: active ? Colors.amber : theme.textSecondary },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TicketCard ticket={item} />}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.sm }} />}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor={Colors.amber}
            colors={[Colors.amber]}
          />
        }
        ListEmptyComponent={
          isLoading ? null : (
            <View style={styles.empty}>
              <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                {activeFilter === 'all' ? 'No active tickets.' : `No ${activeFilter} tickets.`}
              </Text>
            </View>
          )
        }
      />
    </View>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  greeting: {
    fontSize: Typography.sizes.sm,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
  },
  headerMeta: { flexDirection: 'row', gap: Spacing.xs, alignItems: 'center' },
  criticalPill: {
    backgroundColor: Colors.priority.criticalBg,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: 99,
  },
  criticalPillText: {
    color: Colors.priority.critical,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
  },
  pendingPill: {
    backgroundColor: Colors.amberMuted,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: 99,
  },
  pendingPillText: {
    color: Colors.amber,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  filterTab: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    marginRight: Spacing.xs,
  },
  filterTabActive: {
    borderBottomColor: Colors.amber,
  },
  filterLabel: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
  },
  list: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  empty: {
    alignItems: 'center',
    paddingTop: Spacing.xxl,
  },
  emptyText: {
    fontSize: Typography.sizes.base,
  },
});
