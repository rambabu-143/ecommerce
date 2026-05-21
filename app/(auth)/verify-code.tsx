import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';

const DEMO_CODE = '1234';
const CODE_LENGTH = 4;

const VerifyCode: React.FC = () => {
  const router = useRouter();
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(''));
  const [resendTime, setResendTime] = useState<number>(60);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (resendTime <= 0) return;
    const interval = setInterval(() => {
      setResendTime((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [resendTime]);

  const handleCodeChange = (index: number, value: string) => {
    const updatedCode = [...code];
    updatedCode[index] = value;
    setCode(updatedCode);
    // Auto-advance to next box
    if (value && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    // Go back on backspace if current box is empty
    if (key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (code.join('') === DEMO_CODE) {
      router.push('/(tabs)/explore');
    } else {
      Alert.alert('Invalid Code', `Use the test code: ${DEMO_CODE}`);
    }
  };

  const handleResendCode = () => {
    if (resendTime === 0) {
      setResendTime(60);
      Alert.alert('Code Resent', 'A new code has been sent to your email.');
    }
  };

  return (
    <View className="flex-1 justify-center px-8">
      <Text className="text-3xl font-semibold text-center mb-2">Verify Code</Text>
      <Text className="text-center text-gray-600 mb-4">
        Please enter the code sent to your email
      </Text>

      {/* Test hint */}
      <View className="bg-gold-muted border border-gold-border rounded-2xl p-3 mb-6">
        <Text className="text-navy font-semibold text-xs mb-1">Test OTP</Text>
        <Text className="text-gold text-xs">Enter: {DEMO_CODE}</Text>
      </View>

      <View className="flex-row justify-center space-x-4 mb-8">
        {code.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => { inputRefs.current[index] = ref; }}
            className="border border-gray-300 rounded-2xl w-14 h-14 text-center text-2xl"
            maxLength={1}
            keyboardType="numeric"
            onChangeText={(value) => handleCodeChange(index, value)}
            onKeyPress={({ nativeEvent }) => handleKeyPress(index, nativeEvent.key)}
            value={digit}
          />
        ))}
      </View>

      <TouchableOpacity className="mb-8" onPress={handleResendCode} disabled={resendTime > 0}>
        {resendTime === 0 ? (
          <Text className="text-gold text-center">Didn't receive OTP? Resend Code</Text>
        ) : (
          <Text className="text-gray-400 text-center">Resend Code in {resendTime}s</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity className="bg-navy py-4 rounded-full" onPress={handleVerify}>
        <Text className="text-white text-center font-bold">Verify</Text>
      </TouchableOpacity>
    </View>
  );
};

export default VerifyCode;
