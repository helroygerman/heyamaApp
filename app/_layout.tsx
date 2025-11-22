import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { ObjectProvider } from '../context/ObjectContext';
import { COLORS } from '../constants/Config';

export default function Layout() {
  return (
    <ObjectProvider>
      <StatusBar barStyle="dark-content" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.white },
          headerShadowVisible: false,
          headerTitleStyle: { fontWeight: '600', color: COLORS.text },
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Mes Objets' }} />
        <Stack.Screen name="create" options={{ title: 'Nouvel Objet' }} />
        <Stack.Screen 
          name="detail/[id]" 
          options={{ 
            title: '', 
            headerTransparent: true, 
            headerTintColor: '#FFF' 
          }} 
        />
      </Stack>
    </ObjectProvider>
  );
}