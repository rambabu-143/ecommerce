import React from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Link } from 'expo-router';

const WelcomeScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Image collage — capped height so buttons always stay visible */}
        <View style={{ height: 360 }} className="flex-row justify-center items-center mt-10 px-4">
          <Image
            source={require("../../assets/images/one.jpg")}
            style={{ width: 144, height: 288, borderRadius: 24, transform: [{ rotate: "-10deg" }] }}
            resizeMode="cover"
          />
          <View style={{ gap: 16, marginLeft: 16 }}>
            <Image
              source={require("../../assets/images/two.jpg")}
              style={{ width: 96, height: 160, borderRadius: 999, transform: [{ rotate: "10deg" }] }}
              resizeMode="cover"
            />
            <Image
              source={require("../../assets/images/three.jpg")}
              style={{ width: 96, height: 160, borderRadius: 999 }}
              resizeMode="cover"
            />
          </View>
        </View>

        {/* Text + buttons */}
        <View className="flex-1 items-center px-6 pt-8 pb-12">
          <Text className="text-4xl font-bold text-center mb-3">
            The <Text className="text-gold">Fashion App</Text>{' '}
            That Makes You Look Your Best
          </Text>
          <Text className="text-base text-center text-gray-500 mb-8">
            Unleash your inner style icon with curated fashion looks, personalized just for you.
          </Text>

          <Link href="/(auth)/signup" asChild>
            <TouchableOpacity
              className="bg-navy py-4 rounded-full mb-4"
              style={{ width: '85%' }}
            >
              <Text className="text-white text-lg font-bold text-center">
                Let's Get Started
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/(auth)/login" asChild>
            <TouchableOpacity>
              <Text className="text-black text-base text-center">
                Already have an account?{' '}
                <Text className="text-gold underline">Sign in</Text>
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WelcomeScreen;
