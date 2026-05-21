import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const LocationAccess = () => {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 justify-center items-center px-8">
        <View className="bg-gold-muted rounded-full p-8 mb-8">
          <FontAwesome name="map-marker" size={64} color="#0f172a" />
        </View>

        <Text className="text-3xl font-bold text-center mb-3">Your Location</Text>
        <Text className="text-base text-gray-500 text-center mb-10">
          Allow Fashion to access your location so we can show you nearby stores and faster delivery options.
        </Text>

        <TouchableOpacity
          className="bg-navy py-4 rounded-full w-full mb-4"
          onPress={() => router.push('/(setup)/enter-location')}
        >
          <Text className="text-white text-center font-bold text-base">Allow Location Access</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/(setup)/enter-location')}>
          <Text className="text-gray-400 text-sm">Enter manually instead</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default LocationAccess;
