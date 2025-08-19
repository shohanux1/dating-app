import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
    Animated,
    Dimensions,
    FlatList,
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

// Mock data for popular profiles with country badges
const popularProfiles = [
  {
    id: 1,
    name: 'Sarah',
    age: 25,
    country: 'Bangladesh',
    countryCode: 'BD',
    city: 'Dhaka',
    bio: 'Adventure seeker & coffee lover ☕️',
    distance: '2 miles away',
    images: ['https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400'],
    interests: ['Travel', 'Photography', 'Yoga'],
    isOnline: true,
    isVerified: true,
  },
  {
    id: 2,
    name: 'Priya',
    age: 28,
    country: 'India',
    countryCode: 'IN',
    city: 'Mumbai',
    bio: 'Artist by day, dreamer by night 🎨',
    distance: '5 miles away',
    images: ['https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'],
    interests: ['Art', 'Music', 'Cooking'],
    isOnline: false,
    isVerified: true,
  },
  {
    id: 3,
    name: 'Jessica',
    age: 26,
    country: 'USA',
    countryCode: 'US',
    city: 'New York',
    bio: 'Fitness enthusiast & dog mom 🐕',
    distance: '3 miles away',
    images: ['https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400'],
    interests: ['Fitness', 'Dogs', 'Hiking'],
    isOnline: true,
    isVerified: false,
  },
  {
    id: 4,
    name: 'Aisha',
    age: 24,
    country: 'Pakistan',
    countryCode: 'PK',
    city: 'Karachi',
    bio: 'Food lover & travel enthusiast ✈️',
    distance: '8 miles away',
    images: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400'],
    interests: ['Food', 'Travel', 'Photography'],
    isOnline: true,
    isVerified: true,
  },
  {
    id: 5,
    name: 'Emma',
    age: 27,
    country: 'UK',
    countryCode: 'GB',
    city: 'London',
    bio: 'Bookworm & tea enthusiast 📚',
    distance: '12 miles away',
    images: ['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400'],
    interests: ['Reading', 'Tea', 'Museums'],
    isOnline: false,
    isVerified: true,
  },
  {
    id: 6,
    name: 'Sofia',
    age: 23,
    country: 'Spain',
    countryCode: 'ES',
    city: 'Barcelona',
    bio: 'Dance lover & beach enthusiast 🏖️',
    distance: '15 miles away',
    images: ['https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400'],
    interests: ['Dance', 'Beach', 'Music'],
    isOnline: true,
    isVerified: false,
  },
  {
    id: 7,
    name: 'Yuki',
    age: 26,
    country: 'Japan',
    countryCode: 'JP',
    city: 'Tokyo',
    bio: 'Anime fan & sushi lover 🍣',
    distance: '20 miles away',
    images: ['https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400'],
    interests: ['Anime', 'Sushi', 'Gaming'],
    isOnline: false,
    isVerified: true,
  },
  {
    id: 8,
    name: 'Maria',
    age: 29,
    country: 'Brazil',
    countryCode: 'BR',
    city: 'Rio de Janeiro',
    bio: 'Samba dancer & carnival lover 🎭',
    distance: '25 miles away',
    images: ['https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400'],
    interests: ['Samba', 'Carnival', 'Beach'],
    isOnline: true,
    isVerified: true,
  },
];

