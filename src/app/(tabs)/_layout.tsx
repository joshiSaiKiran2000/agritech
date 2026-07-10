import { Tabs } from 'expo-router';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme, View, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const scheme = useColorScheme();
  const themeColors = Colors[scheme === 'unspecified' || !scheme ? 'light' : scheme];
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: themeColors.primary,
        tabBarInactiveTintColor: themeColors.textSecondary,
        tabBarButton: (props) => (
          <Pressable
            {...props}
            android_ripple={null}
          />
        ),
        tabBarStyle: {
          backgroundColor: themeColors.card,
          borderTopWidth: 1,
          borderTopColor: themeColors.border,
          elevation: 8,
          shadowColor: '#000',
          shadowOpacity: 0.05,
          shadowOffset: { width: 0, height: -2 },
          shadowRadius: 10,
          height: 68 + Math.max(insets.bottom, 8),
          paddingBottom: Math.max(insets.bottom, 8) + 10,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? themeColors.primaryLight : 'transparent',
            }}>
              <Ionicons name={focused ? "home" : "home-outline"} size={20} color={focused ? themeColors.primary : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="crops"
        options={{
          title: 'Crops',
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? themeColors.primaryLight : 'transparent',
            }}>
              <Ionicons name={focused ? "leaf" : "leaf-outline"} size={20} color={focused ? themeColors.primary : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="market"
        options={{
          title: 'Market',
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? themeColors.primaryLight : 'transparent',
            }}>
              <Ionicons name={focused ? "cart" : "cart-outline"} size={20} color={focused ? themeColors.primary : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? themeColors.primaryLight : 'transparent',
            }}>
              <Ionicons name={focused ? "person" : "person-outline"} size={20} color={focused ? themeColors.primary : color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
