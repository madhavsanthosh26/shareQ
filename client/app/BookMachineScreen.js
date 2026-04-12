import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView,
} from 'react-native';
import { colors, spacing, radius } from '../constants/theme';

export default function BookMachineScreen({ navigation, route }) {
  const machine = route?.params?.machine || { id: 'W-02' };
  const [duration, setDuration] = useState(30);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Wash Time</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.eyebrow}>AVAILABLE NOW</Text>
        <Text style={styles.title}>Ready to wash</Text>
        <Text style={styles.machineId}>Machine {machine.id}</Text>

        {/* Duration Picker */}
        <View style={styles.durationCard}>
          <Text style={styles.durationLabel}>Set Duration</Text>
          <View style={styles.durationRow}>
            <TouchableOpacity
              style={styles.durationBtn}
              onPress={() => setDuration(Math.max(10, duration - 5))}
            >
              <Text style={styles.durationBtnText}>−</Text>
            </TouchableOpacity>
            <View style={styles.durationDisplay}>
              <Text style={styles.durationNum}>{duration}</Text>
              <Text style={styles.durationUnit}>min</Text>
            </View>
            <TouchableOpacity
              style={styles.durationBtn}
              onPress={() => setDuration(Math.min(90, duration + 5))}
            >
              <Text style={styles.durationBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Confirm Button */}
        <TouchableOpacity
          style={styles.confirmBtn}
          onPress={() => navigation.navigate('ActiveCycle', { machine, duration })}
        >
          <Text style={styles.confirmBtnText}>▶  Join Queue & Start</Text>
        </TouchableOpacity>

        <Text style={styles.disclaimer}>Press to confirm your spot in the laundry queue</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: colors.primary },
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.primary },

  content: { flex: 1, paddingHorizontal: spacing.lg, paddingTop: spacing.xxl },
  eyebrow: { fontSize: 10, fontWeight: '700', color: colors.secondary, letterSpacing: 2, marginBottom: 8 },
  title: { fontSize: 32, fontWeight: '800', color: colors.onSurface, marginBottom: 4 },
  machineId: { fontSize: 15, color: colors.onSurfaceVariant, marginBottom: spacing.xxl },

  durationCard: {
    backgroundColor: colors.surfaceContainerLowest, borderRadius: radius.xl,
    padding: spacing.xl, alignItems: 'center',
    shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 16, elevation: 4,
    marginBottom: spacing.xl,
  },
  durationLabel: { fontSize: 13, color: colors.onSurfaceVariant, marginBottom: spacing.lg, fontWeight: '600' },
  durationRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xl },
  durationBtn: {
    width: 48, height: 48, borderRadius: radius.full,
    backgroundColor: colors.surfaceContainerHigh, justifyContent: 'center', alignItems: 'center',
  },
  durationBtnText: { fontSize: 24, color: colors.primary, fontWeight: '300' },
  durationDisplay: { alignItems: 'center', minWidth: 80 },
  durationNum: { fontSize: 56, fontWeight: '800', color: colors.onSurface, lineHeight: 64 },
  durationUnit: { fontSize: 14, color: colors.onSurfaceVariant },

  confirmBtn: {
    backgroundColor: colors.primary, borderRadius: radius.full,
    padding: spacing.md + 4, alignItems: 'center', marginBottom: spacing.md,
  },
  confirmBtnText: { color: '#fff', fontWeight: '700', fontSize: 17 },
  disclaimer: { textAlign: 'center', fontSize: 12, color: colors.onSurfaceVariant },
});
