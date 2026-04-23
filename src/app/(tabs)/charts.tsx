import { useTheme } from '@/theme/ThemeContext';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { G, Path, Circle, Text as SvgText } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CHART_WIDTH = SCREEN_WIDTH - 40; // horizontal padding 20 each side

// ── Types ────────────────────────────────────────────────────────────────────
type MonthKey = 'Jan' | 'Feb' | 'Mar' | 'Apr';

interface CategoryStat {
  label: string;
  amount: number;
  color: string;
  icon: string;
}

interface MonthlyEntry {
  month: MonthKey;
  amount: number;
}

// ── Data ─────────────────────────────────────────────────────────────────────
const CATEGORY_STATS: CategoryStat[] = [
  { label: 'Food',      amount: 4800, color: '#4B9EFF', icon: '🍔' },
  { label: 'Bills',     amount: 2300, color: '#A78BFA', icon: '⚡' },
  { label: 'Transport', amount: 2100, color: '#34D399', icon: '🚌' },
  { label: 'Shopping',  amount: 2700, color: '#FB923C', icon: '🛍️' },
];

const MONTHLY_DATA: MonthlyEntry[] = [
  { month: 'Jan', amount: 9800 },
  { month: 'Feb', amount: 11200 },
  { month: 'Mar', amount: 8400 },
  { month: 'Apr', amount: 12400 },
];

const TOP_SPENDING_DAY = {
  label: 'Wednesday 16 Apr',
  subtitle: '7 transactions',
  amount: '৳2,340',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr'] as MonthKey[];

// ── Helpers ──────────────────────────────────────────────────────────────────
const total = CATEGORY_STATS.reduce((sum, c) => sum + c.amount, 0);

/** Build SVG arc path for a donut slice */
function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
): string {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startAngle));
  const y1 = cy + r * Math.sin(toRad(startAngle));
  const x2 = cx + r * Math.cos(toRad(endAngle));
  const y2 = cy + r * Math.sin(toRad(endAngle));
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

// ── DonutChart ────────────────────────────────────────────────────────────────
interface DonutProps {
  data: CategoryStat[];
  totalAmount: number;
  size: number;
  month: string;
  isDark: boolean;
  textColor: string;
  subtextColor: string;
}

function DonutChart({ data, totalAmount, size, month, textColor, subtextColor }: DonutProps) {
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size / 2 - 10;
  const innerR = outerR - 28;
  const gap = 3; // degrees gap between slices

  let currentAngle = -90;
  const slices = data.map((item) => {
    const slice = (item.amount / totalAmount) * 360;
    const start = currentAngle + gap / 2;
    const end = currentAngle + slice - gap / 2;
    currentAngle += slice;

    // midpoint angle for potential label positioning
    const mid = (start + end) / 2;
    return { ...item, start, end, mid };
  });

  return (
    <Svg width={size} height={size}>
      {slices.map((s) => (
        <Path
          key={s.label}
          d={describeArc(cx, cy, (outerR + innerR) / 2, s.start, s.end)}
          stroke={s.color}
          strokeWidth={outerR - innerR}
          strokeLinecap="round"
          fill="none"
        />
      ))}
      {/* Centre label */}
      <SvgText
        x={cx}
        y={cy - 10}
        textAnchor="middle"
        fill={textColor}
        fontSize={13}
        fontWeight="600"
      >
        {month}
      </SvgText>
      <SvgText
        x={cx}
        y={cy + 8}
        textAnchor="middle"
        fill={subtextColor}
        fontSize={10}
      >
        {new Date().getFullYear()}
      </SvgText>
    </Svg>
  );
}

// ── BarChart ──────────────────────────────────────────────────────────────────
interface BarChartProps {
  data: MonthlyEntry[];
  accentColor: string;
  subtextColor: string;
  barBg: string;
}

