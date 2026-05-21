import React, { useState, useRef } from 'react';
import { View, Text, Image, TextInput, ScrollView, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'agent';
  time: string;
}

const initialMessages: Message[] = [
  { id: '1', text: 'Hello welcome to Fashion. How can I help you?', sender: 'agent', time: '08:04 pm' },
  { id: '2', text: 'I need a black Mexican handbag or any Kenyan traditional handbag....', sender: 'user', time: '08:05 pm' },
  { id: '3', text: 'Sure! Let me find something for you 👜', sender: 'agent', time: '08:06 pm' },
];

const now = () => {
  const d = new Date();
  const h = d.getHours() % 12 || 12;
  const m = d.getMinutes().toString().padStart(2, '0');
  const ampm = d.getHours() >= 12 ? 'pm' : 'am';
  return `${h}:${m} ${ampm}`;
};

const ChatScreen = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const sendMessage = () => {
    const text = inputText.trim();
    if (!text) return;
    const newMsg: Message = { id: Date.now().toString(), text, sender: 'user', time: now() };
    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F3F3F3]">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={90}
      >
        {/* Header */}
        <View className="bg-[#0f172a] p-4 flex-row items-center">
          <Image source={require('../../assets/images/three.jpg')} style={{ width: 40, height: 40, borderRadius: 20 }} />
          <View className="ml-4">
            <Text className="text-white font-semibold">Fashion Support</Text>
            <Text className="text-green-300 text-xs">Online</Text>
          </View>
          <TouchableOpacity className="ml-auto">
            <FontAwesome name="ellipsis-v" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          className="flex-1 p-4"
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map((msg) => (
            <View key={msg.id} className="mb-4">
              <View className={`flex-row items-end mb-1 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'agent' && (
                  <Image source={require('../../assets/images/three.jpg')} style={{ width: 32, height: 32, borderRadius: 16, marginRight: 8 }} />
                )}
                <View
                  className={`rounded-2xl px-4 py-3 max-w-xs ${msg.sender === 'user' ? 'bg-[#0f172a]' : 'bg-white'}`}
                  style={{ maxWidth: '75%' }}
                >
                  <Text className={msg.sender === 'user' ? 'text-white' : 'text-gray-800'}>{msg.text}</Text>
                </View>
                {msg.sender === 'user' && (
                  <Image source={require('../../assets/images/two.jpg')} style={{ width: 32, height: 32, borderRadius: 16, marginLeft: 8 }} />
                )}
              </View>
              <Text className={`text-xs text-gray-400 ${msg.sender === 'user' ? 'text-right mr-12' : 'ml-12'}`}>
                {msg.time}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Input */}
        <View className="flex-row items-center p-3 bg-white border-t border-gray-100" style={{ paddingBottom: 90 }}>
          <TextInput
            className="flex-1 bg-gray-100 px-4 py-3 rounded-full mr-2"
            placeholder="Type a message..."
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          <TouchableOpacity
            onPress={sendMessage}
            className="bg-[#0f172a] w-11 h-11 rounded-full items-center justify-center"
          >
            <FontAwesome name="send" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChatScreen;
