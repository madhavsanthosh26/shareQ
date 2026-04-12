import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView,
} from 'react-native';
import { colors, spacing, radius } from '../constants/theme';

export default function EditProfileScreen({ navigation }) {
  const [name, setName] = useState('Alex Henderson');
  const [email, setEmail] = useState('alex.henderson@university.edu');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [studentId, setStudentId] = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile settings</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AH</Text>
          </View>
          <TouchableOpacity style={styles.editBadge}>
            <Text style={styles.editBadgeText}>✏️</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionLabel}>Profile Account</Text>
        <Text style={styles.sectionSub}>personal details</Text>

        <View style={styles.form}>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Full Name"
              placeholderTextColor={colors.outlineVariant}
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Email Address</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholder="Email"
              placeholderTextColor={colors.outlineVariant}
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholder="Phone"
              placeholderTextColor={colors.outlineVariant}
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Student ID (Optional)</Text>
            <TextInput
              style={styles.input}
              value={studentId}
              onChangeText={setStudentId}
              placeholder="Student ID"
              placeholderTextColor={colors.outlineVariant}
            />
          </View>
        </View>

        {/* Security Note */}
        <View style={styles.infoBox}>
          <Text style={styles.infoIcon}>ℹ️</Text>
          <Text style={styles.infoText}>
            Identity Security — Your information is encrypted and only used to manage your laundry orders and machine bookings within the campus network.
          </Text>
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.saveBtnText}>Save Changes</Text>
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

  avatarSection: { alignItems: 'center', marginVertical: spacing.lg, position: 'relative' },
  avatar: {
    width: 80, height: 80, borderRadius: radius.full,
    backgroundColor: colors.secondaryContainer, justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { fontSize: 28, fontWeight: '700', color: colors.secondary },
  editBadge: {
    position: 'absolute', bottom: 0, right: '38%',
    backgroundColor: colors.primary, width: 28, height: 28,
    borderRadius: radius.full, justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: '#fff',
  },
  editBadgeText: { fontSize: 12 },

  sectionLabel: { fontSize: 20, fontWeight: '800', color: colors.onSurface, paddingHorizontal: spacing.lg, marginBottom: 2 },
  sectionSub: { fontSize: 13, color: colors.onSurfaceVariant, paddingHorizontal: spacing.lg, marginBottom: spacing.lg },

  form: { paddingHorizontal: spacing.lg },
  field: { marginBottom: spacing.md },
  fieldLabel: { fontSize: 12, fontWeight: '600', color: colors.secondary, marginBottom: 6, letterSpacing: 0.3 },
  input: {
    backgroundColor: colors.surfaceContainerLowest, borderRadius: radius.md,
    padding: spacing.md, fontSize: 15, color: colors.onSurface,
    borderWidth: 1, borderColor: colors.surfaceContainerHigh,
  },

  infoBox: {
    flexDirection: 'row', margin: spacing.lg,
    backgroundColor: colors.surfaceContainerLow, borderRadius: radius.lg,
    padding: spacing.md, gap: 10,
  },
  infoIcon: { fontSize: 18 },
  infoText: { flex: 1, fontSize: 12, color: colors.onSurfaceVariant, lineHeight: 18 },

  saveBtn: {
    marginHorizontal: spacing.lg, marginBottom: 40,
    backgroundColor: colors.primary, borderRadius: radius.full,
    padding: spacing.md + 2, alignItems: 'center',
  },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
