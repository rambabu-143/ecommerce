import { View, Text, TextInput, TouchableOpacity, SafeAreaView, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileSetup = () => {
  const router = useRouter();
  const [gender, setGender] = useState('');
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleComplete = async () => {
    await AsyncStorage.setItem('isLoggedIn', 'true');
    router.push('/(setup)/location-access');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Complete Your Profile</Text>
      <Text style={styles.subtitle}>This helps us personalise your experience</Text>

      {/* Avatar */}
      <View style={styles.avatarContainer}>
        <View style={styles.avatarCircle}>
          <FontAwesome name="user" size={50} color="#A4A4A4" />
        </View>
        <TouchableOpacity style={styles.cameraBtn}>
          <FontAwesome name="camera" size={14} color="white" />
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        keyboardType="phone-pad"
      />
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={gender}
          onValueChange={(val: string) => setGender(val)}
          style={styles.picker}
        >
          <Picker.Item label="Select Gender" value="" />
          <Picker.Item label="Male" value="male" />
          <Picker.Item label="Female" value="female" />
          <Picker.Item label="Other" value="other" />
        </Picker>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleComplete}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 28, paddingTop: 20 },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', color: '#111', marginBottom: 4 },
  subtitle: { fontSize: 14, textAlign: 'center', color: '#9ca3af', marginBottom: 24 },
  avatarContainer: { alignItems: 'center', marginBottom: 28 },
  avatarCircle: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: '#f3f4f6', justifyContent: 'center', alignItems: 'center',
  },
  cameraBtn: {
    position: 'absolute', bottom: 0, right: '30%',
    backgroundColor: '#0f172a', borderRadius: 999,
    padding: 7, borderWidth: 2, borderColor: '#fff',
  },
  input: {
    borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 999,
    paddingVertical: 13, paddingHorizontal: 18,
    marginBottom: 14, backgroundColor: '#f9fafb', fontSize: 15,
  },
  pickerContainer: {
    borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 16,
    marginBottom: 24, backgroundColor: '#f9fafb', overflow: 'hidden',
  },
  picker: { height: 52 },
  button: {
    backgroundColor: '#0f172a', paddingVertical: 15,
    borderRadius: 999, alignItems: 'center',
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});

export default ProfileSetup;
