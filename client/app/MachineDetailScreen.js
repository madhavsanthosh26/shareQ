import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, Switch,
} from 'react-native';
import { colors, spacing, radius } from '../constants/theme';

export default function MachineDetailScreen({ navigation, route }) {
  const machine = route?.params?.machine || { id: 'W-01', status: 'in_use', timeLeft: '12m' };
  const isAvailable = machine.status === 'available';
  const [notify, setNotify] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Machine {machine.id}</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Status Card */}
        <View style={styles.statusCard}>
          <Text style={styles.statusLabel}>CURRENT STATUS</Text>
          {isAvailable ? (
            <Text style={styles.statusTitle}>Ready to Wash</Text>
          ) : (
            <>
              <Text style={styles.statusTitle}>{machine.timeLeft}</Text>
              <Text style={styles.statusSub}>Mins Left</Text>
            </>
          )}

          {!isAvailable && (
            <View style={styles.phaseRow}>
              <View style={styles.phaseItem}>
                <Text style={styles.phaseIcon}>💧</Text>
                <Text style={styles.phaseLabel}>Washing</Text>
              </View>
              <View style={styles.phaseItem}>
                <Text style={styles.phaseIcon}>🌊</Text>
                <Text style={styles.phaseLabel}>Rinsing</Text>
              </View>
              <View style={styles.phaseItem}>
                <Text style={styles.phaseIcon}>🌀</Text>
                <Text style={styles.phaseLabel}>Spinning</Text>
              </View>
            </View>
          )}
        </View>

        <View style={styles.content}>
          {/* Specs */}
          <View style={styles.specsCard}>
            <View style={styles.specRow}>
              <Text style={styles.specIcon}>🌡️</Text>
              <Text style={styles.specLabel}>Temperature</Text>
              <Text style={styles.specValue}>40°C</Text>
            </View>
            <View style={styles.specRow}>
              <Text style={styles.specIcon}>🌀</Text>
              <Text style={styles.specLabel}>Spin Speed</Text>
              <Text style={styles.specValue}>1200 RPM</Text>
            </View>
            <View style={styles.specRow}>
              <Text style={styles.specIcon}>💧</Text>
              <Text style={styles.specLabel}>Rinse Level</Text>
              <Text style={styles.specValue}>Extra High</Text>
            </View>
          </View>

          {/* Notify Toggle */}
          <View style={styles.notifyCard}>
            <View>
              <Text style={styles.notifyTitle}>Notify me when finished</Text>
              <Text style={styles.notifySub}>Get a push notification</Text>
            </View>
            <Switch
              value={notify}
              onValueChange={setNotify}
              trackColor={{ false: colors.surfaceContainerHigh, true: colors.primaryContainer }}
              thumbColor={notify ? colors.primary : '#fff'}
            />
          </View>

          {/* Action Button */}
          {isAvailable ? (
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => navigation.navigate('BookMachine', { machine })}
            >
              <Text style={styles.primaryBtnText}>Book This Machine</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.dangerBtn}>
              <Text style={styles.dangerBtnText}>Stop Cycle</Text>
            </TouchableOpacity>
          )}

          {/* View Map */}
          <TouchableOpacity style={styles.secondaryBtn}>
            <Text style={styles.secondaryBtnText}>📍  View Laundry Room Map</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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

  statusCard: {
    margin: spacing.lg, padding: spacing.xl, borderRadius: radius.xl,
    backgroundColor: colors.primary, alignItems: 'center',
  },
  statusLabel: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.6)', letterSpacing: 2, marginBottom: 8 },
  statusTitle: { fontSize: 56, fontWeight: '800', color: '#fff', lineHeight: 64 },
  statusSub: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: spacing.lg },
  phaseRow: { flexDirection: 'row', gap: spacing.xl, marginTop: spacing.md },
  phaseItem: { alignItems: 'center', gap: 4 },
  phaseIcon: { fontSize: 24 },
  phaseLabel: { fontSize: 11, color: 'rgba(255,255,255,0.8)', fontWeight: '600' },

  content: { paddingHorizontal: spacing.lg, paddingBottom: 40 },

  specsCard: {
    backgroundColor: colors.surfaceContainerLowest, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.md,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
  },
  specRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: colors.surfaceContainerHigh,
  },
  specIcon: { fontSize: 18, marginRight: 12 },
  specLabel: { flex: 1, fontSize: 14, color: colors.onSurfaceVariant },
  specValue: { fontSize: 14, fontWeight: '700', color: colors.onSurface },

  notifyCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.md,
  },
  notifyTitle: { fontSize: 14, fontWeight: '600', color: colors.onSurface },
  notifySub: { fontSize: 12, color: colors.onSurfaceVariant, marginTop: 2 },

  primaryBtn: {
    backgroundColor: colors.primary, borderRadius: radius.full,
    padding: spacing.md, alignItems: 'center', marginBottom: spacing.sm,
  },
  primaryBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  dangerBtn: {
    backgroundColor: '#fff3f3', borderRadius: radius.full,
    padding: spacing.md, alignItems: 'center', marginBottom: spacing.sm,
    borderWidth: 1, borderColor: '#ffcdd2',
  },
  dangerBtnText: { color: colors.error, fontWeight: '700', fontSize: 16 },
  secondaryBtn: {
    backgroundColor: colors.surfaceContainerHigh, borderRadius: radius.full,
    padding: spacing.md, alignItems: 'center',
  },
  secondaryBtnText: { color: colors.onSurfaceVariant, fontWeight: '600', fontSize: 14 },
});
