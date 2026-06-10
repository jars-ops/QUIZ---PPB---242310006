import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { formatRupiah, formatDateShort } from '../constants/menu_data';

const STATUS_MAP = {
  diproses: { label: '⏳ Diproses', bg: 'rgba(245, 158, 11, 0.15)', color: '#D97706' },
  selesai: { label: '✅ Selesai', bg: 'rgba(16, 185, 129, 0.15)', color: '#059669' },
  dibatalkan: { label: '❌ Dibatalkan', bg: 'rgba(239, 68, 68, 0.15)', color: '#DC2626' },
};

export default function HistoryCard({ order, onPress }) {
  const status = STATUS_MAP[order.status] || STATUS_MAP.diproses;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.orderId}>{order.id}</Text>
        <Text style={styles.date}>{formatDateShort(order.date)}</Text>
      </View>

      {/* Item Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScroll}
        contentContainerStyle={styles.chipsContainer}
      >
        {order.items.map((item, index) => (
          <View key={index} style={styles.chip}>
            <Text style={styles.chipText}>
              {item.emoji} {item.name} ×{item.qty}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.total}>{formatRupiah(order.total)}</Text>
        <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
          <Text style={[styles.statusText, { color: status.color }]}>
            {status.label}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  orderId: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0EA5E9',
  },
  date: {
    fontSize: 12,
    color: '#94A3B8',
  },
  chipsScroll: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  chipsContainer: {
    gap: 8,
    flexDirection: 'row',
  },
  chip: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  chipText: {
    fontSize: 12,
    color: '#0F172A',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  total: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0EA5E9',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
