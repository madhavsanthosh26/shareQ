import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Switch,
} from 'react-native';
import { colors, spacing, radius } from '../constants/theme';

export default function SettingsScreen({ navigation }) {
  const [pushNotifs, setPushNotifs] = useState(true);
  const [cycleAlerts, setCycleAlerts] = useState(true);
  const [queueReminders, setQueueReminders] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.card}>
            <View style={styles.toggleRow}>
              <Text style={styles.toggleIcon}>🔔</Text>
              <Text style={styles.toggleLabel}>Push Notifications</Text>
              <Switch value={pushNotifs} onValueChange={setPushNotifs}
                trackColor={{ false: colors.surfaceContainerHigh, true: colors.primaryContainer }}
                thumbColor={pushNotifs ? colors.primary : '#fff'} />
            </View>
            <View style={styles.divider} />
            <View style={styles.toggleRow}>
              <Text style={styles.toggleIcon}>⏱️</Text>
              <Text style={styles.toggleLabel}>Cycle Completion Alerts</Text>
              <Switch value={cycleAlerts} onValueChange={setCycleAlerts}
                trackColor={{ false: colors.surfaceContainerHigh, true: colors.primaryContainer }}
                thumbColor={cycleAlerts ? colors.primary : '#fff'} />
            </View>
            <View style={styles.divider} />
            <View style={styles.toggleRow}>
              <Text style={styles.toggleIcon}>⌛</Text>
              <Text style={styles.toggleLabel}>Queue Reminders</Text>
              <Switch value={queueReminders} onValueChange={setQueueReminders}
                trackColor={{ false: colors.surfaceContainerHigh, true: colors.primaryContainer }}
                thumbColor={queueReminders ? colors.primary : '#fff'} />
            </View>
          </View>
        </View>

        {/* Account */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.menuRow} onPress={() => navigation.navigate('EditProfile')}>
              <Text style={styles.menuIcon}>👤</Text>
              <Text style={styles.menuLabel}>Personal Information</Text>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.menuRow}>
              <Text style={styles.menuIcon}>❓</Text>
              <Text style={styles.menuLabel}>Help Center</Text>
              <Text style={styles.chevron}>↗</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.menuRow}>
              <Text style={styles.menuIcon}>🚩</Text>
              <Text style={styles.menuLabel}>Report an Issue</Text>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.menuRow}>
              <Text style={styles.menuIcon}>🔒</Text>
              <Text style={styles.menuLabel}>Privacy Policy</Text>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>🚪  Logout</Text>
        </TouchableOpacity>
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
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.onSurface },

  section: { paddingHorizontal: spacing.lg, marginBottom: spacing.lg },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: colors.onSurfaceVariant, marginBottom: 8, letterSpacing: 0.5 },
  card: {
    backgroundColor: colors.surfaceContainerLowest, borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  toggleRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 14,
  },
  toggleIcon: { fontSize: 18, marginRight: 12 },
  toggleLabel: { flex: 1, fontSize: 14, fontWeight: '500', color: colors.onSurface },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  menuIcon: { fontSize: 18, marginRight: 12 },
  menuLabel: { flex: 1, fontSize: 14, fontWeight: '500', color: colors.onSurface },
  chevron: { fontSize: 18, color: colors.outlineVariant },
  divider: { height: 1, backgroundColor: colors.surfaceContainerHigh },

  logoutBtn: {
    marginHorizontal: spacing.lg, marginBottom: 40, padding: spacing.md,
    backgroundColor: '#fff3f3', borderRadius: radius.full, alignItems: 'center',
  },
  logoutText: { color: colors.error, fontWeight: '700', fontSize: 15 },
});
