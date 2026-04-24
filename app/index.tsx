import { useEffect } from 'react';
import { router } from 'expo-router';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuthStore } from '@/store/auth';
import { Colors } from '@/theme';

// Entry redirect — waits for session restore then routes accordingly.
export default function Index() {
  const { session, isLoading } = useAuthStore();

  useEffect(() => {
    if (isLoading) return;
    if (session) {
      router.replace('/(app)');
    } else {
      router.replace('/(auth)/login');
    }
  }, [isLoading, session]);

  return (
    <View style={styles.root}>
      <ActivityIndicator color={Colors.amber} size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.dark.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
