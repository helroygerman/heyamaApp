import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

export function LoadingSpinner({ size = 'large', color = '#2563eb' }: { size?: 'small' | 'large' | number; color?: string }) {
  return (
    <View style={styles.container} accessibilityRole="progressbar" accessibilityLabel="Chargement">
      <ActivityIndicator size={size} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
});
