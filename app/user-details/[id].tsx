import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
    Dimensions,
    Image,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { useColorScheme } from '../../hooks/useColorScheme';

const { width, height } = Dimensions.get('window');

// Mock data for user details - in real app this would come from API
const userDetailsData = {
  1: {
    id: 1,
    name: 'Sarah',
    age: 25,
    country: 'Bangladesh',
    countryCode: 'BD',
    city: 'Dhaka',
    bio: 'Adventure seeker & coffee lover ☕️ I love exploring new places and meeting interesting people. Always up for a good conversation over coffee or a spontaneous road trip!',
    images: [
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    ],
    interests: ['Travel', 'Photography', 'Yoga', 'Coffee', 'Reading', 'Hiking'],
    isOnline: true,
    isVerified: true,
    matchDate: '2 days ago',
    mutualInterests: ['Travel', 'Photography'],
    lastMessage: 'Hey! How was your weekend?',
    unreadCount: 2,
    distance: '2 miles away',
    occupation: 'Marketing Manager',
    education: 'University of Dhaka',
    height: '5\'6"',
    religion: 'Not specified',
    lookingFor: 'Long-term relationship',
    photos: [
      { id: 1, url: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400', caption: 'Coffee time ☕️' },
      { id: 2, url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400', caption: 'Travel adventures ✈️' },
      { id: 3, url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400', caption: 'Weekend vibes 🌟' },
    ],
  },
  2: {
    id: 2,
    name: 'Priya',
    age: 28,
    country: 'India',
    countryCode: 'IN',
    city: 'Mumbai',
    bio: 'Artist by day, dreamer by night 🎨 I express myself through colors and canvas. Love creating art that tells stories and connects with people\'s emotions.',
    images: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    ],
    interests: ['Art', 'Music', 'Cooking', 'Museums', 'Poetry', 'Dance'],
    isOnline: false,
    isVerified: true,
    matchDate: '1 week ago',
    mutualInterests: ['Art', 'Music'],
    lastMessage: 'Love your profile!',
    unreadCount: 0,
    distance: '5 miles away',
    occupation: 'Visual Artist',
    education: 'National Institute of Design',
    height: '5\'4"',
    religion: 'Spiritual',
    lookingFor: 'Serious relationship',
    photos: [
      { id: 1, url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400', caption: 'My latest artwork 🎨' },
      { id: 2, url: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400', caption: 'Studio vibes 🖼️' },
      { id: 3, url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400', caption: 'Creative process ✨' },
    ],
  },
  // Add more user data as needed
};

export default function UserDetailsScreen() {
  const { id } = useLocalSearchParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const user = userDetailsData[id as keyof typeof userDetailsData];

  if (!user) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        <View style={styles.errorContainer}>
          <Ionicons name="person-outline" size={64} color={colors.textSecondary} />
          <Text style={[styles.errorText, { color: colors.textSecondary }]}>
            User not found
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleBack = () => {
    router.back();
  };

  const handleChat = () => {
    console.log('Start chat with:', user.name);
  };

  const handleLike = () => {
    console.log('Like:', user.name);
  };

  const handleSuperLike = () => {
    console.log('Super like:', user.name);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % user.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + user.images.length) % user.images.length);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            {user.name}, {user.age}
          </Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            {user.distance}
          </Text>
        </View>
        
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Main Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: user.images[currentImageIndex] }}
            style={styles.mainImage}
            resizeMode="cover"
          />
          
          {/* Image Navigation */}
          {user.images.length > 1 && (
            <>
              <TouchableOpacity style={styles.imageNavButtonLeft} onPress={prevImage}>
                <Ionicons name="chevron-back" size={24} color="white" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.imageNavButtonRight} onPress={nextImage}>
                <Ionicons name="chevron-forward" size={24} color="white" />
              </TouchableOpacity>
              
              {/* Image Indicators */}
              <View style={styles.imageIndicators}>
                {user.images.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.imageIndicator,
                      {
                        backgroundColor: index === currentImageIndex ? 'white' : 'rgba(255, 255, 255, 0.5)',
                      },
                    ]}
                  />
                ))}
              </View>
            </>
          )}

          {/* Country Badge */}
          <View style={[styles.countryBadge, { backgroundColor: colors.primary }]}>
            <Text style={styles.countryFlag}>
              {user.countryCode === 'BD' ? '🇧🇩' : 
               user.countryCode === 'IN' ? '🇮🇳' :
               user.countryCode === 'US' ? '🇺🇸' :
               user.countryCode === 'PK' ? '🇵🇰' :
               user.countryCode === 'GB' ? '🇬🇧' :
               user.countryCode === 'ES' ? '🇪🇸' : '🌍'}
            </Text>
            <Text style={[styles.countryName, { color: colors.textInverse }]}>
              {user.country}
            </Text>
          </View>

          {/* Verification Badge */}
          {user.isVerified && (
            <View style={[styles.verifiedBadge, { backgroundColor: colors.success }]}>
              <Ionicons name="checkmark-circle" size={20} color={colors.textInverse} />
            </View>
          )}

          {/* Online Indicator */}
          {user.isOnline && (
            <View style={[styles.onlineIndicator, { backgroundColor: colors.success }]} />
          )}
        </View>

        {/* User Info */}
        <View style={styles.userInfo}>
          <View style={styles.basicInfo}>
            <Text style={[styles.userName, { color: colors.text }]}>
              {user.name}, {user.age}
            </Text>
            <Text style={[styles.userLocation, { color: colors.textSecondary }]}>
              {user.city}, {user.country}
            </Text>
            <Text style={[styles.userOccupation, { color: colors.textSecondary }]}>
              {user.occupation}
            </Text>
          </View>

          {/* Bio */}
          <View style={styles.bioSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
            <Text style={[styles.bioText, { color: colors.text }]}>
              {user.bio}
            </Text>
          </View>

          {/* Interests */}
          <View style={styles.interestsSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Interests</Text>
            <View style={styles.interestsList}>
              {user.interests.map((interest, index) => (
                <View
                  key={index}
                  style={[
                    styles.interestTag,
                    {
                      backgroundColor: user.mutualInterests.includes(interest) 
                        ? colors.primary 
                        : colors.surface,
                      borderColor: user.mutualInterests.includes(interest) 
                        ? colors.primary 
                        : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.interestText,
                      {
                        color: user.mutualInterests.includes(interest) 
                          ? colors.textInverse 
                          : colors.text,
                      },
                    ]}
                  >
                    {interest}
                    {user.mutualInterests.includes(interest) && ' ✓'}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Details */}
          <View style={styles.detailsSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Details</Text>
            <View style={styles.detailsList}>
              <View style={styles.detailItem}>
                <Ionicons name="school" size={16} color={colors.textSecondary} />
                <Text style={[styles.detailText, { color: colors.text }]}>
                  {user.education}
                </Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="resize" size={16} color={colors.textSecondary} />
                <Text style={[styles.detailText, { color: colors.text }]}>
                  {user.height}
                </Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="heart" size={16} color={colors.textSecondary} />
                <Text style={[styles.detailText, { color: colors.text }]}>
                  Looking for {user.lookingFor}
                </Text>
              </View>
            </View>
          </View>

          {/* Photos */}
          <View style={styles.photosSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Photos</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {user.photos.map((photo) => (
                <View key={photo.id} style={styles.photoItem}>
                  <Image source={{ uri: photo.url }} style={styles.photoImage} />
                  <Text style={[styles.photoCaption, { color: colors.textSecondary }]}>
                    {photo.caption}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={[styles.actionButtons, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.actionButton, styles.dislikeButton, { borderColor: colors.border }]}
          onPress={handleBack}
        >
          <Ionicons name="close" size={28} color="#FF6B6B" />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionButton, styles.superLikeButton, { borderColor: colors.primary }]}
          onPress={handleSuperLike}
        >
          <Ionicons name="star" size={24} color={colors.primary} />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionButton, styles.chatButton, { borderColor: colors.primary }]}
          onPress={handleChat}
        >
          <Ionicons name="chatbubble" size={24} color={colors.primary} />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionButton, styles.likeButton, { borderColor: colors.primary }]}
          onPress={handleLike}
        >
          <Ionicons name="heart" size={28} color={colors.primary} />
        </TouchableOpacity>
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
  
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  headerCenter: {
    alignItems: 'center',
    flex: 1,
  },
  
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  
  headerSubtitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  
  moreButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  scrollView: {
    flex: 1,
  },
  
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: height * 0.5,
  },
  
  mainImage: {
    width: '100%',
    height: '100%',
  },
  
  imageNavButtonLeft: {
    position: 'absolute',
    top: '50%',
    left: 20,
    transform: [{ translateY: -20 }],
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  imageNavButtonRight: {
    position: 'absolute',
    top: '50%',
    right: 20,
    transform: [{ translateY: -20 }],
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  imageIndicators: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  
  imageIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  
  countryBadge: {
    position: 'absolute',
    top: 20,
    left: 20,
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
    top: 20,
    right: 20,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  onlineIndicator: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 3,
    borderColor: 'white',
  },
  
  userInfo: {
    padding: 20,
  },
  
  basicInfo: {
    marginBottom: 24,
  },
  
  userName: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  
  userLocation: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  
  userOccupation: {
    fontSize: 14,
    fontWeight: '500',
  },
  
  bioSection: {
    marginBottom: 24,
  },
  
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  
  bioText: {
    fontSize: 16,
    lineHeight: 24,
  },
  
  interestsSection: {
    marginBottom: 24,
  },
  
  interestsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  
  interestTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  
  interestText: {
    fontSize: 12,
    fontWeight: '600',
  },
  
  detailsSection: {
    marginBottom: 24,
  },
  
  detailsList: {
    gap: 12,
  },
  
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  
  detailText: {
    fontSize: 14,
    fontWeight: '500',
  },
  
  photosSection: {
    marginBottom: 24,
  },
  
  photoItem: {
    marginRight: 16,
    alignItems: 'center',
  },
  
  photoImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    marginBottom: 8,
  },
  
  photoCaption: {
    fontSize: 12,
    textAlign: 'center',
  },
  
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
  },
  
  actionButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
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
  
  superLikeButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  
  chatButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  
  likeButton: {
    borderColor: '#FF6B9D',
  },
  
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
  },
});
