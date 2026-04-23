import { useTheme } from "@/theme/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform, StyleSheet, View } from "react-native";

// ── Coloured icon box (like the mockup's app-icon style tabs) ─────────────────
interface TabIconProps {
  ionName: React.ComponentProps<typeof Ionicons>["name"];
  color: string; // accent when active, subtext when inactive
  focused: boolean;
  bgColor: string; // the small rounded-square bg colour
  accentDot: string;
}

function TabIcon({
  ionName,
  color,
  focused,
  bgColor,
  accentDot,
}: TabIconProps) {
  return (
    <View style={styles.iconWrap}>
      <View
        style={[
          styles.iconBox,
          { backgroundColor: focused ? bgColor : "transparent" },
        ]}
      >
        <Ionicons name={ionName} size={20} color={color} />
      </View>
      {focused && <View style={[styles.dot, { backgroundColor: accentDot }]} />}
    </View>
  );
}

// ── Raised Add button ─────────────────────────────────────────────────────────
function AddButton({ focused }: { focused: boolean }) {
  const { theme } = useTheme();
  return (
    <View style={styles.addWrap}>
      <View
        style={[
          styles.addInner,
          {
            backgroundColor: theme.accent,
            shadowColor: theme.accent,
          },
        ]}
      >
        <Ionicons name="add" size={30} color="#FFFFFF" />
      </View>
      {focused && (
        <View
          style={[styles.dot, { backgroundColor: theme.accent, marginTop: 4 }]}
        />
      )}
    </View>
  );
}

// ── Layout ────────────────────────────────────────────────────────────────────
export default function TabLayout() {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: theme.card,
          borderTopColor: theme.border,
          borderTopWidth: 1,
          height: Platform.OS === "ios" ? 84 : 64,
          paddingBottom: Platform.OS === "ios" ? 20 : 15,
          paddingTop: 6,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.subtext,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              ionName="home"
              color={color}
              focused={focused}
              bgColor={theme.accentSoft}
              accentDot={theme.accent}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="charts"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              ionName="bar-chart"
              color={color}
              focused={focused}
              bgColor={theme.accentSoft}
              accentDot={theme.accent}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          tabBarIcon: ({ focused }) => <AddButton focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              ionName="receipt-outline"
              color={color}
              focused={focused}
              bgColor={theme.accentSoft}
              accentDot={theme.accent}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              ionName="person"
              color={color}
              focused={focused}
              bgColor={theme.accentSoft}
              accentDot={theme.accent}
            />
          ),
        }}
      />
    </Tabs>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  iconWrap: {
    alignItems: "center",
    gap: 4,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  addWrap: {
    alignItems: "center",
    marginBottom: Platform.OS === "ios" ? 14 : 22,
  },
  addInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 10,
  },
});
