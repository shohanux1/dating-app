import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { useColorScheme } from '../../hooks/useColorScheme';

// Mock conversations data
const mockConversations = [
  {
    id: 1,
    name: 'Sarah',
    age: 25,
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200',
    lastMessage: 'Hey! How are you doing?',
    timestamp: '2m ago',
    unreadCount: 2,
    isOnline: true,
  },
  {
    id: 2,
    name: 'Emma',
    age: 28,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    lastMessage: 'That sounds great!',
    timestamp: '1h ago',
    unreadCount: 0,
    isOnline: false,
  },
  {
    id: 3,
    name: 'Jessica',
    age: 26,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
    lastMessage: 'Would you like to grab coffee?',
    timestamp: '3h ago',
    unreadCount: 1,
    isOnline: true,
  },
];

export default function MessagesScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const renderConversation = ({ item }: { item: any }) => (
    <TouchableOpacity style={[styles.conversationItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.conversationImageContainer}>
        <Image source={{ uri: item.image }} style={styles.conversationImage} />
        {item.isOnline && (
          <View style={[styles.onlineIndicator, { backgroundColor: colors.success }]} />
        )}
      </View>
      
      <View style={styles.conversationInfo}>
        <View style={styles.conversationHeader}>
          <Text style={[styles.conversationName, { color: colors.text }]}>
            {item.name}, {item.age}
          </Text>
          <Text style={[styles.conversationTimestamp, { color: colors.textSecondary }]}>
            {item.timestamp}
          </Text>
        </View>
        
        <View style={styles.conversationFooter}>
          <Text style={[styles.conversationMessage, { color: colors.textSecondary }]} numberOfLines={1}>
            {item.lastMessage}
          </Text>
          
          {item.unreadCount > 0 && (
            <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
              <Text style={[styles.unreadCount, { color: colors.textInverse }]}>
                {item.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Messages
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {mockConversations.length} conversations
        </Text>
      </View>

      {/* Conversations List */}
      <FlatList
        data={mockConversations}
        renderItem={renderConversation}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  
  subtitle: {
    fontSize: 16,
  },
  
  listContainer: {
    paddingHorizontal: 20,
  },
  
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  
  conversationImageContainer: {
    position: 'relative',
    marginRight: 16,
  },
  
  conversationImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'white',
  },
  
  conversationInfo: {
    flex: 1,
  },
  
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  
  conversationName: {
    fontSize: 16,
    fontWeight: '600',
  },
  
  conversationTimestamp: {
    fontSize: 12,
  },
  
  conversationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  conversationMessage: {
    fontSize: 14,
    flex: 1,
    marginRight: 8,
  },
  
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  
  unreadCount: {
    fontSize: 12,
    fontWeight: '600',
  },
});
