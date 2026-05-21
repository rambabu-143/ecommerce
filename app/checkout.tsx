import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const paymentMethods = [
  { id: 'card', label: 'Credit / Debit Card', icon: 'credit-card' as const },
  { id: 'mpesa', label: 'M-Pesa', icon: 'mobile-phone' as const },
  { id: 'cod', label: 'Cash on Delivery', icon: 'money' as const },
];

export default function Checkout() {
  const router = useRouter();
  const { cartItems, cartTotal, clearCart } = useApp();
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('card');

  const handlePlaceOrder = () => {
    if (!address.trim() || !city.trim()) {
      Alert.alert('Missing info', 'Please fill in your delivery address.');
      return;
    }
    Alert.alert(
      'Order Placed! 🎉',
      `Your order of $${cartTotal.toFixed(2)} has been placed successfully. Estimated delivery: 3–5 business days.`,
      [{
        text: 'Continue Shopping',
        onPress: () => {
          clearCart();
          router.replace('/(tabs)/explore');
        },
      }]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-gray-100">
        <TouchableOpacity onPress={() => router.back()} className="p-2 mr-2">
          <FontAwesome name="arrow-left" size={20} color="#111" />
        </TouchableOpacity>
        <Text className="text-xl font-bold">Checkout</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Delivery address */}
        <Text className="text-base font-bold text-gray-900 mb-3">Delivery Address</Text>
        <TextInput
          className="border border-gray-200 rounded-2xl px-4 py-3 mb-3 bg-gray-50"
          placeholder="Street address"
          value={address}
          onChangeText={setAddress}
        />
        <TextInput
          className="border border-gray-200 rounded-2xl px-4 py-3 mb-6 bg-gray-50"
          placeholder="City"
          value={city}
          onChangeText={setCity}
        />

        {/* Payment method */}
        <Text className="text-base font-bold text-gray-900 mb-3">Payment Method</Text>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            onPress={() => setSelectedPayment(method.id)}
            className={`flex-row items-center p-4 rounded-2xl mb-3 border-2 ${
              selectedPayment === method.id ? 'border-navy bg-gold-muted' : 'border-gray-100 bg-gray-50'
            }`}
          >
            <FontAwesome name={method.icon} size={20} color={selectedPayment === method.id ? '#0f172a' : '#9ca3af'} />
            <Text className={`ml-3 font-medium ${selectedPayment === method.id ? 'text-gold' : 'text-gray-600'}`}>
              {method.label}
            </Text>
            {selectedPayment === method.id && (
              <FontAwesome name="check-circle" size={18} color="#0f172a" style={{ marginLeft: 'auto' }} />
            )}
          </TouchableOpacity>
        ))}

        {/* Order summary */}
        <Text className="text-base font-bold text-gray-900 mt-2 mb-3">Order Summary</Text>
        {cartItems.map((item) => (
          <View key={item.id} className="flex-row justify-between mb-2">
            <Text className="text-gray-600">{item.title} × {item.quantity}</Text>
            <Text className="text-gray-800 font-medium">
              ${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}
        <View className="border-t border-gray-100 mt-3 pt-3 flex-row justify-between">
          <Text className="font-bold text-gray-900">Total</Text>
          <Text className="font-bold text-gold text-base">${cartTotal.toFixed(2)}</Text>
        </View>
      </ScrollView>

      {/* Place order button */}
      <View className="px-5 pb-8 pt-4 border-t border-gray-100">
        <TouchableOpacity className="bg-navy py-4 rounded-full" onPress={handlePlaceOrder}>
          <Text className="text-white text-center font-bold text-base">Place Order — ${cartTotal.toFixed(2)}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
