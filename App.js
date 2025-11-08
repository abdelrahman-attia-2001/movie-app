// App.js (الإصدار النهائي والكامل)

import 'react-native-gesture-handler'; // <--- أضف هذا السطر هنا!

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// استيراد الشاشات
import Home from './app/screens/Home';
import Details from './app/screens/Details';
import SearchScreen from './app/screens/SearchScreen'; 

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1a1a1a', 
            borderBottomWidth: 0,
            elevation: 0,
          },
          headerTintColor: '#FFD700', 
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={Home} 
          options={{ title: 'Movie Browser' }} 
        />
        <Stack.Screen 
          name="Search" 
          component={SearchScreen} 
          options={{ title: 'Search Movies' }} 
        />
        <Stack.Screen 
          name="Details" 
          component={Details} 
          options={{ title: 'Movie Details' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}