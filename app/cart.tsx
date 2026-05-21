import React from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useApp, CartItem } from '../context/AppContext';

export default function CartScreen() {
  const router = useRouter();
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount } = useApp();

  const renderItem = ({ item }: { item: CartItem }) => (
    <View className="flex-row items-center bg-gray-50 rounded-2xl p-3 mb-3">
      <Image source={item.image} style={{ width: 80, height: 80, borderRadius: 12 }} resizeMode="cover" />
      <View className="flex-1 ml-3">
        <Text className="font-bold text-gray-900 text-base">{item.title}</Text>
        <Text className="text-gold font-semibold mt-1">{item.price}</Text>
        {/* Quantity controls */}
        <View className="flex-row items-center mt-2 gap-3">
          <TouchableOpacity
            onPress={() => updateQuantity(item.id, item.quantity - 1)}
            className="bg-gray-200 w-7 h-7 rounded-full items-center justify-center"
          >
            <FontAwesome name="minus" size={10} color="#333" />
          </TouchableOpacity>
          <Text className="font-bold text-gray-800 text-base">{item.quantity}</Text>
          <TouchableOpacity
            onPress={() => updateQuantity(item.id, item.quantity + 1)}
            className="bg-navy w-7 h-7 rounded-full items-center justify-center"
          >
            <FontAwesome name="plus" size={10} color="white" />
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity onPress={() => removeFromCart(item.id)} className="p-2">
        <FontAwesome name="trash-o" size={20} color="#9ca3af" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 border-b border-gray-100">
        <TouchableOpacity onPress={() => router.back()} className="p-2 mr-2">
          <FontAwesome name="arrow-left" size={20} color="#111" />
        </TouchableOpacity>
        <Text className="text-xl font-bold flex-1">My Cart</Text>
        {cartCount > 0 && (
          <Text className="text-gray-400 text-sm">{cartCount} item{cartCount > 1 ? 's' : ''}</Text>
        )}
      </View>

      {cartItems.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8">
          <FontAwesome name="shopping-cart" size={64} color="#e5e7eb" />
          <Text className="text-xl font-bold text-gray-300 mt-4">Your cart is empty</Text>
          <TouchableOpacity
            className="bg-navy py-3 px-8 rounded-full mt-6"
            onPress={() => router.back()}
          >
            <Text className="text-white font-bold">Start Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ padding: 16 }}
          />

          {/* Summary + checkout */}
          <View className="px-5 pb-8 pt-4 border-t border-gray-100 bg-white">
            <View className="flex-row justify-between mb-1">
              <Text className="text-gray-500">Subtotal</Text>
              <Text className="font-semibold">${cartTotal.toFixed(2)}</Text>
            </View>
            <View className="flex-row justify-between mb-4">
              <Text className="text-gray-500">Delivery</Text>
              <Text className="font-semibold text-green-600">Free</Text>
            </View>
            <View className="flex-row justify-between mb-5">
              <Text className="text-lg font-bold">Total</Text>
              <Text className="text-lg font-bold text-gold">${cartTotal.toFixed(2)}</Text>
            </View>
            <TouchableOpacity
              className="bg-navy py-4 rounded-full"
              onPress={() => router.push('/checkout')}
            >
              <Text className="text-white text-center font-bold text-base">Proceed to Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
