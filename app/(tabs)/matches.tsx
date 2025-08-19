import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
    Dimensions,
    Image,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FakeCallNotification from '../../components/FakeCallNotification';
import { Colors } from '../../constants/Colors';
import { useColorScheme } from '../../hooks/useColorScheme';

const { width, height } = Dimensions.get('window');

// Mock data for matches
const mockMatches = [
  {
    id: 1,
    name: 'Sarah',
    age: 25,
    country: 'Bangladesh',
    countryCode: 'BD',
    city: 'Dhaka',
    bio: 'Adventure seeker & coffee lover ☕️',
    images: ['https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400'],
    interests: ['Travel', 'Photography', 'Yoga'],
    isOnline: true,
    isVerified: true,
    matchDate: '2 days ago',
    mutualInterests: ['Travel', 'Photography'],
    lastMessage: 'Hey! How was your weekend?',
    unreadCount: 2,
  },
  {
    id: 2,
    name: 'Priya',
    age: 28,
    country: 'India',
    countryCode: 'IN',
    city: 'Mumbai',
    bio: 'Artist by day, dreamer by night 🎨',
    images: ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'],
    interests: ['Art', 'Music', 'Cooking'],
    isOnline: false,
    isVerified: true,
    matchDate: '1 week ago',
    mutualInterests: ['Art', 'Music'],
    lastMessage: 'Love your profile!',
    unreadCount: 0,
  },
  {
    id: 3,
    name: 'Jessica',
    age: 26,
    country: 'USA',
    countryCode: 'US',
    city: 'New York',
    bio: 'Fitness enthusiast & dog mom 🐕',
    images: ['https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400'],
    interests: ['Fitness', 'Dogs', 'Hiking'],
    isOnline: true,
    isVerified: false,
    matchDate: '3 days ago',
    mutualInterests: ['Fitness'],
    lastMessage: 'Want to grab coffee sometime?',
    unreadCount: 1,
  },
  {
    id: 4,
    name: 'Aisha',
    age: 24,
    country: 'Pakistan',
    countryCode: 'PK',
    city: 'Karachi',
    bio: 'Food lover & travel enthusiast ✈️',
    images: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400'],
    interests: ['Food', 'Travel', 'Photography'],
    isOnline: true,
    isVerified: true,
    matchDate: '5 days ago',
    mutualInterests: ['Travel', 'Food'],
    lastMessage: 'Your travel photos are amazing!',
    unreadCount: 0,
  },
  {
    id: 5,
    name: 'Emma',
    age: 27,
    country: 'UK',
    countryCode: 'GB',
    city: 'London',
    bio: 'Bookworm & tea enthusiast 📚',
    images: ['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400'],
    interests: ['Reading', 'Tea', 'Museums'],
    isOnline: false,
    isVerified: true,
    matchDate: '1 day ago',
    mutualInterests: ['Reading'],
    lastMessage: 'What are you reading these days?',
    unreadCount: 3,
  },
  {
    id: 6,
    name: 'Sofia',
    age: 23,
    country: 'Spain',
    countryCode: 'ES',
    city: 'Barcelona',
    bio: 'Dance lover & beach enthusiast 🏖️',
    images: ['https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400'],
    interests: ['Dance', 'Beach', 'Music'],
    isOnline: true,
    isVerified: false,
    matchDate: '4 days ago',
    mutualInterests: ['Music'],
    lastMessage: '¡Hola! ¿Cómo estás?',
    unreadCount: 0,
  },
];

