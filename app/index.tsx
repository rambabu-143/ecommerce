import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Index() {
  const [destination, setDestination] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
      const seenOnboarding = await AsyncStorage.getItem('seenOnboarding');

      if (isLoggedIn === 'true') {
        setDestination('/(tabs)/explore');
      } else if (seenOnboarding === 'true') {
        setDestination('/(auth)/login');
      } else {
        setDestination('/(onboarding)/onboarding');
      }
    })();
  }, []);

  if (!destination) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0f172a" />
      </View>
    );
  }

  return <Redirect href={destination as any} />;
}
