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
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { useLogWork } from '@/hooks/useTickets';
import { Button } from '@/components/ui/Button';
import { Colors, Spacing, Radius, Typography } from '@/theme';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function LogWorkScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useColorScheme();
  const logWork = useLogWork();

  const [note, setNote] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);

  async function pickPhoto() {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotos((prev) => [...prev, result.assets[0].uri]);
    }
  }

  async function pickFromLibrary() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsMultipleSelection: true,
    });
    if (!result.canceled) {
      setPhotos((prev) => [...prev, ...result.assets.map((a) => a.uri)]);
    }
  }

  async function handleSubmit() {
    if (!note.trim()) {
      Alert.alert('Note required', 'Please describe the work performed.');
      return;
    }
    await logWork.mutateAsync({ ticketId: id, note: note.trim(), photoUris: photos });
    router.back();
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]} edges={['top']}>
      <View style={[styles.nav, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backIcon, { color: Colors.amber }]}>‹</Text>
        </TouchableOpacity>
        <Text style={[styles.navTitle, { color: theme.text }]}>Log Work</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.field}>
          <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
            Work Notes <Text style={{ color: Colors.priority.critical }}>*</Text>
          </Text>
          <TextInput
            style={[styles.textArea, { backgroundColor: theme.surface, borderColor: theme.border, color: theme.text }]}
            value={note}
            onChangeText={setNote}
            placeholder="Describe the work performed, findings, and any parts used…"
            placeholderTextColor={theme.textMuted}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
            Photos ({photos.length})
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
              <Text style={[styles.addPhotoLabel, { color: Colors.amber }]}>Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.addPhotoBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
              onPress={pickFromLibrary}
            >
              <Text style={[styles.addPhotoIcon, { color: Colors.amber }]}>🖼</Text>
              <Text style={[styles.addPhotoLabel, { color: Colors.amber }]}>Library</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Button
          label="Submit Work Log"
          onPress={handleSubmit}
          loading={logWork.isPending}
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
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  photoThumb: {
    width: 80,
    height: 80,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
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
  submitBtn: {},
});
