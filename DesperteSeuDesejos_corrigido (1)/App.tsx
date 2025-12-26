import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { COLORS } from './src/constants/colors';
import AppNavigator from './src/navigation';
import { UserPreferencesProvider } from './src/context/UserPreferencesContext';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <UserPreferencesProvider>
        <AppNavigator />
      </UserPreferencesProvider>
    </SafeAreaView>
  );
};

export default App;
