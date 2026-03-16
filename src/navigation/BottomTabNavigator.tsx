import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/HomeScreen';
import { DeliveriesScreen } from '../screens/DeliveriesScreen';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Home, Package, Plus } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');
const CELL_SIZE = 22;

const EmptyScreen = () => <View style={{ flex: 1, backgroundColor: '#1E1E1E' }} />;

// Grid pattern component
function GridBackground() {
  const cols = Math.ceil(width / CELL_SIZE) + 1;
  const rows = 6; // enough to fill the tab bar area height
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: rows }).map((_, r) => (
        <View key={r} style={{ flexDirection: 'row', height: CELL_SIZE }}>
          {Array.from({ length: cols }).map((_, c) => (
            <View
              key={c}
              style={{
                width: CELL_SIZE,
                height: CELL_SIZE,
                borderRightWidth: 1,
                borderBottomWidth: 1,
                borderColor: 'rgba(255,255,255,0.07)',
              }}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

function CustomTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();

  const focusedRoute = state.routes[state.index];
  const { options } = descriptors[focusedRoute.key];

  if (options.tabBarStyle?.display === 'none') {
    return null;
  }

  const goTo = (name: string, key: string, index: number) => {
    if (name === 'Add') {
      navigation.navigate('WithdrawSend');
      return;
    }
    const isFocused = state.index === index;
    const event = navigation.emit({
      type: 'tabPress',
      target: key,
      canPreventDefault: true,
    });
    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate(name);
    }
  };

  return (
    <View style={[styles.outerShell, { paddingBottom: insets.bottom || 14, borderTopLeftRadius: 20, borderTopRightRadius: 20 }]}>
      {/* Grid squares */}
      <GridBackground />

      {/* Floating gradient pill */}
      <LinearGradient
        colors={['#321F89', '#100A2C']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.pill}
      >
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const isCenter = route.name === 'Add';
          const isDeliveries = route.name === 'Deliveries';
          const color = isFocused ? '#fff' : 'rgba(255,255,255,0.5)';

          if (isCenter) {
            return (
              <View key={route.key} style={styles.centerWrapper}>
                <TouchableOpacity
                  style={styles.centerBtn}
                  onPress={() => goTo(route.name, route.key, index)}
                  activeOpacity={0.8}
                >
                  <Plus color="rgba(255,255,255,0.7)" size={22} />
                </TouchableOpacity>
              </View>
            );
          }

          return (
            <TouchableOpacity
              key={route.key}
              style={styles.tabItem}
              onPress={() => goTo(route.name, route.key, index)}
              activeOpacity={0.8}
            >
              <View>
                {isDeliveries ? (
                  <Package color={color} size={24} />
                ) : (
                  <Home color={color} size={24} />
                )}
                {isDeliveries && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>0</Text>
                  </View>
                )}
              </View>
              <Text style={[styles.tabLabel, { color }]}>{route.name}</Text>
            </TouchableOpacity>
          );
        })}
      </LinearGradient>
    </View>
  );
}

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Add" component={EmptyScreen} />
      <Tab.Screen 
        name="Deliveries" 
        component={DeliveriesScreen}
        options={{ tabBarStyle: { display: 'none' } }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  outerShell: {
    backgroundColor: '#1E1E1E',
    paddingHorizontal: 16,
    paddingTop: 12,
    overflow: 'hidden',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 28,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  centerWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerBtn: {
    width: 52,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -8,
    backgroundColor: '#ef4444',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: '#1E1E1E',
  },
  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '700',
  },
});
