import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  Switch,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { useCompleteTicket } from '@/hooks/useTickets';
import { Button } from '@/components/ui/Button';
import { Colors, Spacing, Radius, Typography } from '@/theme';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function MarkCompleteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useColorScheme();
  const complete = useCompleteTicket();

  const [resolution, setResolution] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [requiresFollowUp, setRequiresFollowUp] = useState(false);

  async function pickPhoto() {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.85,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotos((prev) => [...prev, result.assets[0].uri]);
    }
  }

  async function handleSubmit() {
    if (!resolution.trim()) {
      Alert.alert('Resolution required', 'Please describe how the issue was resolved.');
      return;
    }

    Alert.alert(
      'Mark as Complete',
      requiresFollowUp
        ? 'This ticket will be resolved and flagged for follow-up.'
        : 'This will close the ticket. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: async () => {
            await complete.mutateAsync({
              ticketId: id,
              resolutionNote: resolution.trim(),
              photoUris: photos,
              requiresFollowUp,
            });
            router.replace('/(app)');
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]} edges={['top']}>
      <View style={[styles.nav, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backIcon, { color: Colors.amber }]}>‹</Text>
        </TouchableOpacity>
        <Text style={[styles.navTitle, { color: theme.text }]}>Mark Complete</Text>
      </View>

      {/* Warning banner */}
      <View style={styles.warningBanner}>
        <Text style={styles.warningIcon}>⚠️</Text>
        <Text style={styles.warningText}>
          Verify the fix before submitting. This action triggers SLA closure.
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.field}>
          <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
            Resolution Summary <Text style={{ color: Colors.priority.critical }}>*</Text>
          </Text>
          <TextInput
            style={[styles.textArea, { backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }]}
            value={resolution}
            onChangeText={setResolution}
            placeholder="Describe how the issue was resolved, parts replaced, tests performed…"
            placeholderTextColor={theme.textMuted}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
            Proof Photos ({photos.length})
          </Text>
          <View style={styles.photoGrid}>
            {photos.map((uri, i) => (
              <View key={i} style={styles.photoThumb}>
                <Image source={{ uri }} style={styles.thumbImage} />
                <TouchableOpacity
                  style={styles.removePhoto}
                  onPress={() => setPhotos((prev) => prev.filter((_, j) => j !== i))}
                >
                  <Text style={styles.removePhotoText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity
              style={[styles.addPhotoBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
              onPress={pickPhoto}
            >
              <Text style={[styles.addPhotoIcon, { color: Colors.amber }]}>📷</Text>
              <Text style={[styles.addPhotoLabel, { color: Colors.amber }]}>Add Photo</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.toggleRow, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.toggleInfo}>
            <Text style={[styles.toggleLabel, { color: theme.text }]}>Requires Follow-up</Text>
            <Text style={[styles.toggleDesc, { color: theme.textSecondary }]}>
              Flag this ticket for a secondary visit or inspection.
            </Text>
          </View>
          <Switch
            value={requiresFollowUp}
            onValueChange={setRequiresFollowUp}
            thumbColor={requiresFollowUp ? Colors.amber : theme.textMuted}
            trackColor={{ false: theme.border, true: Colors.amberMuted }}
          />
        </View>

        <Button
          label="Confirm Resolution"
          onPress={handleSubmit}
          loading={complete.isPending}
          style={styles.submitBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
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
  navTitle: { fontSize: Typography.sizes.base, fontWeight: Typography.weights.semibold },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.priority.highBg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  warningIcon: { fontSize: 16 },
  warningText: {
    flex: 1,
    color: Colors.priority.high,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.medium,
  },
  content: { padding: Spacing.md, gap: Spacing.lg, paddingBottom: Spacing.xxl },
  field: { gap: Spacing.xs },
  fieldLabel: { fontSize: Typography.sizes.sm, fontWeight: Typography.weights.medium },
  textArea: {
    borderWidth: 1.5,
    borderRadius: Radius.md,
    padding: Spacing.md,
    fontSize: Typography.sizes.base,
    minHeight: 140,
  },
  photoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  photoThumb: { width: 80, height: 80, borderRadius: Radius.sm, overflow: 'hidden' },
  thumbImage: { width: '100%', height: '100%' },
  removePhoto: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removePhotoText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  addPhotoBtn: {
    width: 80,
    height: 80,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  addPhotoIcon: { fontSize: 22 },
  addPhotoLabel: { fontSize: 10, fontWeight: Typography.weights.medium },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  toggleInfo: { flex: 1, gap: 3 },
  toggleLabel: { fontSize: Typography.sizes.base, fontWeight: Typography.weights.medium },
  toggleDesc: { fontSize: Typography.sizes.xs },
  submitBtn: {},
});
