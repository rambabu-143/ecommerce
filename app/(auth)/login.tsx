import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import React, { useState } from 'react';
import { Link, useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DEMO_EMAIL = 'demo@fashion.com';
const DEMO_PASSWORD = 'fashion123';

const SignIn = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = async () => {
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      await AsyncStorage.setItem('isLoggedIn', 'true');
      router.replace('/(tabs)/explore');
    } else {
      Alert.alert('Invalid credentials', `Use the sample credentials below to test:\n\nEmail: ${DEMO_EMAIL}\nPassword: ${DEMO_PASSWORD}`);
    }
  };

  const fillDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
  };

  return (
    <View className="flex-1 justify-center px-8">
      <Text className="text-3xl font-semibold text-center mb-2">Sign In</Text>
      <Text className="text-center text-gray-600 mb-6">Welcome back, you've been missed!</Text>

      {/* Sample credentials hint */}
      <TouchableOpacity
        onPress={fillDemo}
        className="bg-gold-muted border border-gold-border rounded-2xl p-3 mb-6"
      >
        <Text className="text-navy font-semibold text-xs mb-1">Test credentials (tap to fill)</Text>
        <Text className="text-gold text-xs">Email: {DEMO_EMAIL}</Text>
        <Text className="text-gold text-xs">Password: {DEMO_PASSWORD}</Text>
      </TouchableOpacity>

      <TextInput
        className="border border-gray-300 rounded-full px-4 py-3 mb-4"
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        className="border border-gray-300 rounded-full px-4 py-3 mb-4"
        placeholder="Password"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />

      <Link href="/(auth)/new-password" className="text-right text-gold mb-8">Forgot Password?</Link>

      <TouchableOpacity className="bg-navy py-4 rounded-full mb-4" onPress={handleSignIn}>
        <Text className="text-white text-center font-bold">Sign In</Text>
      </TouchableOpacity>

      <Text className="text-center text-gray-600 mb-4">Or sign in with</Text>
      <View className="flex-row justify-center space-x-4 mb-8">
        <View className="bg-gray-200 p-3 rounded-full">
          <FontAwesome name="github" size={24} color="black" />
        </View>
        <View className="bg-gray-200 p-3 rounded-full">
          <FontAwesome name="google" size={24} color="black" />
        </View>
      </View>

      <Text className="text-center text-gray-600">
        Don't have an account?{' '}
        <Link href="/(auth)/signup" className="text-gold underline">Sign Up</Link>
      </Text>
    </View>
  );
};

export default SignIn;
