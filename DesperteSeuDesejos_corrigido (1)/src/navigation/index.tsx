import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Telas de onboarding
import WelcomeScreen from '../screens/onboarding/WelcomeScreen';
import TopicPreferencesScreen from '../screens/onboarding/TopicPreferencesScreen';
import RegisterLoginScreen from '../screens/onboarding/RegisterLoginScreen';

// Telas principais
import HomeScreen from '../screens/home/HomeScreen';
import FantasyScreen from '../screens/fantasy/FantasyScreen';
import TruthDareScreen from '../screens/truth-dare/TruthDareScreen';
import KamaSutraScreen from '../screens/kama-sutra/KamaSutraScreen';
import PremiumScreen from '../screens/premium/PremiumScreen';

// Telas de teste
import TestScreen from '../screens/test/TestScreen';
import TestReport from '../screens/test/TestReport';

// Contexto
import { useUserPreferences } from '../context/UserPreferencesContext';

// Constantes
import { COLORS } from '../constants/colors';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Navegação principal (tabs)
const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.text.secondary,
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopColor: COLORS.border,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          tabBarLabel: 'Início',
          tabBarIcon: ({ color, size }) => (
            <TabIcon name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen 
        name="Fantasy" 
        component={FantasyScreen} 
        options={{
          tabBarLabel: 'Fantasias',
          tabBarIcon: ({ color, size }) => (
            <TabIcon name="heart" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen 
        name="TruthDare" 
        component={TruthDareScreen} 
        options={{
          tabBarLabel: 'Verdade/Desafio',
          tabBarIcon: ({ color, size }) => (
            <TabIcon name="game-controller" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen 
        name="KamaSutra" 
        component={KamaSutraScreen} 
        options={{
          tabBarLabel: 'Kama Sutra',
          tabBarIcon: ({ color, size }) => (
            <TabIcon name="body" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen 
        name="Premium" 
        component={PremiumScreen} 
        options={{
          tabBarLabel: 'Premium',
          tabBarIcon: ({ color, size }) => (
            <TabIcon name="star" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Componente de ícone para as tabs (placeholder)
const TabIcon = ({ name, color, size }) => {
  // Placeholder para ícones - será substituído por ícones reais
  return null;
};

// Navegação principal
const AppNavigator = () => {
  const { hasCompletedOnboarding } = useUserPreferences();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        {!hasCompletedOnboarding ? (
          // Fluxo de onboarding
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="TopicPreferences" component={TopicPreferencesScreen} />
            <Stack.Screen name="RegisterLogin" component={RegisterLoginScreen} />
          </>
        ) : (
          // Fluxo principal
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="Test" component={TestScreen} />
            <Stack.Screen name="TestReport" component={TestReport} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
