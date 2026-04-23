import { useTheme } from "@/theme/ThemeContext";
import React, { useState } from "react";
import {
  ScrollView, StatusBar,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// ── Hardcoded data ───────────────────────────────────────────────────────────
const USER_NAME = "Rafiq Ahmed";
const USER_EMAIL = "rafiq@email.com";
const MONTHLY_BUDGET = "৳20,000";

// ── Icons (emoji-based, no extra lib needed) ─────────────────────────────────
const SETTINGS_ROWS = [
  {
    id: "budget",
    icon: "💰",
    label: "Monthly Budget",
    value: MONTHLY_BUDGET,
    chevron: true,
  },
  {
    id: "notifications",
    icon: "🔔",
    label: "Notifications",
    toggle: true,
    defaultOn: true,
  },
  {
    id: "cloudsync",
    icon: "☁️",
    label: "Cloud Sync",
    toggle: true,
    defaultOn: true,
  },
  { id: "exportcsv", icon: "📄", label: "Export CSV", chevron: true },
  {
    id: "darkmode",
    icon: "🌙",
    label: "Dark Mode",
    toggle: true,
    isDarkModeToggle: true,
  },
  { id: "logout", icon: "🚪", label: "Logout", danger: true },
];

// ── Component ────────────────────────────────────────────────────────────────
export default function ProfileScreen(): React.JSX.Element {
  const { isDark, theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState<boolean>(true);
  const [cloudSync, setCloudSync] = useState<boolean>(true);

  const getToggleValue = (id: string): boolean => {
    if (id === "notifications") return notifications;
    if (id === "cloudsync") return cloudSync;
    if (id === "darkmode") return isDark;
    return false;
  };

  const handleToggle = (id: string, val: boolean): void => {
    if (id === "notifications") setNotifications(val);
    else if (id === "cloudsync") setCloudSync(val);
    else if (id === "darkmode") toggleTheme();
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.bg}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <Text style={[styles.pageTitle, { color: theme.text }]}>Profile</Text>

        {/* ── Avatar card ── */}
        <View
          style={[
            styles.avatarCard,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <View style={[styles.avatar, { backgroundColor: theme.avatarBg }]}>
            <Text style={styles.avatarLetter}>R</Text>
          </View>
          <Text style={[styles.userName, { color: theme.text }]}>
            {USER_NAME}
          </Text>
          <Text style={[styles.userEmail, { color: theme.subtext }]}>
            {USER_EMAIL}
          </Text>

          {/* Stats row */}
          <View style={styles.statsRow}>
            <View
              style={[styles.statChip, { backgroundColor: theme.statCard }]}
            >
              <Text style={[styles.statValue, { color: theme.text }]}>24</Text>
              <Text style={[styles.statLabel, { color: theme.subtext }]}>
                Expenses
              </Text>
            </View>
            <View
              style={[styles.statChip, { backgroundColor: theme.accentSoft }]}
            >
              <Text style={[styles.statValue, { color: theme.accent }]}>
                ৳7.6k
              </Text>
              <Text style={[styles.statLabel, { color: theme.subtext }]}>
                Saved
              </Text>
            </View>
            <View
              style={[styles.statChip, { backgroundColor: theme.statCard }]}
            >
              <Text style={[styles.statValue, { color: theme.text }]}>3mo</Text>
              <Text style={[styles.statLabel, { color: theme.subtext }]}>
                Streak
              </Text>
            </View>
          </View>
        </View>

        {/* ── Settings section ── */}
        <Text style={[styles.sectionLabel, { color: theme.subtext }]}>
          SETTINGS
        </Text>

        <View
          style={[
            styles.settingsCard,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          {SETTINGS_ROWS.map((row, index) => (
            <View key={row.id}>
              <View
                style={[styles.settingRow, { backgroundColor: theme.rowBg }]}
              >
                {/* Icon */}
                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: theme.accentSoft },
                  ]}
                >
                  <Text style={styles.rowIcon}>{row.icon}</Text>
                </View>

                {/* Label */}
                <Text
                  style={[
                    styles.rowLabel,
                    { color: row.danger ? theme.danger : theme.text },
                  ]}
                >
                  {row.label}
                </Text>

                {/* Right side */}
                <View style={styles.rowRight}>
                  {row.toggle ? (
                    <Switch
                      value={getToggleValue(row.id)}
                      onValueChange={(val) => handleToggle(row.id, val)}
                      trackColor={{
                        false: theme.switchTrackFalse,
                        true: theme.accent,
                      }}
                      thumbColor="#FFFFFF"
                      ios_backgroundColor={theme.switchTrackFalse}
                    />
                  ) : row.value ? (
                    <Text style={[styles.rowValue, { color: theme.subtext }]}>
                      {row.value}
                    </Text>
                  ) : null}

                  {row.chevron && (
                    <Text style={[styles.chevron, { color: theme.subtext }]}>
                      ›
                    </Text>
                  )}
                </View>
              </View>

              {/* Divider (not on last item) */}
              {index < SETTINGS_ROWS.length - 1 && (
                <View
                  style={[styles.divider, { backgroundColor: theme.border }]}
                />
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
    letterSpacing: -0.5,
  },

  // Avatar card
  avatarCard: {
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    paddingVertical: 28,
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarLetter: {
    fontSize: 32,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 13,
    marginBottom: 20,
  },

  // Stats
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statChip: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
  },
  statValue: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "500",
  },

  // Settings
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: 10,
    marginLeft: 4,
  },
  settingsCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  rowIcon: {
    fontSize: 17,
  },
  rowLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: "500",
  },
  rowRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  rowValue: {
    fontSize: 14,
    fontWeight: "500",
  },
  chevron: {
    fontSize: 20,
    fontWeight: "300",
    marginTop: -1,
  },
  divider: {
    height: 1,
    marginLeft: 66,
  },
});
