import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Alert
} from 'react-native';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MessagesScreen() {
  const chats = [
    { id: 'c1', sender: 'Sahakar FPO Admin', text: 'Yes, we can verify the 4,000 kg tomato dispatch by tomorrow.', time: '10:30 AM', unread: true },
    { id: 'c2', sender: 'Ramesh Gowda (Farmer)', text: 'Is the transport vehicle dispatched?', time: 'Yesterday', unread: false },
    { id: 'c3', sender: 'Mandya Union Office', text: 'Interest rates sheet updated for Q2 contract rates.', time: '3 days ago', unread: false },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <Text style={styles.headerSubtitle}>Direct lines to farmers and FPO admins</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.listContainer}>
          {chats.map((chat) => (
            <TouchableOpacity 
              key={chat.id} 
              style={styles.chatCard}
              onPress={() => Alert.alert("Chat", `Opening conversation with ${chat.sender}...`)}
            >
              <View style={styles.avatar}>
                <Ionicons name="chatbubbles" size={20} color="#D97706" />
              </View>
              <View style={styles.chatInfo}>
                <View style={styles.chatTop}>
                  <Text style={styles.senderName}>{chat.sender}</Text>
                  <Text style={styles.chatTime}>{chat.time}</Text>
                </View>
                <Text style={[styles.chatText, chat.unread ? styles.unreadText : null]} numberOfLines={1}>
                  {chat.text}
                </Text>
              </View>
              {chat.unread && <View style={styles.unreadDot} />}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#D97706',
    fontWeight: '700',
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  listContainer: {
    gap: 12,
  },
  chatCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    position: 'relative',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatInfo: {
    flex: 1,
  },
  chatTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  senderName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  chatTime: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  chatText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  unreadText: {
    color: '#111827',
    fontWeight: '700',
  },
  unreadDot: {
    position: 'absolute',
    right: 14,
    bottom: 18,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D97706',
  },
});
