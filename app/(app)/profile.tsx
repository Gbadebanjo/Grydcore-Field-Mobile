import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useAuth } from '@/hooks/useAuth';
import { useAppStore } from '@/store/app';
import { Colors, Spacing, Radius, Typography } from '@/theme';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { syncStatus, isOffline, pendingActions } = useAppStore();
  const { theme } = useColorScheme();

  function confirmLogout() {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: logout },
    ]);
  }

  const syncColor = Colors.sync[syncStatus];

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
    >
      {/* Avatar */}
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.avatarInitials ?? 'ME'}</Text>
        </View>
        <Text style={[styles.name, { color: theme.text }]}>{user?.name}</Text>
        <Text style={[styles.role, { color: theme.textSecondary }]}>
          {user?.role} · {user?.region}
        </Text>
      </View>

      {/* Sync status card */}
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.textSecondary }]}>Sync Status</Text>
        <View style={styles.syncRow}>
          <View style={[styles.syncDot, { backgroundColor: syncColor }]} />
          <Text style={[styles.syncLabel, { color: syncColor }]}>
            {isOffline ? 'Offline' : syncStatus === 'synced' ? 'Synced' : syncStatus === 'pending' ? 'Syncing…' : 'Error'}
          </Text>
        </View>
        {pendingActions.length > 0 && (
          <Text style={[styles.syncMeta, { color: theme.textSecondary }]}>
            {pendingActions.length} action{pendingActions.length !== 1 ? 's' : ''} queued to sync
          </Text>
        )}
        {user?.lastSync && (
          <Text style={[styles.syncMeta, { color: theme.textMuted }]}>
            Last sync: {relativeTime(user.lastSync)}
          </Text>
        )}
      </View>

      {/* Account info */}
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.textSecondary }]}>Account</Text>
        <InfoRow label="Email" value={user?.email ?? ''} theme={theme} />
        <InfoRow label="Phone" value={user?.phone ?? ''} theme={theme} />
      </View>

      {/* Actions */}
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.textSecondary }]}>Settings</Text>
        <RowAction label="Change Password" onPress={() => {}} theme={theme} />
        <RowAction label="Notification Preferences" onPress={() => {}} theme={theme} />
        <RowAction label="About GRYDCORE Field" onPress={() => {}} theme={theme} />
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={confirmLogout} activeOpacity={0.8}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>

      <Text style={[styles.version, { color: theme.textMuted }]}>GRYDCORE Field v1.0</Text>
    </ScrollView>
  );
}

function InfoRow({ label, value, theme }: { label: string; value: string; theme: any }) {
  return (
    <View style={styles.infoRow}>
      <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

function RowAction({ label, onPress, theme }: { label: string; onPress: () => void; theme: any }) {
  return (
    <TouchableOpacity style={styles.rowAction} onPress={onPress} activeOpacity={0.7}>
      <Text style={[styles.rowActionLabel, { color: theme.text }]}>{label}</Text>
      <Text style={[styles.rowActionArrow, { color: theme.textMuted }]}>›</Text>
    </TouchableOpacity>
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
  screen: { flex: 1 },
  content: { padding: Spacing.md, gap: Spacing.md, paddingBottom: Spacing.xxl },
  avatarSection: { alignItems: 'center', paddingVertical: Spacing.lg, gap: Spacing.sm },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.amberMuted,
    borderWidth: 2,
    borderColor: Colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.amber,
  },
  name: { fontSize: Typography.sizes.lg, fontWeight: Typography.weights.bold },
  role: { fontSize: Typography.sizes.sm },
  card: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  cardTitle: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: Spacing.xs,
  },
  syncRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  syncDot: { width: 8, height: 8, borderRadius: 4 },
  syncLabel: { fontSize: Typography.sizes.base, fontWeight: Typography.weights.semibold },
  syncMeta: { fontSize: Typography.sizes.sm },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs,
  },
  infoLabel: { fontSize: Typography.sizes.sm },
  infoValue: { fontSize: Typography.sizes.sm, fontWeight: Typography.weights.medium },
  rowAction: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  rowActionLabel: { fontSize: Typography.sizes.base },
  rowActionArrow: { fontSize: 20 },
  logoutBtn: {
    backgroundColor: Colors.priority.criticalBg,
    borderRadius: Radius.md,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.priority.critical,
  },
  logoutText: {
    color: Colors.priority.critical,
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
  },
  version: { textAlign: 'center', fontSize: Typography.sizes.xs },
});
