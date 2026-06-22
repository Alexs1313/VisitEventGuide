import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {AppShell} from './src/navigation/AppShell';
import {NavigationProvider} from './src/navigation/NavigationContext';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <NavigationProvider>
          <AppShell />
        </NavigationProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
