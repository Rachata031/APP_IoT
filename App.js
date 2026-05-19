import React from 'react';
import { Text } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeStack from './navigation/HomeStack';
import ProfileScreen from './screens/ProfileScreen';
import DetailStack from './navigation/DetailStack';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>

      <Tab.Navigator screenOptions={{ headerShown: false }}>

        <Tab.Screen
          name="HomeTab"
          component={HomeStack}
          options={{
            tabBarLabel: 'หน้าแรก',
            tabBarIcon: () => <Text>🏠</Text>,
          }}
        />

        <Tab.Screen
          name="DetailTab"
          component={DetailStack}
          options={{
            tabBarLabel: 'รายละเอียด',
            tabBarIcon: () => <Text>📃</Text>,
          }}
        />

        <Tab.Screen
          name="ProfileTab"
          component={ProfileScreen}
          options={{
            tabBarLabel: 'ผู้จัดทำ',
            tabBarIcon: () => <Text>😊</Text>,
          }}
        />

      </Tab.Navigator>

    </NavigationContainer>
  );
}