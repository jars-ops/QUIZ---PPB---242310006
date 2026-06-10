import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatRupiah } from '../constants/menu_data';

export default function CartSummary({ subtotal, tax, total, totalItems }) {
  return (
    <View style={styles.card}>
      {/* Subtotal */}
      <View style={styles.row}>
        <Text style={styles.label}>Subtotal ({totalItems} item)</Text>
        <Text style={styles.value}>{formatRupiah(subtotal)}</Text>
      </View>

      {/* Tax */}
      <View style={styles.row}>
        <Text style={styles.label}>PPN (11%)</Text>
        <Text style={styles.value}>{formatRupiah(tax)}</Text>
      </View>

      {/* Dashed Separator */}
      <View style={styles.separator} />

      {/* Total */}
      <View style={styles.row}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{formatRupiah(total)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: '#475569',
  },
  value: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '500',
  },
  separator: {
    borderBottomWidth: 1.5,
    borderBottomColor: '#CBD5E1',
    borderStyle: 'dashed',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0EA5E9',
  },
});
