import React, { useContext, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SectionList,
} from 'react-native';
import { CartContext } from '../../constants/CartContext';
import { formatRupiah, formatDateShort } from '../../constants/menu_data';

const STATUS_MAP = {
  diproses: { label: '⏳ Diproses', bg: 'rgba(245, 158, 11, 0.15)', color: '#D97706' },
  selesai: { label: '✅ Selesai', bg: 'rgba(16, 185, 129, 0.15)', color: '#059669' },
  dibatalkan: { label: '❌ Dibatalkan', bg: 'rgba(239, 68, 68, 0.15)', color: '#DC2626' },
};

export default function HistoryScreen() {
  const { orders, getTotalOrders, getTotalTransactions, reorder } =
    useContext(CartContext);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  if (orders.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.emptyContent}>
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyTitle}>Belum Ada Pesanan</Text>
            <Text style={styles.emptyMessage}>
              Mulai pesan makanan favorit Anda dari menu
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const totalSpent = getTotalTransactions();
  const totalOrders = getTotalOrders();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalOrders}</Text>
            <Text style={styles.statLabel}>Total Pesanan</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{formatRupiah(totalSpent)}</Text>
            <Text style={styles.statLabel}>Total Transaksi</Text>
          </View>
        </View>

        {/* Orders List */}
        <View style={styles.ordersSection}>
          <Text style={styles.sectionTitle}>Riwayat Pesanan</Text>
          {orders.map((order) => {
            const status = STATUS_MAP[order.status] || STATUS_MAP.diproses;
            const isExpanded = expandedOrderId === order.id;

            return (
              <TouchableOpacity
                key={order.id}
                style={styles.orderCard}
                onPress={() =>
                  setExpandedOrderId(isExpanded ? null : order.id)
                }
                activeOpacity={0.7}
              >
                {/* Order Header */}
                <View style={styles.orderHeader}>
                  <View style={styles.orderInfo}>
                    <Text style={styles.orderId}>{order.id}</Text>
                    <Text style={styles.orderDate}>
                      {formatDateShort(order.date)}
                    </Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
                    <Text style={[styles.statusText, { color: status.color }]}>
                      {status.label}
                    </Text>
                  </View>
                </View>

                {/* Order Items Summary */}
                <View style={styles.orderSummary}>
                  <Text style={styles.itemsText}>
                    {order.items.length} item • {order.totalItems} porsi
                  </Text>
                  <Text style={styles.totalPrice}>
                    {formatRupiah(order.total)}
                  </Text>
                </View>

                {/* Expanded Details */}
                {isExpanded && (
                  <View style={styles.expandedDetails}>
                    <Text style={styles.detailsTitle}>Detail Pesanan</Text>

                    {/* Items List */}
                    <View style={styles.itemsList}>
                      {order.items.map((item, idx) => (
                        <View key={idx} style={styles.itemRow}>
                          <View style={styles.itemInfo}>
                            <Text style={styles.itemName} numberOfLines={1}>
                              {item.name}
                            </Text>
                            <Text style={styles.itemQty}>
                              {item.qty} x {formatRupiah(item.price)}
                            </Text>
                          </View>
                          <Text style={styles.itemSubtotal}>
                            {formatRupiah(item.subtotal)}
                          </Text>
                        </View>
                      ))}
                    </View>

                    {/* Order Calculation */}
                    <View style={styles.calculation}>
                      <View style={styles.calcRow}>
                        <Text style={styles.calcLabel}>Subtotal</Text>
                        <Text style={styles.calcValue}>
                          {formatRupiah(order.subtotal)}
                        </Text>
                      </View>
                      <View style={styles.calcRow}>
                        <Text style={styles.calcLabel}>PPN (11%)</Text>
                        <Text style={styles.calcValue}>
                          {formatRupiah(order.tax)}
                        </Text>
                      </View>
                      <View style={[styles.calcRow, styles.calcRowTotal]}>
                        <Text style={styles.calcLabelTotal}>Total</Text>
                        <Text style={styles.calcValueTotal}>
                          {formatRupiah(order.total)}
                        </Text>
                      </View>
                    </View>

                    {/* Reorder Button */}
                    {order.status === 'selesai' && (
                      <TouchableOpacity
                        style={styles.reorderButton}
                        onPress={() => {
                          reorder(order.id);
                          Alert.alert(
                            'Sukses',
                            'Pesanan ditambahkan ke keranjang'
                          );
                        }}
                        activeOpacity={0.8}
                      >
                        <Text style={styles.reorderButtonText}>
                          Pesan Lagi
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  emptyContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  emptyState: {
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0EA5E9',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '500',
  },
  ordersSection: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 10,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0EA5E9',
    marginBottom: 2,
  },
  orderDate: {
    fontSize: 11,
    color: '#94A3B8',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  orderSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  itemsText: {
    fontSize: 12,
    color: '#475569',
  },
  totalPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0EA5E9',
  },
  expandedDetails: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: '#F8FAFC',
  },
  detailsTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
  },
  itemsList: {
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemInfo: {
    flex: 1,
    marginRight: 8,
  },
  itemName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 2,
  },
  itemQty: {
    fontSize: 11,
    color: '#475569',
  },
  itemSubtotal: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0EA5E9',
  },
  calculation: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  calcRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  calcLabel: {
    fontSize: 11,
    color: '#475569',
  },
  calcValue: {
    fontSize: 11,
    color: '#0F172A',
    fontWeight: '600',
  },
  calcRowTotal: {
    marginTop: 6,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    marginBottom: 0,
  },
  calcLabelTotal: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
  },
  calcValueTotal: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0EA5E9',
  },
  reorderButton: {
    backgroundColor: '#10B981',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  reorderButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
