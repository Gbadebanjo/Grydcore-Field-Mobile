import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, Typography } from '@/theme';
import { useAppStore } from '@/store/app';

export function SyncBanner() {
  const { isOffline, pendingActions } = useAppStore();

  if (!isOffline && pendingActions.length === 0) return null;

  const bg = isOffline ? Colors.priority.criticalBg : Colors.priority.mediumBg;
  const color = isOffline ? Colors.priority.critical : Colors.amber;
  const message = isOffline
    ? `Offline — ${pendingActions.length} action${pendingActions.length !== 1 ? 's' : ''} queued`
    : `${pendingActions.length} action${pendingActions.length !== 1 ? 's' : ''} pending sync`;

  return (
    <View style={[styles.banner, { backgroundColor: bg }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.text, { color }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  text: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.medium,
  },
});
