// ============================================
// CartContext.js — Cart & Order History State
// ============================================

import React, { createContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { generateOrderId } from './menu_data';

export const CartContext = createContext();

const CART_KEY = 'jk_cart';
const ORDERS_KEY = 'jk_orders';
const TAX_RATE = 0.11; // PPN 11%

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);

  // Load cart & orders from storage on mount
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const cartData = await AsyncStorage.getItem(CART_KEY);
      const ordersData = await AsyncStorage.getItem(ORDERS_KEY);
      if (cartData) setCartItems(JSON.parse(cartData));
      if (ordersData) setOrders(JSON.parse(ordersData));
    } catch (error) {
      console.log('Load data error:', error);
    }
  }

  // Persist cart to AsyncStorage
  async function saveCart(items) {
    try {
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (error) {
      console.log('Save cart error:', error);
    }
  }

  // Persist orders to AsyncStorage
  async function saveOrders(orderList) {
    try {
      await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orderList));
    } catch (error) {
      console.log('Save orders error:', error);
    }
  }

  // ---- CART OPERATIONS ----

  function addItem(menuItem) {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === menuItem.id);
      let updated;
      if (existing) {
        updated = prev.map(i => i.id === menuItem.id ? { ...i, qty: i.qty + 1 } : i);
      } else {
        updated = [...prev, {
          id: menuItem.id,
          name: menuItem.name,
          price: menuItem.price,
          emoji: menuItem.emoji,
          category: menuItem.category,
          qty: 1,
        }];
      }
      saveCart(updated);
      return updated;
    });
  }

  function updateQty(itemId, delta) {
    setCartItems(prev => {
      const item = prev.find(i => i.id === itemId);
      if (!item) return prev;

      const newQty = item.qty + delta;
      let updated;
      if (newQty <= 0) {
        updated = prev.filter(i => i.id !== itemId);
      } else {
        updated = prev.map(i => i.id === itemId ? { ...i, qty: newQty } : i);
      }
      saveCart(updated);
      return updated;
    });
  }

  function removeItem(itemId) {
    setCartItems(prev => {
      const updated = prev.filter(i => i.id !== itemId);
      saveCart(updated);
      return updated;
    });
  }

  function clearCart() {
    setCartItems([]);
    saveCart([]);
  }

  // ---- COMPUTED VALUES ----

  const getTotalItems = useCallback(() => {
    return cartItems.reduce((sum, item) => sum + item.qty, 0);
  }, [cartItems]);

  const getSubtotal = useCallback(() => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  }, [cartItems]);

  const getTax = useCallback(() => {
    return Math.round(getSubtotal() * TAX_RATE);
  }, [getSubtotal]);

  const getGrandTotal = useCallback(() => {
    return getSubtotal() + getTax();
  }, [getSubtotal, getTax]);

  const getItemQty = useCallback((itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    return item ? item.qty : 0;
  }, [cartItems]);

  // ---- ORDER OPERATIONS ----

  function checkout() {
    if (cartItems.length === 0) return null;

    const order = {
      id: generateOrderId(),
      items: cartItems.map(i => ({
        id: i.id,
        name: i.name,
        price: i.price,
        emoji: i.emoji,
        qty: i.qty,
        subtotal: i.price * i.qty,
      })),
      subtotal: getSubtotal(),
      tax: getTax(),
      total: getGrandTotal(),
      totalItems: getTotalItems(),
      date: new Date().toISOString(),
      status: 'diproses',
    };

    const updatedOrders = [order, ...orders];
    setOrders(updatedOrders);
    saveOrders(updatedOrders);

    // Clear cart
    clearCart();

    return order;
  }

  function updateOrderStatus(orderId, status) {
    setOrders(prev => {
      const updated = prev.map(o => o.id === orderId ? { ...o, status } : o);
      saveOrders(updated);
      return updated;
    });
  }

  function reorder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    setCartItems(prev => {
      let updated = [...prev];
      order.items.forEach(item => {
        const existing = updated.find(i => i.id === item.id);
        if (existing) {
          updated = updated.map(i => i.id === item.id ? { ...i, qty: i.qty + item.qty } : i);
        } else {
          updated.push({
            id: item.id,
            name: item.name,
            price: item.price,
            emoji: item.emoji,
            qty: item.qty,
          });
        }
      });
      saveCart(updated);
      return updated;
    });
  }

  function getTotalOrders() {
    return orders.length;
  }

  function getTotalTransactions() {
    return orders
      .filter(o => o.status !== 'dibatalkan')
      .reduce((sum, o) => sum + o.total, 0);
  }

  async function clearAllData() {
    setCartItems([]);
    setOrders([]);
    await AsyncStorage.removeItem(CART_KEY);
    await AsyncStorage.removeItem(ORDERS_KEY);
  }

  return (
    <CartContext.Provider value={{
      // Cart
      cartItems,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      getItemQty,
      // Computed
      getTotalItems,
      getSubtotal,
      getTax,
      getGrandTotal,
      // Orders
      orders,
      checkout,
      updateOrderStatus,
      reorder,
      getTotalOrders,
      getTotalTransactions,
      clearAllData,
    }}>
      {children}
    </CartContext.Provider>
  );
}
