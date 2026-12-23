import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Compass, Home, MessageSquare, Plus, User } from 'lucide-react-native';
import { colors } from '@tiktok/shared';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.text.primary,
        tabBarInactiveTintColor: colors.text.secondary,
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({ color, focused }) => (
            <Home size={22} color={color} strokeWidth={focused ? 2.6 : 1.9} />
          ),
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: 'Khám phá',
          tabBarIcon: ({ color, focused }) => (
            <Compass size={22} color={color} strokeWidth={focused ? 2.6 : 1.9} />
          ),
        }}
      />
      <Tabs.Screen
        name="upload"
        options={{
          title: '',
          tabBarAccessibilityLabel: 'Tải lên',
          tabBarIcon: () => (
            <View style={styles.uploadWrap}>
              <View style={[styles.uploadAccent, styles.uploadLeft]} />
              <View style={[styles.uploadAccent, styles.uploadRight]} />
              <View style={styles.uploadCore}>
                <Plus size={20} color="#000000" strokeWidth={2.8} />
              </View>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="inbox"
        options={{
          title: 'Hộp thư',
          tabBarIcon: ({ color, focused }) => (
            <MessageSquare size={22} color={color} strokeWidth={focused ? 2.6 : 1.9} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Hồ sơ',
          tabBarIcon: ({ color, focused }) => (
            <User size={22} color={color} strokeWidth={focused ? 2.6 : 1.9} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.background.primary,
    borderTopColor: colors.border.light,
    borderTopWidth: 1,
    height: 64,
    paddingBottom: 6,
    paddingTop: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
  },
  uploadWrap: {
    width: 48,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginTop: 6,
  },
  uploadAccent: {
    position: 'absolute',
    width: 44,
    height: 28,
    borderRadius: 8,
  },
  uploadLeft: {
    left: 0,
    backgroundColor: colors.accent.info,
  },
  uploadRight: {
    right: 0,
    backgroundColor: colors.brand.normal,
  },
  uploadCore: {
    width: 42,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.text.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
