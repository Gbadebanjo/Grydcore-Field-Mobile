import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing } from '@/theme';

interface Props {
  deadline: string; // ISO date
  compact?: boolean;
}

function getTimeLeft(deadline: string) {
  const diff = new Date(deadline).getTime() - Date.now();
  if (diff <= 0) return { label: 'SLA BREACHED', color: Colors.priority.critical, urgent: true };
  const totalMins = Math.floor(diff / 60000);
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  const urgent = totalMins <= 60;
  const warning = totalMins <= 180;
  const color = urgent
    ? Colors.priority.critical
    : warning
    ? Colors.amber
    : Colors.priority.low;
  const label =
    hours > 0 ? `${hours}h ${mins}m remaining` : `${mins}m remaining`;
  return { label, color, urgent };
}

export function SlaCountdown({ deadline, compact }: Props) {
  const [state, setState] = useState(() => getTimeLeft(deadline));

  useEffect(() => {
    const id = setInterval(() => setState(getTimeLeft(deadline)), 30000);
    return () => clearInterval(id);
  }, [deadline]);

  if (compact) {
    return (
      <Text style={[styles.compact, { color: state.color }]}>{state.label}</Text>
    );
  }

  return (
    <View style={[styles.row, state.urgent && styles.urgentBg]}>
      <View style={[styles.indicator, { backgroundColor: state.color }]} />
      <Text style={[styles.label, { color: state.color }]}>{state.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 5,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  urgentBg: {
    backgroundColor: Colors.priority.criticalBg,
  },
  indicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
  },
  compact: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.medium,
  },
});
