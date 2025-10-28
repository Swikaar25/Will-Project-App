// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import { TransitionPresets, CardStyleInterpolators } from '@react-navigation/stack';

// Screens
import SplashScreen from './screens/SplashScreen';
import CourseListScreen from './screens/CourseListScreen';
import CourseDetailScreen from './screens/CourseDetailScreen';
import CalculatorScreen from './screens/CalculatorScreeb';
import ContactScreen from './screens/ContactScreen';
import SignUpScreen from './screens/SignUpScreen';
import CongratulationsScreen from './screens/CongratulationsScreen';

export type RootStackParamList = {
  Splash: undefined;
  MainTabs: undefined;
  CourseDetail: { id: string; title: string };
  SignUp: undefined;
  Congratulations: undefined; // Add this line
  Fees: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Home"
        component={CourseListScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Fees"
        component={CalculatorScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="cart-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Contact"
        component={ContactScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="call-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen
          name="SignUp"
          component={SignUpScreen}
          options={{
            cardStyle: { backgroundColor: '#f5f5f5' },
          }}
        />
        <Stack.Screen
          name="Congratulations"
          component={CongratulationsScreen}
          options={{
            cardStyle: { backgroundColor: '#ff6f00' },
            presentation: 'transparentModal',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}