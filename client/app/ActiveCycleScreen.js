import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Switch,
} from 'react-native';
import { colors, spacing, radius } from '../constants/theme';

export default function ActiveCycleScreen({ navigation, route }) {
  const machine = route?.params?.machine || { id: 'W-06' };
  const initialDuration = (route?.params?.duration || 42) * 60;
  const [secondsLeft, setSecondsLeft] = useState(initialDuration);
  const [notify, setNotify] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setSecondsLeft(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ShareQ</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <View style={styles.avatar}><Text style={styles.avatarText}>AH</Text></View>
        </TouchableOpacity>
      </View>

      {/* Timer Card */}
      <View style={styles.timerCard}>
        <Text style={styles.timerLabel}>CURRENTLY RUNNING</Text>
        <Text style={styles.machineId}>Unit {machine.id}</Text>
        <Text style={styles.timer}>{timeStr}</Text>
        <Text style={styles.timerSub}>Remaining</Text>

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
      </View>

      <View style={styles.content}>
        {/* Queue Info */}
        <View style={styles.queueCard}>
          <Text style={styles.queueTitle}>Next in Queue</Text>
          <View style={styles.queueRow}>
            <View style={styles.queueAvatar}><Text style={styles.queueAvatarText}>JD</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.queueName}>Jordan D.</Text>
              <Text style={styles.queueTime}>Starts in ~{mins > 0 ? mins : 1}m</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.queueLink}>View full queue ›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Notify */}
        <View style={styles.notifyCard}>
          <Text style={styles.notifyTitle}>Notify me when finished</Text>
          <Switch
            value={notify}
            onValueChange={setNotify}
            trackColor={{ false: colors.surfaceContainerHigh, true: colors.primaryContainer }}
            thumbColor={notify ? colors.primary : '#fff'}
          />
        </View>

        {/* Stop */}
        <TouchableOpacity style={styles.stopBtn} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.stopBtnText}>Stop Cycle</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.navIcon}>🫧</Text>
          <Text style={styles.navLabel}>Machines</Text>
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
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
  },
  backBtn: { width: 40 },
  backArrow: { fontSize: 22, color: colors.primary },
  headerTitle: { fontSize: 18, fontWeight: '700', color: colors.primary },
  avatar: {
    width: 36, height: 36, borderRadius: radius.full,
    backgroundColor: colors.secondaryContainer, justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { fontSize: 12, fontWeight: '700', color: colors.secondary },

  timerCard: {
    margin: spacing.lg, padding: spacing.xl, borderRadius: radius.xl,
    backgroundColor: colors.primary, alignItems: 'center',
  },
  timerLabel: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.6)', letterSpacing: 2, marginBottom: 4 },
  machineId: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 8 },
  timer: { fontSize: 56, fontWeight: '800', color: '#fff', fontVariant: ['tabular-nums'] },
  timerSub: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: spacing.lg },
  phaseRow: { flexDirection: 'row', gap: spacing.xl },
  phaseItem: { alignItems: 'center', gap: 4 },
  phaseIcon: { fontSize: 22 },
  phaseLabel: { fontSize: 11, color: 'rgba(255,255,255,0.8)' },

  content: { paddingHorizontal: spacing.lg },
  queueCard: {
    backgroundColor: colors.surfaceContainerLowest, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.md,
  },
  queueTitle: { fontSize: 12, fontWeight: '700', color: colors.onSurfaceVariant, marginBottom: 8 },
  queueRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  queueAvatar: {
    width: 36, height: 36, borderRadius: radius.full,
    backgroundColor: colors.secondaryContainer, justifyContent: 'center', alignItems: 'center',
  },
  queueAvatarText: { fontSize: 12, fontWeight: '700', color: colors.secondary },
  queueName: { fontSize: 14, fontWeight: '600', color: colors.onSurface },
  queueTime: { fontSize: 12, color: colors.onSurfaceVariant },
  queueLink: { fontSize: 12, color: colors.primary, fontWeight: '600' },

  notifyCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.md,
  },
  notifyTitle: { fontSize: 14, fontWeight: '600', color: colors.onSurface },

  stopBtn: {
    borderWidth: 1, borderColor: '#ffcdd2', borderRadius: radius.full,
    padding: spacing.md, alignItems: 'center', backgroundColor: '#fff3f3',
  },
  stopBtnText: { color: colors.error, fontWeight: '700', fontSize: 15 },

  bottomNav: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', backgroundColor: colors.surfaceContainerLowest,
    borderTopWidth: 1, borderTopColor: colors.surfaceContainerHigh,
    paddingBottom: 20, paddingTop: 12,
  },
  navItem: { flex: 1, alignItems: 'center', gap: 4 },
  navIcon: { fontSize: 22 },
  navLabel: { fontSize: 11, color: colors.onSurfaceVariant },
});
