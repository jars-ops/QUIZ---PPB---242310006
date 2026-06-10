import React, { useContext } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { AuthContext } from '../../constants/AuthContext';
import { CartContext } from '../../constants/CartContext';

export default function ProfileScreen() {
  const { user, logout, getGreeting } = useContext(AuthContext);
  const { getTotalOrders, getTotalTransactions, clearAllData } =
    useContext(CartContext);

  const handleLogout = () => {
    Alert.alert(
      'Konfirmasi Logout',
      'Apakah Anda yakin ingin keluar?',
      [
        { text: 'Batal', onPress: () => {}, style: 'cancel' },
        {
          text: 'Logout',
          onPress: async () => {
            await logout();
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleClearAllData = () => {
    Alert.alert(
      'Hapus Semua Data',
      'Tindakan ini akan menghapus semua riwayat pesanan dan keranjang. Apakah Anda yakin?',
      [
        { text: 'Batal', onPress: () => {}, style: 'cancel' },
        {
          text: 'Hapus',
          onPress: async () => {
            await clearAllData();
            Alert.alert('Sukses', 'Semua data berhasil dihapus');
          },
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatar}>👤</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.userName}>{user?.name || 'Pengguna'}</Text>
            <Text style={styles.userUsername}>@{user?.username}</Text>
          </View>
        </View>

        {/* Statistics Section */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Statistik</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statIcon}>📦</Text>
              <Text style={styles.statNumber}>{getTotalOrders()}</Text>
              <Text style={styles.statText}>Total Pesanan</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statIcon}>💰</Text>
              <Text style={styles.statNumber}>
                {getTotalTransactions() > 999999
                  ? (getTotalTransactions() / 1000000).toFixed(1) + 'M'
                  : (getTotalTransactions() / 1000).toFixed(0) + 'K'}
              </Text>
              <Text style={styles.statText}>Total Belanja</Text>
            </View>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>
          <View style={styles.aboutCard}>
            <Text style={styles.aboutTitle}>Jars Kitchen 1.0</Text>
            <Text style={styles.aboutDescription}>
              Aplikasi mobile pemesanan makanan untuk kantin dengan fitur lengkap autentikasi,
              daftar menu, perhitungan total otomatis, dan riwayat transaksi.
            </Text>
          </View>
        </View>

        {/* Features Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fitur Utama</Text>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🔐</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Autentikasi Pengguna</Text>
              <Text style={styles.featureDesc}>Login dengan username dan password</Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🍽️</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Daftar Menu Lengkap</Text>
              <Text style={styles.featureDesc}>
                35+ menu makanan & minuman dari berbagai kategori
              </Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🧮</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Perhitungan Otomatis</Text>
              <Text style={styles.featureDesc}>
                Total harga dengan pajak (PPN 11%) dihitung secara real-time
              </Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📊</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Riwayat & Transaksi</Text>
              <Text style={styles.featureDesc}>
                Lihat semua pesanan dan total belanja Anda
              </Text>
            </View>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pengaturan</Text>
          <TouchableOpacity
            style={styles.settingItem}
            onPress={handleClearAllData}
            activeOpacity={0.7}
          >
            <Text style={styles.settingIcon}>🗑️</Text>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Hapus Semua Data</Text>
              <Text style={styles.settingDesc}>Menghapus riwayat dan keranjang</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Text style={styles.logoutButtonIcon}>🚪</Text>
          <Text style={styles.logoutButtonText}>Keluar Akun</Text>
        </TouchableOpacity>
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
    paddingTop: 16,
    paddingBottom: 32,
  },
  userCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatar: {
    fontSize: 32,
  },
  userInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: 12,
    color: '#475569',
    marginBottom: 2,
  },
  userName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 2,
  },
  userUsername: {
    fontSize: 12,
    color: '#94A3B8',
  },
  statsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0EA5E9',
    marginBottom: 4,
  },
  statText: {
    fontSize: 11,
    color: '#475569',
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  aboutCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  aboutTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  aboutDescription: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 18,
  },
  featureItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  featureIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: 11,
    color: '#475569',
    lineHeight: 16,
  },
  settingItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  settingDesc: {
    fontSize: 11,
    color: '#475569',
  },
  settingArrow: {
    fontSize: 20,
    color: '#94A3B8',
  },
  logoutButton: {
    backgroundColor: '#EF4444',
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  logoutButtonIcon: {
    fontSize: 18,
  },
  logoutButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
