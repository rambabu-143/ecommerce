import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';

const NewPassword = () => {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const handleCreate = () => {
    if (!password || !confirm) {
      Alert.alert('Missing fields', 'Please fill in both fields.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Mismatch', 'Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Too short', 'Password must be at least 6 characters.');
      return;
    }
    Alert.alert('Success', 'Password updated! Please sign in.', [
      { text: 'OK', onPress: () => router.replace('/(auth)/login') },
    ]);
  };

  return (
    <View className="flex-1 justify-center px-8">
      <Text className="text-3xl font-semibold text-center mb-2">New Password</Text>
      <Text className="text-center text-gray-600 mb-8">Please enter your new password below</Text>

      <TextInput
        className="border border-gray-300 rounded-full px-4 py-3 mb-4"
        placeholder="New Password"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        className="border border-gray-300 rounded-full px-4 py-3 mb-8"
        placeholder="Confirm Password"
        secureTextEntry={true}
        value={confirm}
        onChangeText={setConfirm}
      />

      <TouchableOpacity className="bg-navy py-4 rounded-full" onPress={handleCreate}>
        <Text className="text-white text-center font-bold">Create New Password</Text>
      </TouchableOpacity>
    </View>
  );
};

export default NewPassword;
