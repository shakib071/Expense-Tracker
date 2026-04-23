import { useTheme } from '@/theme/ThemeContext';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// ── Types ────────────────────────────────────────────────────────────────────
type TransactionType = 'expense' | 'income';

type ExpenseCategory = 'Food' | 'Transport' | 'Shopping' | 'Bills' | 'Health' | 'Fun';
type IncomeCategory  = 'Salary' | 'Freelance' | 'Business' | 'Investment' | 'Gift' | 'Other';
type Category = ExpenseCategory | IncomeCategory;

interface CategoryItem {
  id: Category;
  icon: string;
  label: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────
const EXPENSE_CATEGORIES: CategoryItem[] = [
  { id: 'Food',      icon: '🍔', label: 'Food' },
  { id: 'Transport', icon: '🚌', label: 'Transport' },
  { id: 'Shopping',  icon: '🛍️', label: 'Shopping' },
  { id: 'Bills',     icon: '⚡', label: 'Bills' },
  { id: 'Health',    icon: '💊', label: 'Health' },
  { id: 'Fun',       icon: '🎮', label: 'Fun' },
];

const INCOME_CATEGORIES: CategoryItem[] = [
  { id: 'Salary',     icon: '💼', label: 'Salary' },
  { id: 'Freelance',  icon: '💻', label: 'Freelance' },
  { id: 'Business',   icon: '🏪', label: 'Business' },
  { id: 'Investment', icon: '📈', label: 'Investment' },
  { id: 'Gift',       icon: '🎁', label: 'Gift' },
  { id: 'Other',      icon: '💰', label: 'Other' },
];

// ── Component ────────────────────────────────────────────────────────────────
export default function AddExpenseScreen(): React.JSX.Element {
  const { theme, isDark } = useTheme();

  const [type, setType]                   = useState<TransactionType>('expense');
  const [amount, setAmount]               = useState('');
  const [title, setTitle]                 = useState('');
  const [note, setNote]                   = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Food');

  const isIncome   = type === 'income';
  const accentColor = isIncome ? '#22C987' : theme.accent;   // green for income, blue for expense
  const categories  = isIncome ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  // Reset category when switching type so selection stays valid
  const handleTypeSwitch = (next: TransactionType) => {
    setType(next);
    setSelectedCategory(next === 'income' ? 'Salary' : 'Food');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.bg}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Title ── */}
        <Text style={[styles.pageTitle, { color: theme.text }]}>
          Add {isIncome ? 'Income' : 'Expense'}
        </Text>

        {/* ── Type Toggle ── */}
        <View style={[styles.toggleWrapper, { backgroundColor: theme.card, borderColor: theme.border }]}>
          {(['expense', 'income'] as TransactionType[]).map((t) => {
            const active      = type === t;
            const btnAccent   = t === 'income' ? '#22C987' : theme.accent;
            return (
              <TouchableOpacity
                key={t}
                style={[
                  styles.toggleBtn,
                  active && { backgroundColor: btnAccent },
                ]}
                onPress={() => handleTypeSwitch(t)}
                activeOpacity={0.8}
              >
                <Text style={[styles.toggleText, { color: active ? '#fff' : theme.subtext }]}>
                  {t === 'expense' ? '➖  Expense' : '➕  Income'}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── Amount field ── */}
        <Text style={[styles.fieldLabel, { color: theme.subtext }]}>Amount</Text>
        <View style={[styles.amountBox, { backgroundColor: theme.card, borderColor: accentColor }]}>
          <Text style={[styles.amountPrefix, { color: accentColor }]}>৳</Text>
          <TextInput
            style={[styles.amountInput, { color: theme.text }]}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            placeholder="0.00"
            placeholderTextColor={theme.subtext}
          />
        </View>

        {/* ── Title field ── */}
        <Text style={[styles.fieldLabel, { color: theme.subtext }]}>Title</Text>
        <View style={[styles.inputBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <TextInput
            style={[styles.inputText, { color: theme.text }]}
            value={title}
            onChangeText={setTitle}
            placeholder={isIncome ? 'e.g. Freelance Project' : 'e.g. KFC Lunch'}
            placeholderTextColor={theme.subtext}
          />
        </View>

        {/* ── Category ── */}
        <Text style={[styles.fieldLabel, { color: theme.subtext }]}>Category</Text>
        <View style={styles.categoryGrid}>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryChip,
                  {
                    backgroundColor: isSelected ? accentColor : theme.card,
                    borderColor:     isSelected ? accentColor : theme.border,
                  },
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <Text style={styles.categoryIcon}>{cat.icon}</Text>
                <Text style={[styles.categoryLabel, { color: isSelected ? '#fff' : theme.text }]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── Note ── */}
        <Text style={[styles.fieldLabel, { color: theme.subtext }]}>Note (optional)</Text>
        <View style={[styles.inputBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <TextInput
            style={[styles.inputText, { color: theme.text }]}
            value={note}
            onChangeText={setNote}
            placeholder="Add a note..."
            placeholderTextColor={theme.subtext}
          />
        </View>

        {/* ── Date ── */}
        <Text style={[styles.fieldLabel, { color: theme.subtext }]}>Date</Text>
        <View style={[styles.inputBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.inputText, { color: theme.text }]}>Today, Apr 23 2025</Text>
          <Text style={{ fontSize: 16 }}>📅</Text>
        </View>

        {/* ── Save button ── */}
        <TouchableOpacity
          style={[styles.saveBtn, { backgroundColor: accentColor }]}
          activeOpacity={0.85}
        >
          <Text style={styles.saveBtnText}>
            {isIncome ? 'Save Income' : 'Save Expense'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe:   { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 48 },

  pageTitle: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 20,
  },

  // Toggle
  toggleWrapper: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    padding: 4,
    marginBottom: 24,
    gap: 4,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  // Labels
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.6,
    marginBottom: 8,
    marginLeft: 2,
  },

  // Amount
  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 2,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 20,
    gap: 6,
  },
  amountPrefix: { fontSize: 26, fontWeight: '700' },
  amountInput:  { flex: 1, fontSize: 26, fontWeight: '700' },

  // Generic input
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 20,
  },
  inputText: { flex: 1, fontSize: 15, fontWeight: '500' },

  // Categories
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    width: '47%',
  },
  categoryIcon:  { fontSize: 16 },
  categoryLabel: { fontSize: 14, fontWeight: '600' },

  // Save button
  saveBtn: {
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: 'center',
    marginTop: 8,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});