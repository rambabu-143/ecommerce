import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { products } from '../../utils/index';
import { useApp } from '../../context/AppContext';

const sizes = ['XS', 'S', 'M', 'L', 'XL'];

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, cartCount } = useApp();

  const product = products.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState('M');

  if (!product) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center">
        <Text className="text-gray-500">Product not found.</Text>
      </SafeAreaView>
    );
  }

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert('Added to cart', `${product.title} (${selectedSize}) added to your cart.`, [
      { text: 'Continue Shopping', style: 'cancel' },
      { text: 'View Cart', onPress: () => router.push('/cart') },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <FontAwesome name="arrow-left" size={20} color="#111" />
        </TouchableOpacity>
        <Text className="text-lg font-bold">Product Detail</Text>
        <TouchableOpacity onPress={() => router.push('/cart')} className="p-2">
          <FontAwesome name="shopping-cart" size={20} color="#0f172a" />
          {cartCount > 0 && (
            <View className="absolute -top-1 -right-1 bg-red-500 w-4 h-4 rounded-full items-center justify-center">
              <Text className="text-white text-xs font-bold">{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product image */}
        <Image source={product.image} style={{ width: '100%', height: 380 }} resizeMode="cover" />

        <View className="px-5 pt-5 pb-28">
          {/* Title row */}
          <View className="flex-row justify-between items-start mb-2">
            <View className="flex-1 mr-4">
              <Text className="text-2xl font-bold text-gray-900">{product.title}</Text>
              <Text className="text-sm text-gray-400 mt-1">{product.category}</Text>
            </View>
            <TouchableOpacity onPress={() => toggleWishlist(product.id)} className="p-2">
              <FontAwesome
                name={inWishlist ? 'heart' : 'heart-o'}
                size={26}
                color={inWishlist ? '#b91c1c' : '#9ca3af'}
              />
            </TouchableOpacity>
          </View>

          {/* Price */}
          <Text className="text-3xl font-bold text-gold mb-5">{product.price}</Text>

          {/* Size selector */}
          <Text className="text-base font-semibold text-gray-800 mb-3">Select Size</Text>
          <View className="flex-row gap-3 mb-6">
            {sizes.map((size) => (
              <TouchableOpacity
                key={size}
                onPress={() => setSelectedSize(size)}
                className={`w-11 h-11 rounded-full items-center justify-center border-2 ${
                  selectedSize === size ? 'bg-navy border-navy' : 'border-gray-200'
                }`}
              >
                <Text className={`text-sm font-medium ${selectedSize === size ? 'text-white' : 'text-gray-600'}`}>
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Description */}
          <Text className="text-base font-semibold text-gray-800 mb-2">Description</Text>
          <Text className="text-sm text-gray-500 leading-6">
            Premium quality {product.title.toLowerCase()} crafted for style and comfort.
            Made with high-grade materials to ensure durability and a perfect fit for any occasion.
          </Text>
        </View>
      </ScrollView>

      {/* Add to cart button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white px-5 pb-8 pt-4 border-t border-gray-100">
        <TouchableOpacity
          className="bg-navy py-4 rounded-full"
          onPress={handleAddToCart}
        >
          <Text className="text-white text-center font-bold text-base">Add to Cart — {product.price}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