export default function MatchesScreen() {
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [likedMatches, setLikedMatches] = useState<number[]>([]);
  const [dislikedMatches, setDislikedMatches] = useState<number[]>([]);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const currentMatch = mockMatches[currentMatchIndex];

  const handleLike = () => {
    if (currentMatch) {
      setLikedMatches([...likedMatches, currentMatch.id]);
      setCurrentMatchIndex((prev) => (prev + 1) % mockMatches.length);
    }
  };

  const handleDislike = () => {
    if (currentMatch) {
      setDislikedMatches([...dislikedMatches, currentMatch.id]);
      setCurrentMatchIndex((prev) => (prev + 1) % mockMatches.length);
    }
  };

  const handleSuperLike = () => {
    if (currentMatch) {
      setLikedMatches([...likedMatches, currentMatch.id]);
      setCurrentMatchIndex((prev) => (prev + 1) % mockMatches.length);
    }
  };

  const handleChat = () => {
    if (currentMatch) {
      console.log('Chat with:', currentMatch.name);
    }
  };

  const handleCardPress = () => {
    if (currentMatch) {
      router.push(`/user-details/${currentMatch.id}` as any);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      
      {/* Fake Call Notification */}
      <FakeCallNotification
        onAnswer={() => console.log('Call answered')}
        onDecline={() => console.log('Call declined')}
        onDismiss={() => console.log('Call dismissed')}
      />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Your Matches
          </Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            {mockMatches.length} connections
          </Text>
        </View>
        
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="filter" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {currentMatch ? (
          <TouchableOpacity 
            style={[styles.matchCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={handleCardPress}
            activeOpacity={0.9}
          >
            <Image
              source={{ uri: currentMatch.images[0] }}
              style={styles.matchImage}
              resizeMode="cover"
            />
            
            {/* Country Badge */}
            <View style={[styles.countryBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.countryFlag}>
                {currentMatch.countryCode === 'BD' ? '🇧🇩' : 
                 currentMatch.countryCode === 'IN' ? '🇮🇳' :
                 currentMatch.countryCode === 'US' ? '🇺🇸' :
                 currentMatch.countryCode === 'PK' ? '🇵🇰' :
                 currentMatch.countryCode === 'GB' ? '🇬🇧' :
                 currentMatch.countryCode === 'ES' ? '🇪🇸' : '🌍'}
              </Text>
              <Text style={[styles.countryName, { color: colors.textInverse }]}>
                {currentMatch.country}
              </Text>
            </View>

            {/* Verification Badge */}
            {currentMatch.isVerified && (
              <View style={[styles.verifiedBadge, { backgroundColor: colors.success }]}>
                <Ionicons name="checkmark-circle" size={16} color={colors.textInverse} />
              </View>
            )}
            
            <View style={styles.matchInfo}>
              <View style={styles.matchHeader}>
                <View>
                  <Text style={[styles.matchName, { color: colors.text }]}>
                    {currentMatch.name}, {currentMatch.age}
                  </Text>
                  <Text style={[styles.matchLocation, { color: colors.textSecondary }]}>
                    {currentMatch.city}, {currentMatch.country}
                  </Text>
                </View>
                <View style={styles.matchStats}>
                  <Text style={[styles.matchDate, { color: colors.textSecondary }]}>
                    Matched {currentMatch.matchDate}
                  </Text>
                  {currentMatch.isOnline && (
                    <View style={[styles.onlineIndicator, { backgroundColor: colors.success }]} />
                  )}
                </View>
              </View>
              
              <Text style={[styles.matchBio, { color: colors.text }]}>
                {currentMatch.bio}
              </Text>
              
              <View style={styles.lastMessageContainer}>
                <Text style={[styles.lastMessageLabel, { color: colors.textSecondary }]}>
                  Last message:
                </Text>
                <Text style={[styles.lastMessage, { color: colors.text }]}>
                  {currentMatch.lastMessage}
                </Text>
                {currentMatch.unreadCount > 0 && (
                  <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
                    <Text style={[styles.unreadText, { color: colors.textInverse }]}>
                      {currentMatch.unreadCount}
                    </Text>
                  </View>
                )}
              </View>
              
              <View style={styles.interestsContainer}>
                <Text style={[styles.interestsLabel, { color: colors.textSecondary }]}>
                  Mutual interests:
                </Text>
                <View style={styles.interestsList}>
                  {currentMatch.mutualInterests.map((interest, index) => (
                    <View
                      key={index}
                      style={[styles.interestTag, { backgroundColor: colors.primary }]}
                    >
                      <Text style={[styles.interestText, { color: colors.textInverse }]}>
                        {interest}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            {/* Action Buttons - Now inside the card */}
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[styles.actionButton, styles.dislikeButton, { borderColor: colors.border }]}
                onPress={handleDislike}
              >
                <Ionicons name="close" size={24} color="#FF6B6B" />
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.actionButton, styles.chatButton, { borderColor: colors.primary }]}
                onPress={handleChat}
              >
                <Ionicons name="chatbubble" size={20} color={colors.primary} />
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.actionButton, styles.superLikeButton, { borderColor: colors.primary }]}
                onPress={handleSuperLike}
              >
                <Ionicons name="star" size={20} color={colors.primary} />
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.actionButton, styles.likeButton, { borderColor: colors.primary }]}
                onPress={handleLike}
              >
                <Ionicons name="heart" size={24} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ) : (
          <View style={styles.noMoreMatches}>
            <Ionicons name="heart-outline" size={64} color={colors.textSecondary} />
            <Text style={[styles.noMoreText, { color: colors.textSecondary }]}>
              No more matches to show
            </Text>
            <Text style={[styles.noMoreSubtext, { color: colors.textTertiary }]}>
              Check back later for new connections
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  
  headerLeft: {
    flex: 1,
  },
  
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 2,
  },
  
  headerSubtitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  matchCard: {
    width: width * 0.85, // Make card smaller (85% of screen width)
    maxWidth: 400, // Maximum width for larger screens
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  
  matchImage: {
    width: '100%',
    height: height * 0.35, // Smaller image height
  },
  
  countryBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  
  countryFlag: {
    fontSize: 16,
    marginRight: 6,
  },
  
  countryName: {
    fontSize: 12,
    fontWeight: '600',
  },
  
  verifiedBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  matchInfo: {
    padding: 20,
    paddingBottom: 80, // Add space for action buttons
  },
  
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  
  matchName: {
    fontSize: 20, // Slightly smaller
    fontWeight: '700',
    marginBottom: 4,
  },
  
  matchLocation: {
    fontSize: 14,
    fontWeight: '500',
  },
  
  matchStats: {
    alignItems: 'flex-end',
  },
  
  matchDate: {
    fontSize: 12, // Smaller
    fontWeight: '500',
    marginBottom: 4,
  },
  
  onlineIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  
  matchBio: {
    fontSize: 14, // Smaller
    lineHeight: 20,
    marginBottom: 12,
  },
  
  lastMessageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  
  lastMessageLabel: {
    fontSize: 12, // Smaller
    fontWeight: '600',
    marginRight: 8,
  },
  
  lastMessage: {
    fontSize: 12, // Smaller
    flex: 1,
  },
  
  unreadBadge: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginLeft: 8,
  },
  
  unreadText: {
    fontSize: 10, // Smaller
    fontWeight: '700',
  },
  
  interestsContainer: {
    marginBottom: 12,
  },
  
  interestsLabel: {
    fontSize: 12, // Smaller
    fontWeight: '600',
    marginBottom: 6,
  },
  
  interestsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  
  interestTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  
  interestText: {
    fontSize: 10, // Smaller
    fontWeight: '600',
  },
  
  noMoreMatches: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  
  noMoreText: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  
  noMoreSubtext: {
    fontSize: 16,
    textAlign: 'center',
  },
  
  actionButtons: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.95)', // Semi-transparent background
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  
  actionButton: {
    width: 48, // Smaller buttons
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  
  dislikeButton: {
    borderColor: '#FF6B6B',
  },
  
  chatButton: {
    width: 40, // Even smaller
    height: 40,
    borderRadius: 20,
  },
  
  superLikeButton: {
    width: 40, // Even smaller
    height: 40,
    borderRadius: 20,
  },
  
  likeButton: {
    borderColor: '#FF6B9D',
  },
});
