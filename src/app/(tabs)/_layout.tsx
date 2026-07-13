import { Tabs } from 'expo-router';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme, View, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/AppContext';

export default function TabLayout() {
  const scheme = useColorScheme();
  const themeColors = Colors[scheme === 'unspecified' || !scheme ? 'light' : scheme];
  const insets = useSafeAreaInsets();
  const { userRole } = useApp();
  const isFPO = userRole === 'FPO Admin';
  const isBuyer = userRole === 'Buyer';
  const isVendor = userRole === 'Vendor';
  const isGov = userRole === 'Gov. Officer';
  const isMachinery = userRole === 'Machinery';
  const isInsurance = userRole === 'Insurance';
  const isBank = userRole === 'Bank';

  // Customize active tint colors based on role
  const activeTintColor = isBuyer ? '#D97706' : 
                          isVendor ? '#4F46E5' : 
                          isMachinery ? '#064E3B' : 
                          isInsurance ? '#E11D48' : 
                          isBank ? '#0F766E' : 
                          themeColors.primary;

  const activeIconBg = isBuyer ? '#FEF3C7' : 
                       isVendor ? '#EEF2FF' : 
                       isMachinery ? '#D1FAE5' : 
                       isInsurance ? '#FFE4E6' : 
                       isBank ? '#CCFBF1' : 
                       themeColors.primaryLight;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: activeTintColor,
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
          title: (isFPO || isBuyer || isVendor || isGov || isMachinery || isInsurance || isBank) ? 'Dashboard' : 'Home',
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "home" : "home-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="farmers"
        options={{
          title: isBank ? 'Customers' : 'Farmers',
          href: (isFPO || isBank) ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "people" : "people-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="products"
        options={{
          title: isMachinery ? 'Machinery' : 'Products',
          href: (isVendor || isMachinery) ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "grid" : "grid-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="demands"
        options={{
          title: 'Demands',
          href: isBuyer ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "document-text" : "document-text-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="policies"
        options={{
          title: 'Policies',
          href: isInsurance ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "shield" : "shield-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="claims"
        options={{
          title: 'Claims',
          href: isInsurance ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "clipboard" : "clipboard-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="loans"
        options={{
          title: 'Loans',
          href: isBank ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "card" : "card-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="schemes"
        options={{
          title: 'Schemes',
          href: isGov ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "folder" : "folder-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alerts',
          href: isGov ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "notifications" : "notifications-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          href: (isBuyer || isVendor || isMachinery) ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "cube" : "cube-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
          href: (isBuyer || isVendor || isMachinery) ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "chatbubbles" : "chatbubbles-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="crops"
        options={{
          title: 'Crops',
          href: (isFPO || isBuyer || isVendor || isGov || isMachinery || isInsurance || isBank) ? (null as any) : undefined,
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "leaf" : "leaf-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="market"
        options={{
          title: 'Market',
          href: (isFPO || isBuyer || isVendor || isGov || isMachinery || isInsurance || isBank) ? (null as any) : undefined,
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "cart" : "cart-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          title: 'Reports',
          href: (isFPO || isGov || isInsurance || isBank) ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "document-text" : "document-text-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
          href: (isFPO || isGov || isInsurance || isBank) ? undefined : (null as any),
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "ellipsis-horizontal" : "ellipsis-horizontal-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          href: (isFPO || isGov || isInsurance || isBank) ? (null as any) : undefined,
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 52,
              height: 30,
              borderRadius: 16,
              backgroundColor: focused ? activeIconBg : 'transparent',
            }}>
              <Ionicons name={focused ? "person" : "person-outline"} size={20} color={focused ? activeTintColor : color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
