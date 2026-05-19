import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import ProfileScreen from '../screens/ProfileScreen';

import next1 from '../screens/next1';
import next2 from '../screens/next2';
import next3 from '../screens/next3';
import next4 from '../screens/next4';
import next5 from '../screens/next5';

const Stack = createStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator>

      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'หน้าแรก' }}
      />

      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: 'รายละเอียด' }}
      />

      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'ผู้จัดทำ' }}
      />

      <Stack.Screen name="next1" component={next1} options={{ title: 'ESP32' }} />
      <Stack.Screen name="next2" component={next2} options={{ title: 'Relay Module' }}/>
      <Stack.Screen name="next3" component={next3} options={{ title: 'Temperature Sensor' }}/>
      <Stack.Screen name="next4" component={next4} options={{ title: 'LCD Display' }}/>
      <Stack.Screen name="next5" component={next5} options={{ title: 'LDR Sensor' }}/>

    </Stack.Navigator>
  );
}