function BarChart({ data, accentColor, subtextColor, barBg }: BarChartProps) {
  const BAR_HEIGHT = 8;
  const maxAmount = Math.max(...data.map((d) => d.amount));

  return (
    <View style={barStyles.container}>
      {data.map((entry) => {
        const ratio = entry.amount / maxAmount;
        return (
          <View key={entry.month} style={barStyles.row}>
            <Text style={[barStyles.label, { color: subtextColor }]}>{entry.month}</Text>
            <View style={[barStyles.trackWrap, { backgroundColor: barBg }]}>
              <View
                style={[
                  barStyles.fill,
                  {
                    width: `${ratio * 100}%`,
                    backgroundColor: accentColor,
                    height: BAR_HEIGHT,
                    borderRadius: BAR_HEIGHT / 2,
                  },
                ]}
              />
            </View>
            <Text style={[barStyles.value, { color: subtextColor }]}>
              ৳{(entry.amount / 1000).toFixed(1)}k
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const barStyles = StyleSheet.create({
  container: { gap: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  label: { width: 28, fontSize: 12, fontWeight: '500' },
  trackWrap: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {},
  value: { width: 38, fontSize: 12, textAlign: 'right', fontWeight: '500' },
});

// ── Main Screen ───────────────────────────────────────────────────────────────
export default function ChartsScreen(): React.JSX.Element {
  const { theme, isDark } = useTheme();
  const [selectedMonth, setSelectedMonth] = useState<MonthKey>('Apr');

  const DONUT_SIZE = 160;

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
        <Text style={[styles.pageTitle, { color: theme.text }]}>Analytics</Text>

        {/* ── Spending by Category ── */}
        <Text style={[styles.sectionLabel, { color: theme.subtext }]}>
          SPENDING BY CATEGORY
        </Text>

        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.donutRow}>
            {/* Donut */}
            <DonutChart
              data={CATEGORY_STATS}
              totalAmount={total}
              size={DONUT_SIZE}
              month={selectedMonth}
              isDark={isDark}
              textColor={theme.text}
              subtextColor={theme.subtext}
            />

            {/* Legend */}
            <View style={styles.legend}>
              {CATEGORY_STATS.map((item) => (
                <View key={item.label} style={styles.legendRow}>
                  <View style={[styles.dot, { backgroundColor: item.color }]} />
                  <Text style={[styles.legendLabel, { color: theme.subtext }]}>
                    {item.label}
                  </Text>
                  <Text style={[styles.legendAmount, { color: theme.text }]}>
                    ৳{(item.amount / 1000).toFixed(1)}k
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* ── Monthly Spending ── */}
        <Text style={[styles.sectionLabel, { color: theme.subtext }]}>
          MONTHLY SPENDING
        </Text>

        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <BarChart
            data={MONTHLY_DATA}
            accentColor={theme.accent}
            subtextColor={theme.subtext}
            barBg={theme.border}
          />
        </View>

        {/* ── Top Spending Day ── */}
        <Text style={[styles.sectionLabel, { color: theme.subtext }]}>
          TOP SPENDING DAY
        </Text>

        <View
          style={[
            styles.card,
            styles.topDayCard,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <View style={styles.topDayLeft}>
            <Text style={[styles.topDayTitle, { color: theme.text }]}>
              {TOP_SPENDING_DAY.label}
            </Text>
            <Text style={[styles.topDaySub, { color: theme.subtext }]}>
              {TOP_SPENDING_DAY.subtitle}
            </Text>
          </View>
          <Text style={[styles.topDayAmount, { color: theme.accent }]}>
            {TOP_SPENDING_DAY.amount}
          </Text>
        </View>

        {/* ── Month Selector ── */}
        <Text style={[styles.sectionLabel, { color: theme.subtext }]}>
          SELECT MONTH
        </Text>

        <View style={styles.monthRow}>
          {MONTHS.map((m) => {
            const isActive = selectedMonth === m;
            return (
              <TouchableOpacity
                key={m}
                onPress={() => setSelectedMonth(m)}
                style={[
                  styles.monthChip,
                  {
                    backgroundColor: isActive ? theme.accent : theme.card,
                    borderColor: isActive ? theme.accent : theme.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.monthChipText,
                    { color: isActive ? '#FFFFFF' : theme.subtext },
                  ]}
                >
                  {m}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ── Category Breakdown Detail ── */}
        <Text style={[styles.sectionLabel, { color: theme.subtext }]}>
          CATEGORY BREAKDOWN
        </Text>

        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          {CATEGORY_STATS.map((item, index) => {
            const pct = Math.round((item.amount / total) * 100);
            return (
              <View key={item.label}>
                <View style={styles.breakdownRow}>
                  <View style={[styles.iconBox, { backgroundColor: theme.accentSoft }]}>
                    <Text style={styles.icon}>{item.icon}</Text>
                  </View>
                  <View style={styles.breakdownInfo}>
                    <View style={styles.breakdownTopRow}>
                      <Text style={[styles.breakdownLabel, { color: theme.text }]}>
                        {item.label}
                      </Text>
                      <Text style={[styles.breakdownAmount, { color: theme.text }]}>
                        ৳{item.amount.toLocaleString()}
                      </Text>
                    </View>
                    {/* Progress bar */}
                    <View style={[styles.progressTrack, { backgroundColor: theme.border }]}>
                      <View
                        style={[
                          styles.progressFill,
                          { width: `${pct}%`, backgroundColor: item.color },
                        ]}
                      />
                    </View>
                    <Text style={[styles.pctLabel, { color: theme.subtext }]}>{pct}%</Text>
                  </View>
                </View>
                {index < CATEGORY_STATS.length - 1 && (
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
    paddingTop: 16,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 10,
    marginLeft: 4,
  },

  // Card
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    marginBottom: 24,
  },

  // Donut row
  donutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  legend: {
    flex: 1,
    gap: 10,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendLabel: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
  },
  legendAmount: {
    fontSize: 13,
    fontWeight: '600',
  },

  // Top spending day
  topDayCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topDayLeft: { gap: 3 },
  topDayTitle: { fontSize: 15, fontWeight: '600' },
  topDaySub: { fontSize: 12 },
  topDayAmount: { fontSize: 20, fontWeight: '700' },

  // Month chips
  monthRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  monthChip: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  monthChipText: {
    fontSize: 13,
    fontWeight: '600',
  },

  // Breakdown
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 20 },
  breakdownInfo: { flex: 1, gap: 6 },
  breakdownTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  breakdownLabel: { fontSize: 14, fontWeight: '600' },
  breakdownAmount: { fontSize: 14, fontWeight: '700' },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
  },
  pctLabel: { fontSize: 11, fontWeight: '500' },
  divider: {
    height: 1,
    marginLeft: 56,
  },
});
