import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView,
} from 'react-native';
import { colors, spacing, radius } from '../constants/theme';

export default function ProfileScreen({ navigation }) {
  const menuItems = [
    { icon: '🕐', label: 'Laundry History', screen: null },
    { icon: '⚙️', label: 'Settings', screen: 'Settings' },
    { icon: '❓', label: 'Help Center', screen: null },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Avatar */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AH</Text>
          </View>
          <Text style={styles.name}>Alex Henderson</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>✓ Premium Member</Text>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>24</Text>
              <Text style={styles.statLabel}>Cycles This Month</Text>
            </View>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menuSection}>
          {menuItems.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={styles.menuItem}
              onPress={() => item.screen && navigation.navigate(item.screen)}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuChevron}>›</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={[styles.menuItem, styles.logoutItem]}>
            <Text style={styles.menuIcon}>🚪</Text>
            <Text style={[styles.menuLabel, styles.logoutText]}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.navIcon}>🫧</Text>
          <Text style={styles.navLabel}>Machines</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>Profile</Text>
        </TouchableOpacity>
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
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.onSurface },

  profileSection: { alignItems: 'center', paddingVertical: spacing.xl },
  avatar: {
    width: 80, height: 80, borderRadius: radius.full,
    backgroundColor: colors.secondaryContainer, justifyContent: 'center', alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarText: { fontSize: 28, fontWeight: '700', color: colors.secondary },
  name: { fontSize: 22, fontWeight: '800', color: colors.onSurface, marginBottom: 8 },
  badge: {
    backgroundColor: colors.surfaceContainerHigh, borderRadius: radius.full,
    paddingVertical: 4, paddingHorizontal: 12, marginBottom: spacing.lg,
  },
  badgeText: { fontSize: 12, color: colors.primary, fontWeight: '600' },
  statsRow: { flexDirection: 'row' },
  statItem: { alignItems: 'center' },
  statNum: { fontSize: 32, fontWeight: '800', color: colors.primary },
  statLabel: { fontSize: 12, color: colors.onSurfaceVariant },

  menuSection: { paddingHorizontal: spacing.lg, paddingBottom: 100 },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.sm,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  logoutItem: { marginTop: spacing.md },
  menuIcon: { fontSize: 20, marginRight: 12 },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.onSurface },
  menuChevron: { fontSize: 18, color: colors.outlineVariant },
  logoutText: { color: colors.error },

  bottomNav: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', backgroundColor: colors.surfaceContainerLowest,
    borderTopWidth: 1, borderTopColor: colors.surfaceContainerHigh,
    paddingBottom: 20, paddingTop: 12,
  },
  navItem: { flex: 1, alignItems: 'center', gap: 4 },
  navIcon: { fontSize: 22 },
  navLabel: { fontSize: 11, color: colors.onSurfaceVariant },
  navLabelActive: { color: colors.primary, fontWeight: '600' },
});
