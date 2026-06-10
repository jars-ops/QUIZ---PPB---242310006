import React, { useMemo, useState, useContext } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import HeroBanner from '../../components/HeroBanner';
import MenuCard from '../../components/MenuCard';
import CartSummary from '../../components/CartSummary';
import { AuthContext } from '../../constants/AuthContext';
import { CartContext } from '../../constants/CartContext';
import {
  categories,
  formatRupiah,
  getFilteredMenu,
  menuItems,
} from '../../constants/menu_data';

export default function HomeScreen() {
  const { user } = useContext(AuthContext);
  const {
    cartItems,
    addItem,
    updateQty,
    removeItem,
    getSubtotal,
    getTax,
    getGrandTotal,
    getTotalItems,
    checkout,
  } = useContext(CartContext);

  const [selectedCategory, setSelectedCategory] = useState('semua');

  const filteredMenu = useMemo(
    () => getFilteredMenu(selectedCategory),
    [selectedCategory]
  );

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getGrandTotal();
  const totalItems = getTotalItems();

  const handleCheckout = () => {
    if (totalItems === 0) {
      Alert.alert('Keranjang Kosong', 'Silakan pilih menu terlebih dahulu');
      return;
    }

    const order = checkout();
    Alert.alert(
      'Pesanan Berhasil',
      `Pesanan Anda telah diterima.\nID: ${order.id}\nTotal: ${formatRupiah(order.total)}`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Selamat Datang 👋</Text>
            <Text style={styles.username}>{user?.name || 'Pengguna'}</Text>
          </View>
        </View>

        <HeroBanner />

        {/* Category Filter */}
        <View style={styles.filterRow}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.key}
              style={[
                styles.filterButton,
                selectedCategory === category.key && styles.filterButtonActive,
              ]}
              onPress={() => setSelectedCategory(category.key)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedCategory === category.key && styles.filterTextActive,
                ]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Menu Items */}
        <View style={styles.menuList}>
          {filteredMenu.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              cartQty={cartItems.find((ci) => ci.id === item.id)?.qty ?? 0}
              onAdd={() => addItem(item)}
              onUpdateQty={(id, delta) => updateQty(id, delta)}
            />
          ))}
        </View>

        {/* Cart Summary */}
        {totalItems > 0 && (
          <CartSummary
            subtotal={subtotal}
            tax={tax}
            total={total}
            totalItems={totalItems}
          />
        )}

        {/* Checkout Button */}
        {totalItems > 0 && (
          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={handleCheckout}
            activeOpacity={0.8}
          >
            <Text style={styles.checkoutButtonText}>Pesan Sekarang</Text>
            <Text style={styles.checkoutButtonSubtext}>
              {totalItems} item - {formatRupiah(total)}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 2,
  },
  username: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: '#E2E8F0',
    marginRight: 8,
    marginBottom: 8,
  },
  filterButtonActive: {
    backgroundColor: '#0EA5E9',
  },
  filterText: {
    color: '#0F172A',
    fontSize: 12,
    fontWeight: '700',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  menuList: {
    marginBottom: 24,
  },
  checkoutButton: {
    backgroundColor: '#0EA5E9',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  checkoutButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  checkoutButtonSubtext: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
});
