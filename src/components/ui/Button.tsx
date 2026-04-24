import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  type ViewStyle,
} from 'react-native';
import { Colors, Typography, Spacing, Radius } from '@/theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface Props {
  label: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export function Button({ label, onPress, variant = 'primary', loading, disabled, style }: Props) {
  const isDisabled = disabled || loading;
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
      style={[styles.base, styles[variant], isDisabled && styles.disabled, style]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#000' : Colors.amber} size="small" />
      ) : (
        <Text style={[styles.label, styles[`${variant}Label` as keyof typeof styles]]}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  primary: {
    backgroundColor: Colors.amber,
  },
  primaryLabel: {
    color: '#000',
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.bold,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.amber,
  },
  secondaryLabel: {
    color: Colors.amber,
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  ghostLabel: {
    color: Colors.amber,
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.medium,
  },
  danger: {
    backgroundColor: Colors.priority.criticalBg,
    borderWidth: 1,
    borderColor: Colors.priority.critical,
  },
  dangerLabel: {
    color: Colors.priority.critical,
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.semibold,
  },
  disabled: {
    opacity: 0.4,
  },
  label: {},
});
