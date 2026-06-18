import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {AppShell} from './src/navigation/AppShell';
import {NavigationProvider} from './src/navigation/NavigationContext';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <NavigationProvider>
        <AppShell />
      </NavigationProvider>
    </SafeAreaProvider>
  );
}

export default App;
