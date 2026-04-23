import { useTheme } from '@/theme/ThemeContext';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ── Types ────────────────────────────────────────────────────────────────────
interface RecentTransaction {
  id: string;
  title: string;
  category: string;
  when: string;
  amount: number;
  icon: string;
  type: 'expense' | 'income';
}

// ── Hardcoded Data ───────────────────────────────────────────────────────────
const USER_NAME = 'Rafiq';
const MONTHLY_BUDGET = 20000;
const SPENT = 12400;
const LAST_MONTH = 10800;
const SAVINGS = 7600;
const EXPENSE_COUNT = 24;

const RECENT: RecentTransaction[] = [
  {
    id: '1',
    title: 'KFC Lunch',
    category: 'Food',
    when: 'Today',
    amount: 480,
    icon: '🍔',
    type: 'expense',
  },
  {
    id: '2',
    title: 'Bus Pass',
    category: 'Transport',
    when: 'Yesterday',
    amount: 200,
    icon: '🚌',
    type: 'expense',
  },
  {
    id: '3',
    title: 'Freelance Pay',
    category: 'Income',
    when: 'Yesterday',
    amount: 5000,
    icon: '💸',
    type: 'income',
  },
];

// ── Helpers ──────────────────────────────────────────────────────────────────
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning,';
  if (hour < 17) return 'Good afternoon,';
  return 'Good evening,';
}

// ── Component ────────────────────────────────────────────────────────────────
export default function HomeScreen(): React.JSX.Element {
  const { theme, isDark } = useTheme();

  const budgetUsedRatio = Math.min(SPENT / MONTHLY_BUDGET, 1);
  const budgetLeft = MONTHLY_BUDGET - SPENT;
  const usedPct = Math.round(budgetUsedRatio * 100);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.bg}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: theme.subtext }]}>
              {getGreeting()}
            </Text>
            <View style={styles.nameRow}>
              <Text style={[styles.name, { color: theme.text }]}>{USER_NAME}</Text>
              <Text style={styles.wave}> 🔥</Text>
            </View>
          </View>
        </View>

        {/* ── Budget Card ── */}
        <View style={[styles.budgetCard, { backgroundColor: theme.accent }]}>
          <Text style={styles.budgetLabel}>MONTHLY BUDGET</Text>

          {/* Amount */}
          <View style={styles.budgetAmountRow}>
            <Text style={styles.budgetSpent}>৳{SPENT.toLocaleString()}</Text>
            <Text style={styles.budgetTotal}> / ৳{MONTHLY_BUDGET.toLocaleString()}</Text>
          </View>

          {/* Progress bar */}
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${usedPct}%` },
              ]}
            />
          </View>

          {/* Footer row */}
          <View style={styles.budgetFooter}>
            <Text style={styles.budgetPct}>{usedPct}% used</Text>
            <Text style={styles.budgetLeft}>৳{budgetLeft.toLocaleString()} left</Text>
          </View>
        </View>

        {/* ── Stat Cards Row ── */}
        <View style={styles.statRow}>
          <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.statLabel, { color: theme.subtext }]}>This Month</Text>
            <Text style={[styles.statValue, { color: theme.text }]}>
              ৳{SPENT.toLocaleString()}
            </Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.statLabel, { color: theme.subtext }]}>Last Month</Text>
            <Text style={[styles.statValue, { color: theme.text }]}>
              ৳{LAST_MONTH.toLocaleString()}
            </Text>
          </View>
        </View>

        <View style={styles.statRow}>
          <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.statLabel, { color: theme.subtext }]}>Savings</Text>
            <Text style={[styles.statValue, { color: '#22C55E' }]}>
              ৳{SAVINGS.toLocaleString()}
            </Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.statLabel, { color: theme.subtext }]}>Expenses</Text>
            <Text style={[styles.statValue, { color: theme.text }]}>{EXPENSE_COUNT}</Text>
          </View>
        </View>

        {/* ── Recent Transactions ── */}
        <Text style={[styles.sectionLabel, { color: theme.subtext }]}>RECENT</Text>

        <View style={[styles.recentCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          {RECENT.map((item, index) => {
            const isIncome = item.type === 'income';
            const amountColor = isIncome ? '#22C55E' : '#FF5C6A';
            const amountText = isIncome
              ? `+৳${item.amount}`
              : `-৳${item.amount}`;

            return (
              <View key={item.id}>
                <View style={styles.txRow}>
                  {/* Icon */}
                  <View style={[styles.txIcon, { backgroundColor: theme.accentSoft }]}>
                    <Text style={styles.txEmoji}>{item.icon}</Text>
                  </View>

                  {/* Info */}
                  <View style={styles.txInfo}>
                    <Text style={[styles.txTitle, { color: theme.text }]}>
                      {item.title}
                    </Text>
                    <Text style={[styles.txMeta, { color: theme.subtext }]}>
                      {item.category} • {item.when}
                    </Text>
                  </View>

                  {/* Amount */}
                  <Text style={[styles.txAmount, { color: amountColor }]}>
                    {amountText}
                  </Text>
                </View>

                {index < RECENT.length - 1 && (
                  <View style={[styles.divider, { backgroundColor: theme.border }]} />
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '400',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  wave: {
    fontSize: 22,
  },

  // Budget Card
  budgetCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  budgetLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: 'rgba(255,255,255,0.75)',
    marginBottom: 10,
  },
  budgetAmountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 14,
  },
  budgetSpent: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  budgetTotal: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.7)',
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.25)',
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  budgetFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  budgetPct: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '500',
  },
  budgetLeft: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '500',
  },

  // Stat Cards
  statRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 4,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
  },

  // Recent
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 10,
    marginTop: 8,
    marginLeft: 4,
  },
  recentCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  txIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txEmoji: { fontSize: 20 },
  txInfo: { flex: 1, gap: 3 },
  txTitle: { fontSize: 15, fontWeight: '600' },
  txMeta: { fontSize: 12 },
  txAmount: { fontSize: 15, fontWeight: '700' },
  divider: {
    height: 1,
    marginLeft: 72,
  },
});