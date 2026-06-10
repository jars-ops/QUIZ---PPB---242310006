import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { formatRupiah } from '../constants/menu_data';

const CATEGORY_BADGES = {
  indonesia: { label: 'Indonesia', bg: '#EF4444' },
  internasional: { label: 'International', bg: '#3B82F6' },
  minuman: { label: 'Minuman', bg: '#10B981' },
};

export default function MenuCard({ item, cartQty, onAdd, onUpdateQty }) {
  const badge = CATEGORY_BADGES[item.category];

  return (
    <View style={styles.card}>
      {/* Image Area */}
      <View style={styles.imageArea}>
        {item.img ? (
          <Image
            source={item.img}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <Text style={styles.emoji}>{item.emoji}</Text>
        )}
        {badge && (
          <View style={[styles.badge, { backgroundColor: badge.bg }]}>
            <Text style={styles.badgeText}>{badge.label}</Text>
          </View>
        )}
      </View>

      {/* Body */}
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.price}>{formatRupiah(item.price)}</Text>
      </View>

      {/* Bottom Actions */}
      <View style={styles.actions}>
        {cartQty === 0 ? (
          <TouchableOpacity style={styles.addButton} onPress={onAdd} activeOpacity={0.7}>
            <Text style={styles.addButtonIcon}>+</Text>
            <Text style={styles.addButtonText}>Tambah</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyButton}
              onPress={() => onUpdateQty(item.id, -1)}
              activeOpacity={0.7}
            >
              <Text style={styles.qtyButtonText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{cartQty}</Text>
            <TouchableOpacity
              style={styles.qtyButton}
              onPress={() => onUpdateQty(item.id, 1)}
              activeOpacity={0.7}
            >
              <Text style={styles.qtyButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 12,
  },
  imageArea: {
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    position: 'relative',
    height: 180,
  },
  image: {
    width: '90%',
    height: '90%',
  },
  emoji: {
    fontSize: 48,
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  body: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 6,
    flex: 1,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 18,
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0EA5E9',
  },
  actions: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    paddingTop: 6,
  },
  addButton: {
    backgroundColor: '#0EA5E9',
    borderRadius: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  addButtonIcon: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  qtyButton: {
    backgroundColor: '#E0F2FE',
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0EA5E9',
  },
  qtyValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    minWidth: 20,
    textAlign: 'center',
  },
});
