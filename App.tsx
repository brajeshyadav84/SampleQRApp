import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import DashboardScreen from './screens/DashboardScreen';
import QRScannerScreen from './screens/QRScannerScreen';
import DocumentListScreen from './screens/DocumentListScreen';
import PDFViewerScreen from './screens/PDFViewerScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        id={undefined}
        initialRouteName="Dashboard"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2196F3',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Dashboard" 
          component={DashboardScreen}
          options={{ title: 'Dashboard' }}
        />
        <Stack.Screen 
          name="QRScanner" 
          component={QRScannerScreen}
          options={{ title: 'Scan QR Code' }}
        />
        <Stack.Screen 
          name="DocumentList" 
          component={DocumentListScreen}
          options={{ title: 'Documents' }}
        />
        <Stack.Screen 
          name="PDFViewer" 
          component={PDFViewerScreen}
          options={{ title: 'PDF Viewer' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
