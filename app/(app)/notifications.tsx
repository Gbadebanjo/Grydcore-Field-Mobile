import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { useNotifications, useDismissNotification, useMarkRead } from '@/hooks/useNotifications';
import { Colors, Spacing, Radius, Typography } from '@/theme';
import { useColorScheme } from '@/hooks/useColorScheme';
import type { Notification, NotificationType } from '@/types';

const TYPE_ICONS: Record<NotificationType, string> = {
  assignment: '📋',
  sla_warning: '⚠️',
  update: '🔄',
  system: 'ℹ️',
};

function NotifItem({ notif }: { notif: Notification }) {
  const { theme } = useColorScheme();
  const dismiss = useDismissNotification();
  const markRead = useMarkRead();
  const accentColor = Colors.notification[notif.type];

  function handlePress() {
    markRead.mutate(notif.id);
    if (notif.ticketId) router.push(`/ticket/${notif.ticketId}`);
  }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      style={[
        styles.item,
        { backgroundColor: theme.surface, borderColor: theme.border },
        !notif.read && { borderLeftColor: accentColor, borderLeftWidth: 3 },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: `${accentColor}18` }]}>
        <Text style={styles.icon}>{TYPE_ICONS[notif.type]}</Text>
      </View>
      <View style={styles.itemContent}>
        <Text style={[styles.itemTitle, { color: theme.text }]} numberOfLines={1}>
          {notif.title}
        </Text>
        <Text style={[styles.itemBody, { color: theme.textSecondary }]} numberOfLines={2}>
          {notif.body}
        </Text>
        <Text style={[styles.itemTime, { color: theme.textMuted }]}>
          {relativeTime(notif.createdAt)}
        </Text>
      </View>
      <TouchableOpacity onPress={() => dismiss.mutate(notif.id)} style={styles.dismissBtn}>
        <Text style={[styles.dismissText, { color: theme.textMuted }]}>✕</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

export default function NotificationsScreen() {
  const { theme } = useColorScheme();
  const { data: notifs, isLoading } = useNotifications();
  const unread = notifs?.filter((n) => !n.read).length ?? 0;

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg }]}>
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Alerts</Text>
        {unread > 0 && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadText}>{unread} unread</Text>
          </View>
        )}
      </View>

      <FlatList
        data={notifs}
        keyExtractor={(n) => n.id}
        renderItem={({ item }) => <NotifItem notif={item} />}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.sm }} />}
        ListEmptyComponent={
          isLoading ? null : (
            <View style={styles.empty}>
              <Text style={[styles.emptyText, { color: theme.textSecondary }]}>No alerts.</Text>
            </View>
          )
        }
      />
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
  return `${Math.floor(hours / 24)}d ago`;
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
  },
  unreadBadge: {
    backgroundColor: Colors.amberMuted,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: 99,
  },
  unreadText: {
    color: Colors.amber,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
  },
  list: { padding: Spacing.md, paddingBottom: Spacing.xxl },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 18 },
  itemContent: { flex: 1, gap: 3 },
  itemTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
  },
  itemBody: { fontSize: Typography.sizes.sm, lineHeight: 18 },
  itemTime: { fontSize: Typography.sizes.xs },
  dismissBtn: { padding: 4 },
  dismissText: { fontSize: 14 },
  empty: { alignItems: 'center', paddingTop: Spacing.xxl },
  emptyText: { fontSize: Typography.sizes.base },
});
