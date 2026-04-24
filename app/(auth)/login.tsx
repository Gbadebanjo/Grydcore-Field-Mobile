import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Colors, Spacing, Radius, Typography } from '@/theme';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totp, setTotp] = useState('');
  const [showTotp, setShowTotp] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setError('');
    setLoading(true);
    try {
      await login({ email, password, totp: showTotp ? totp : undefined });
    } catch (err: any) {
      if (err.name === 'TOTP_REQUIRED') {
        setShowTotp(true);
        setError('Enter your 2FA code to continue.');
      } else {
        setError(err.message ?? 'Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo */}
          <View style={styles.logoContainer}>
            <HexLogo />
            <Text style={styles.appName}>GRYDCORE Field</Text>
            <Text style={styles.tagline}>Sign in to your account</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Email</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="you@gryd.com"
                placeholderTextColor={Colors.light.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                returnKeyType="next"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Password</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor={Colors.light.textMuted}
                secureTextEntry
                autoComplete="password"
                returnKeyType={showTotp ? 'next' : 'done'}
                onSubmitEditing={!showTotp ? handleLogin : undefined}
              />
            </View>

            {showTotp && (
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>Authenticator Code</Text>
                <TextInput
                  style={styles.input}
                  value={totp}
                  onChangeText={setTotp}
                  placeholder="000000"
                  placeholderTextColor={Colors.light.textMuted}
                  keyboardType="number-pad"
                  maxLength={6}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                  autoFocus
                />
              </View>
            )}

            {!!error && (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            <Button
              label={showTotp ? 'Verify & Sign in' : 'Sign in'}
              onPress={handleLogin}
              loading={loading}
              style={styles.submitBtn}
            />

            <TouchableOpacity style={styles.forgot}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footer}>GRYDCORE Field v1.0 · For authorized personnel only</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function HexLogo() {
  return (
    <View style={styles.hexWrap}>
      <Text style={styles.hexText}>⬡</Text>
      <Text style={styles.hexInner}>G</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.light.bg },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    padding: Spacing.lg,
    justifyContent: 'center',
    gap: Spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    gap: Spacing.sm,
    paddingTop: Spacing.xl,
  },
  hexWrap: { position: 'relative', width: 72, height: 72, alignItems: 'center', justifyContent: 'center' },
  hexText: { fontSize: 72, color: Colors.amber, position: 'absolute' },
  hexInner: { fontSize: 28, fontWeight: Typography.weights.bold, color: Colors.dark.bg },
  appName: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.light.text,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: Typography.sizes.base,
    color: Colors.light.textSecondary,
  },
  form: { gap: Spacing.md },
  field: { gap: Spacing.xs },
  fieldLabel: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.light.textSecondary,
  },
  input: {
    height: 50,
    borderWidth: 1.5,
    borderColor: Colors.light.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    fontSize: Typography.sizes.base,
    color: Colors.light.text,
    backgroundColor: Colors.light.surface,
  },
  errorBox: {
    backgroundColor: Colors.priority.criticalBg,
    borderRadius: Radius.sm,
    padding: Spacing.md,
  },
  errorText: {
    color: Colors.priority.critical,
    fontSize: Typography.sizes.sm,
  },
  submitBtn: { marginTop: Spacing.xs },
  forgot: { alignItems: 'center', paddingVertical: Spacing.sm },
  forgotText: {
    color: Colors.amber,
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
  },
  footer: {
    textAlign: 'center',
    fontSize: Typography.sizes.xs,
    color: Colors.light.textMuted,
    paddingBottom: Spacing.lg,
  },
});
