import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HeroBanner() {
  return (
    <View style={styles.container}>
      {/* Badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>🔥 PROMO HARI INI</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>Diskon 20% untuk Semua Minuman!</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>Berlaku hingga pukul 14:00</Text>

      {/* Big Emoji */}
      <Text style={styles.bigEmoji}>🥤</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 24,
    padding: 24,
    backgroundColor: '#0EA5E9',
    overflow: 'hidden',
    position: 'relative',
    // Gradient approximation via background
    // For true gradient, use expo-linear-gradient
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
    marginBottom: 6,
    maxWidth: '75%',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    lineHeight: 20,
  },
  bigEmoji: {
    position: 'absolute',
    bottom: 12,
    right: 16,
    fontSize: 48,
  },
});
