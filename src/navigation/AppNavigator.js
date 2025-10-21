import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';

// Import Screens
import LoginScreen from '../screens/AuthScreens/LoginScreen.js';
import RegisterScreen from '../screens/AuthScreens/RegisterScreen';
import ForgotPasswordScreen from '../screens/AuthScreens/ForgotPasswordScreen';
import DashboardScreen from '../screens/MainScreens/DashboardScreen';
import CourseListScreen from '../screens/MainScreens/CourseListScreen';
import ProfileScreen from '../screens/ProfileScreens/ProfileScreen';
import DiscussionForumScreen from '../screens/CommunityScreens/DiscussionForumScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const COLORS = {
  primary: '#3498db',
  secondary: '#2ecc71',
  background: '#f7f9fc',
  text: '#2c3e50',
  inactive: '#95a5a6'
};

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Dashboard':
              iconName = 'home';
              break;
            case 'Courses':
              iconName = 'book-open';
              break;
            case 'Community':
              iconName = 'users';
              break;
            case 'Profile':
              iconName = 'user';
              break;
          }
          return (
            <Feather 
              name={iconName} 
              size={size} 
              color={focused ? COLORS.primary : COLORS.inactive} 
            />
          );
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Courses" component={CourseListScreen} />
      <Tab.Screen name="Community" component={DiscussionForumScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen 
          name="Main" 
          component={MainTabNavigator} 
          options={{ headerShown: false }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;