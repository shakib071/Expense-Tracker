import { useTheme } from '@/theme/ThemeContext';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


// ── Types ────────────────────────────────────────────────────────────────────
interface Transaction {
  id: string;
  title: string;
  category: string;
  time: string;
  amount: number;
  icon: string;
  type: 'expense' | 'income';
  tag: 'Food' | 'Transport' | 'Bills' | 'Shopping' | 'Income';
}

// ── Hardcoded Data ───────────────────────────────────────────────────────────
const TODAY: Transaction[] = [
  {
    id: '1',
    title: 'KFC Lunch',
    category: 'Food',
    time: '1:30 PM',
    amount: 480,
    icon: '🍔',
    type: 'expense',
    tag: 'Food',
  },
  {
    id: '2',
    title: 'Daraz Order',
    category: 'Shopping',
    time: '10:15 AM',
    amount: 1200,
    icon: '🛍️',
    type: 'expense',
    tag: 'Shopping',
  },
];

const YESTERDAY: Transaction[] = [
  {
    id: '3',
    title: 'Bus Pass',
    category: 'Transport',
    time: '8:00 AM',
    amount: 200,
    icon: '🚌',
    type: 'expense',
    tag: 'Transport',
  },
  {
    id: '4',
    title: 'Freelance Pay',
    category: 'Income',
    time: '2:48 PM',
    amount: 5000,
    icon: '💸',
    type: 'income',
    tag: 'Income',
  },
  {
    id: '5',
    title: 'Electric Bill',
    category: 'Bills',
    time: '11:00 AM',
    amount: 850,
    icon: '⚡',
    type: 'expense',
    tag: 'Bills',
  },
  {
    id: '6',
    title: 'Pizza Hut',
    category: 'Food',
    time: '7:50 PM',
    amount: 650,
    icon: '🍕',
    type: 'expense',
    tag: 'Food',
  },
];

const FILTERS = ['All', 'Food', 'Transport', 'Bills'] as const;
type Filter = (typeof FILTERS)[number];

// ── Component ────────────────────────────────────────────────────────────────
export default function HistoryScreen(): React.JSX.Element {
  const { theme, isDark } = useTheme();
  const [activeFilter, setActiveFilter] = useState<Filter>('All');

  const filterTransactions = (list: Transaction[]): Transaction[] => {
    if (activeFilter === 'All') return list;
    return list.filter((t) => t.tag === activeFilter);
  };

  const filteredToday = filterTransactions(TODAY);
  const filteredYesterday = filterTransactions(YESTERDAY);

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
        {/* ── Title ── */}
        <Text style={[styles.pageTitle, { color: theme.text }]}>History</Text>

        {/* ── Filter Tabs ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f;
            return (
              <TouchableOpacity
                key={f}
                onPress={() => setActiveFilter(f)}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: isActive ? theme.accent : theme.card,
                    borderColor: isActive ? theme.accent : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    { color: isActive ? '#FFFFFF' : theme.subtext },
                  ]}
                >
                  {f}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ── TODAY ── */}
        {filteredToday.length > 0 && (
          <>
            <Text style={[styles.sectionLabel, { color: theme.subtext }]}>TODAY</Text>
            <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
              {filteredToday.map((item, index) => (
                <TransactionRow
                  key={item.id}
                  item={item}
                  theme={theme}
                  isLast={index === filteredToday.length - 1}
                />
              ))}
            </View>
          </>
        )}

        {/* ── YESTERDAY ── */}
        {filteredYesterday.length > 0 && (
          <>
            <Text style={[styles.sectionLabel, { color: theme.subtext }]}>YESTERDAY</Text>
            <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
              {filteredYesterday.map((item, index) => (
                <TransactionRow
                  key={item.id}
                  item={item}
                  theme={theme}
                  isLast={index === filteredYesterday.length - 1}
                />
              ))}
            </View>
          </>
        )}

        {filteredToday.length === 0 && filteredYesterday.length === 0 && (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={[styles.emptyText, { color: theme.subtext }]}>No transactions found</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Transaction Row ──────────────────────────────────────────────────────────
interface RowProps {
  item: Transaction;
  theme: ReturnType<typeof useTheme>['theme'];
  isLast: boolean;
}

function TransactionRow({ item, theme, isLast }: RowProps): React.JSX.Element {
  const isIncome = item.type === 'income';
  const amountColor = isIncome ? '#22C55E' : '#FF5C6A';
  const amountText = isIncome ? `+৳${item.amount}` : `-৳${item.amount}`;

  return (
    <View>
      <View style={styles.row}>
        {/* Icon */}
        <View style={[styles.iconBox, { backgroundColor: theme.accentSoft }]}>
          <Text style={styles.icon}>{item.icon}</Text>
        </View>

        {/* Info */}
        <View style={styles.info}>
          <Text style={[styles.title, { color: theme.text }]}>{item.title}</Text>
          <Text style={[styles.meta, { color: theme.subtext }]}>
            {item.category} • {item.time}
          </Text>
        </View>

        {/* Amount */}
        <Text style={[styles.amount, { color: amountColor }]}>{amountText}</Text>
      </View>

      {!isLast && (
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
      )}
    </View>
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
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 16,
  },

  // Filters
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
  },

  // Section
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 10,
    marginLeft: 4,
  },
  section: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 24,
  },

  // Row
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
  },
  meta: {
    fontSize: 12,
    fontWeight: '400',
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginLeft: 72,
  },

  // Empty
  emptyBox: {
    alignItems: 'center',
    marginTop: 60,
    gap: 10,
  },
  emptyIcon: {
    fontSize: 40,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: '500',
  },
});
