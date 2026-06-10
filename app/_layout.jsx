import React, { useContext } from 'react';
import { Stack } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { AuthContext, AuthProvider } from '../constants/AuthContext';
import { CartProvider } from '../constants/CartContext';

function RootLayout() {
  const { isLoggedIn, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0EA5E9" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {!isLoggedIn ? (
        <Stack.Screen name="auth/login" options={{ animationEnabled: false }} />
      ) : (
        <Stack.Screen name="(tabs)" options={{ animationEnabled: false }} />
      )}
    </Stack>
  );
}

export default function Layout() {
  return (
    <AuthProvider>
      <CartProvider>
        <RootLayout />
      </CartProvider>
    </AuthProvider>
  );
}
