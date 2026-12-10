import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { ShopProvider } from './src/context/ShopContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ShopProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </ShopProvider>
    </GestureHandlerRootView>
  );
}