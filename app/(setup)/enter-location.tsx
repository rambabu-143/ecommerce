import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const suggestions = [
  'Nairobi, Kenya',
  'Mombasa, Kenya',
  'Kisumu, Kenya',
  'Nakuru, Kenya',
  'Eldoret, Kenya',
];

const EnterLocation = () => {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const filtered = query.length > 0
    ? suggestions.filter((s) => s.toLowerCase().includes(query.toLowerCase()))
    : suggestions;

  const handleSelect = (location: string) => {
    router.push('/(tabs)/explore');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-6 flex-1">
        <Text className="text-2xl font-bold mb-1">Enter Your Location</Text>
        <Text className="text-gray-500 mb-6">Search for your city or area</Text>

        {/* Search box */}
        <View className="flex-row items-center border border-gray-200 rounded-full px-4 mb-6 bg-gray-50">
          <FontAwesome name="search" size={16} color="#9ca3af" />
          <TextInput
            className="flex-1 py-3 ml-3"
            placeholder="Search location..."
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <FontAwesome name="times-circle" size={16} color="#9ca3af" />
            </TouchableOpacity>
          )}
        </View>

        {/* Suggestions */}
        <FlatList
          data={filtered}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              className="flex-row items-center py-4 border-b border-gray-100"
              onPress={() => handleSelect(item)}
            >
              <FontAwesome name="map-marker" size={16} color="#0f172a" />
              <Text className="ml-3 text-gray-700 text-base">{item}</Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text className="text-gray-400 text-center mt-8">No locations found</Text>
          }
        />
      </View>

      <View className="px-6 pb-8">
        <TouchableOpacity
          className="bg-navy py-4 rounded-full"
          onPress={() => router.push('/(tabs)/explore')}
        >
          <Text className="text-white text-center font-bold">Skip for Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default EnterLocation;
