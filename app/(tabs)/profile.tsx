import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView, Alert } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface MenuItemProps {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  text: string;
  onPress?: () => void;
  danger?: boolean;
}

const MenuItem = ({ icon, text, onPress, danger = false }: MenuItemProps) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <FontAwesome name={icon} size={22} color={danger ? '#b91c1c' : '#333'} />
    <Text style={[styles.menuText, danger && { color: '#b91c1c' }]}>{text}</Text>
    <FontAwesome name="chevron-right" size={16} color={danger ? '#b91c1c' : '#aaa'} />
  </TouchableOpacity>
);

const ProfileScreen = () => {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out', style: 'destructive', onPress: async () => {
          await AsyncStorage.removeItem('isLoggedIn');
          router.replace('/(auth)/login');
        }
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Avatar */}
      <View style={styles.profileContainer}>
        <View>
          <Image source={require('../../assets/images/three.jpg')} style={styles.profileImage} />
          <TouchableOpacity style={styles.editButton}>
            <FontAwesome name="camera" size={12} color="white" />
          </TouchableOpacity>
        </View>
        <Text style={styles.profileName}>Angie Brekke</Text>
        <Text style={styles.profileEmail}>demo@fashion.com</Text>
      </View>

      {/* Menu */}
      <View style={styles.menu}>
        <MenuItem icon="user" text="Your Profile" />
        <MenuItem icon="credit-card" text="Payment Methods" />
        <MenuItem icon="shopping-bag" text="My Orders" />
        <MenuItem icon="cog" text="Settings" />
        <MenuItem icon="info-circle" text="Help Center" />
        <MenuItem icon="lock" text="Privacy Policy" />
        <MenuItem icon="users" text="Invite Friends" />
        <MenuItem icon="sign-out" text="Log Out" onPress={handleLogout} danger />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  profileContainer: { alignItems: 'center', paddingVertical: 28 },
  profileImage: { width: 88, height: 88, borderRadius: 44 },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#0f172a',
    padding: 6,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#fff',
  },
  profileName: { marginTop: 12, fontSize: 18, fontWeight: 'bold', color: '#111' },
  profileEmail: { marginTop: 2, fontSize: 13, color: '#888' },
  menu: { borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  menuText: { fontSize: 15, marginLeft: 14, flex: 1, color: '#333' },
});

export default ProfileScreen;