// Country categories
const countryCategories = [
  { id: 'all', name: 'All', icon: '🌍' },
  { id: 'bd', name: 'Bangladesh', icon: '🇧🇩' },
  { id: 'in', name: 'India', icon: '🇮🇳' },
  { id: 'us', name: 'USA', icon: '🇺🇸' },
  { id: 'pk', name: 'Pakistan', icon: '🇵🇰' },
  { id: 'gb', name: 'UK', icon: '🇬🇧' },
  { id: 'es', name: 'Spain', icon: '🇪🇸' },
  { id: 'jp', name: 'Japan', icon: '🇯🇵' },
  { id: 'br', name: 'Brazil', icon: '🇧🇷' },
];

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [pulseAnim] = useState(new Animated.Value(1));
  const [matchCount, setMatchCount] = useState(0);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  // Pulsing animation for the heart
  useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulseAnimation.start();

    // Simulate new matches
    const interval = setInterval(() => {
      setMatchCount(prev => prev + Math.floor(Math.random() * 3));
    }, 5000);

    return () => {
      pulseAnimation.stop();
      clearInterval(interval);
    };
  }, []);

  const filteredProfiles = selectedCategory === 'all' 
    ? popularProfiles 
    : popularProfiles.filter(profile => 
        profile.countryCode.toLowerCase() === selectedCategory
      );

  const handleProfilePress = (profile: any) => {
    // Navigate to user details page
    router.push(`/user-details/${profile.id}` as any);
  };

  const handleLike = (profile: any) => {
    // Handle like action
    console.log('Liked:', profile.name);
    // Simulate match
    if (Math.random() > 0.7) {
      setMatchCount(prev => prev + 1);
    }
  };

  const renderCountryCategory = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        {
          backgroundColor: selectedCategory === item.id ? colors.primary : colors.surface,
          borderColor: selectedCategory === item.id ? colors.primary : colors.border,
        },
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Text style={styles.categoryIcon}>{item.icon}</Text>
      <Text
        style={[
          styles.categoryText,
          {
            color: selectedCategory === item.id ? colors.textInverse : colors.text,
          },
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderProfileCard = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[styles.profileCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
      onPress={() => handleProfilePress(item)}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.images[0] }} style={styles.profileImage} />
        
        {/* Country Badge */}
        <View style={[styles.countryBadge, { backgroundColor: colors.primary }]}>
          <Text style={styles.countryFlag}>
            {item.countryCode === 'BD' ? '🇧🇩' : 
             item.countryCode === 'IN' ? '🇮🇳' :
             item.countryCode === 'US' ? '🇺🇸' :
             item.countryCode === 'PK' ? '🇵🇰' :
             item.countryCode === 'GB' ? '🇬🇧' :
             item.countryCode === 'ES' ? '🇪🇸' :
             item.countryCode === 'JP' ? '🇯🇵' :
             item.countryCode === 'BR' ? '🇧🇷' : '🌍'}
          </Text>
        </View>

        {/* Verification Badge */}
        {item.isVerified && (
          <View style={[styles.verifiedBadge, { backgroundColor: colors.success }]}>
            <Ionicons name="checkmark-circle" size={12} color={colors.textInverse} />
          </View>
        )}

        {/* Online Indicator */}
        {item.isOnline && (
          <View style={[styles.onlineIndicator, { backgroundColor: colors.success }]} />
        )}

        {/* Like Button */}
        <TouchableOpacity
          style={[styles.likeButton, { backgroundColor: colors.primary }]}
          onPress={() => handleLike(item)}
        >
          <Ionicons name="heart" size={16} color={colors.textInverse} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.profileInfo}>
        <View style={styles.profileHeader}>
          <Text style={[styles.profileName, { color: colors.text }]} numberOfLines={1}>
            {item.name}, {item.age}
          </Text>
        </View>
        
        <Text style={[styles.profileLocation, { color: colors.textSecondary }]} numberOfLines={1}>
          {item.city}, {item.country}
        </Text>
        
        <Text style={[styles.profileDistance, { color: colors.textSecondary }]} numberOfLines={1}>
          {item.distance}
        </Text>
        
        <Text style={[styles.profileBio, { color: colors.text }]} numberOfLines={2}>
          {item.bio}
        </Text>
        
        <View style={styles.interestsContainer}>
          {item.interests.slice(0, 2).map((interest: string, index: number) => (
            <View
              key={index}
              style={[styles.interestTag, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.interestText, { color: colors.textInverse }]}>
                {interest}
              </Text>
            </View>
          ))}
          {item.interests.length > 2 && (
            <Text style={[styles.moreInterests, { color: colors.textSecondary }]}>
              +{item.interests.length - 2}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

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
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="person" size={24} color={colors.text} />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Animated.View 
            style={[
              styles.logoContainer, 
              { 
                backgroundColor: colors.primary,
                transform: [{ scale: pulseAnim }]
              }
            ]}
          >
            <Ionicons name="heart" size={24} color={colors.textInverse} />
          </Animated.View>
          
          {/* Match Counter */}
          {matchCount > 0 && (
            <View style={[styles.matchCounter, { backgroundColor: colors.success }]}>
              <Text style={[styles.matchCounterText, { color: colors.textInverse }]}>
                {matchCount}
              </Text>
            </View>
          )}
          
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Discover
          </Text>
        </View>
        
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="chatbubbles" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Country Categories */}
      <View style={styles.categoriesContainer}>
        <FlatList
          data={countryCategories}
          renderItem={renderCountryCategory}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Profiles Grid */}
      <FlatList
        data={filteredProfiles}
        renderItem={renderProfileCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.gridContainer}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  headerCenter: {
    alignItems: 'center',
    position: 'relative',
  },
  
  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  
  matchCounter: {
    position: 'absolute',
    top: -4,
    right: -8,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  
  matchCounterText: {
    fontSize: 12,
    fontWeight: '700',
  },
  
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  
  categoriesContainer: {
    marginBottom: 20,
  },
  
  categoriesList: {
    paddingHorizontal: 20,
  },
  
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 12,
  },
  
  categoryIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  
  gridContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  
  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  
  profileCard: {
    width: (width - 60) / 2, // Account for padding and gap
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
  },
  
  profileImage: {
    width: '100%',
    height: '100%',
  },
  
  countryBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  countryFlag: {
    fontSize: 14,
  },
  
  verifiedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  onlineIndicator: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'white',
  },
  
  likeButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  profileInfo: {
    padding: 12,
  },
  
  profileHeader: {
    marginBottom: 4,
  },
  
  profileName: {
    fontSize: 16,
    fontWeight: '700',
  },
  
  profileLocation: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 2,
  },
  
  profileDistance: {
    fontSize: 11,
    marginBottom: 6,
  },
  
  profileBio: {
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 8,
  },
  
  interestsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  
  interestTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginRight: 4,
    marginBottom: 2,
  },
  
  interestText: {
    fontSize: 10,
    fontWeight: '600',
  },
  
  moreInterests: {
    fontSize: 10,
    fontWeight: '600',
  },
});
