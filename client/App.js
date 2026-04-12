import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './app/HomeScreen';
import MachineDetailScreen from './app/MachineDetailScreen';
import BookMachineScreen from './app/BookMachineScreen';
import ActiveCycleScreen from './app/ActiveCycleScreen';
import ProfileScreen from './app/ProfileScreen';
import SettingsScreen from './app/SettingsScreen';
import EditProfileScreen from './app/EditProfileScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="MachineDetail" component={MachineDetailScreen} />
        <Stack.Screen name="BookMachine" component={BookMachineScreen} />
        <Stack.Screen name="ActiveCycle" component={ActiveCycleScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
