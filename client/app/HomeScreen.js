import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { colors, spacing, radius } from '../constants/theme';

const machines = [
  { id: 'W-01', status: 'in_use', timeLeft: '12m' },
  { id: 'W-02', status: 'available', timeLeft: null },
  { id: 'W-03', status: 'in_use', timeLeft: '34m' },
  { id: 'W-04', status: 'available', timeLeft: null },
  { id: 'W-05', status: 'available', timeLeft: null },
  { id: 'W-06', status: 'in_use', timeLeft: '42m' },
];

export default function HomeScreen({ navigation }) {
  const activeCycles = machines.filter(m => m.status === 'in_use').length;
  const availableUnits = machines.filter(m => m.status === 'available').length;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <View style={styles.logoIcon}>
              <Text style={styles.logoEmoji}>💧</Text>
            </View>
            <Text style={styles.logoText}>ShareQ</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>AH</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Status Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerLabel}>CURRENT STATUS</Text>
          <Text style={styles.bannerTitle}>Machines Flow</Text>
          <Text style={styles.bannerSub}>Check Active Washing Status</Text>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statNum}>{String(activeCycles).padStart(2, '0')}</Text>
              <Text style={styles.statLabel}>Active Cycles</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCard}>
              <Text style={[styles.statNum, { color: colors.primaryContainer }]}>{String(availableUnits).padStart(2, '0')}</Text>
              <Text style={styles.statLabel}>Available Units</Text>
            </View>
          </View>
        </View>

        {/* Machine List */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Main Floor</Text>
            <TouchableOpacity style={styles.filterBtn}>
              <Text style={styles.filterText}>Filter</Text>
            </TouchableOpacity>
          </View>

          {machines.map((machine) => (
            <TouchableOpacity
              key={machine.id}
              style={styles.machineCard}
              onPress={() => navigation.navigate('MachineDetail', { machine })}
            >
              <View style={styles.machineLeft}>
                <View style={[styles.machineIcon, machine.status === 'in_use' && styles.machineIconActive]}>
                  <Text style={styles.machineIconText}>🫧</Text>
                </View>
                <View>
                  <Text style={styles.machineId}>{machine.id}</Text>
                  <Text style={styles.machineStatus}>
                    {machine.status === 'in_use' ? 'In Use' : 'Available'}
                  </Text>
                </View>
              </View>
              <View style={styles.machineRight}>
                {machine.timeLeft ? (
                  <Text style={styles.machineTime}>{machine.timeLeft}</Text>
                ) : (
                  <View style={styles.availableBadge}>
                    <Text style={styles.availableBadgeText}>✓</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIconActive}>🫧</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>Machines</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Profile')}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  scroll: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoIcon: {
    width: 32, height: 32, borderRadius: radius.sm,
    backgroundColor: colors.primaryContainer, justifyContent: 'center', alignItems: 'center',
  },
  logoEmoji: { fontSize: 16 },
  logoText: { fontSize: 18, fontWeight: '700', color: colors.primary },
  avatarPlaceholder: {
    width: 36, height: 36, borderRadius: radius.full,
    backgroundColor: colors.secondaryContainer, justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { fontSize: 12, fontWeight: '700', color: colors.secondary },

  banner: {
    margin: spacing.lg, padding: spacing.lg, borderRadius: radius.xl,
    backgroundColor: colors.primary,
  },
  bannerLabel: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.6)', letterSpacing: 2, marginBottom: 4 },
  bannerTitle: { fontSize: 24, fontWeight: '800', color: '#fff', marginBottom: 2 },
  bannerSub: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: spacing.lg },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  statCard: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 36, fontWeight: '800', color: '#fff' },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  statDivider: { width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.3)' },

  section: { paddingHorizontal: spacing.lg, paddingBottom: 100 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.onSurface },
  filterBtn: { paddingVertical: 4, paddingHorizontal: 12, borderRadius: radius.full, backgroundColor: colors.surfaceContainerHigh },
  filterText: { fontSize: 12, color: colors.secondary, fontWeight: '600' },

  machineCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.sm,
    shadowColor: colors.primary, shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  machineLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  machineIcon: {
    width: 44, height: 44, borderRadius: radius.md,
    backgroundColor: colors.surfaceContainerHigh, justifyContent: 'center', alignItems: 'center',
  },
  machineIconActive: { backgroundColor: colors.secondaryContainer },
  machineIconText: { fontSize: 20 },
  machineId: { fontSize: 15, fontWeight: '700', color: colors.onSurface },
  machineStatus: { fontSize: 12, color: colors.onSurfaceVariant, marginTop: 2 },
  machineRight: { alignItems: 'flex-end' },
  machineTime: { fontSize: 14, fontWeight: '700', color: colors.primary },
  availableBadge: {
    width: 28, height: 28, borderRadius: radius.full,
    backgroundColor: '#e6f4ea', justifyContent: 'center', alignItems: 'center',
  },
  availableBadgeText: { fontSize: 14, color: '#2e7d32' },

  bottomNav: {
    flexDirection: 'row', backgroundColor: colors.surfaceContainerLowest,
    borderTopWidth: 1, borderTopColor: colors.surfaceContainerHigh,
    paddingBottom: 20, paddingTop: 12,
  },
  navItem: { flex: 1, alignItems: 'center', gap: 4 },
  navIcon: { fontSize: 22 },
  navIconActive: { fontSize: 22 },
  navLabel: { fontSize: 11, color: colors.onSurfaceVariant },
  navLabelActive: { color: colors.primary, fontWeight: '600' },
});
