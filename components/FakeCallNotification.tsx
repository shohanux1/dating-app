import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import * as Haptics from 'expo-haptics';
import React, { useEffect, useState } from 'react';
import {
    Animated,
    Dimensions,
    Image,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Colors } from '../constants/Colors';
import { useColorScheme } from '../hooks/useColorScheme';

const { width } = Dimensions.get('window');

// Fake call data
const fakeCallers = [
  {
    id: 1,
    name: 'Sarah',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
    isVideo: false,
    duration: '2:34',
  },
  {
    id: 2,
    name: 'Priya',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    isVideo: true,
    duration: '1:45',
  },
  {
    id: 3,
    name: 'Jessica',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
    isVideo: false,
    duration: '3:12',
  },
  {
    id: 4,
    name: 'Emma',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100',
    isVideo: true,
    duration: '0:58',
  },
];

interface FakeCallNotificationProps {
  onAnswer?: () => void;
  onDecline?: () => void;
  onDismiss?: () => void;
}

export default function FakeCallNotification({ onAnswer, onDecline, onDismiss }: FakeCallNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentCaller, setCurrentCaller] = useState(fakeCallers[0]);
  const [callDuration, setCallDuration] = useState(0);
  const [isRinging, setIsRinging] = useState(true);
  const [ringtoneSound, setRingtoneSound] = useState<Audio.Sound | null>(null);
  const [callSound, setCallSound] = useState<Audio.Sound | null>(null);
  const slideAnim = useState(new Animated.Value(-200))[0];
  const pulseAnim = useState(new Animated.Value(1))[0];
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  // Load sounds
  useEffect(() => {
    loadSounds();
    return () => {
      unloadSounds();
    };
  }, []);

  const loadSounds = async () => {
    try {
      // Set up audio mode for calls
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
      
      console.log('Audio mode set up for calls');
    } catch (error) {
      console.log('Error setting up audio mode:', error);
    }
  };

  const createFallbackSounds = async () => {
    try {
      // Create a simple ringtone-like sound using frequency
      const ringtoneConfig = {
        shouldPlay: false,
        isLooping: true,
        rate: 1.0,
        volume: 0.5,
      };
      
      // For now, we'll use a simple approach without actual sound files
      // In a real app, you'd want to include actual ringtone files
      console.log('Fallback sounds created');
    } catch (error) {
      console.log('Error creating fallback sounds:', error);
    }
  };

  const unloadSounds = async () => {
    // Clean up any audio resources if needed
    console.log('Audio resources cleaned up');
  };

  const playRingtone = async () => {
    try {
      // Play haptic feedback for ringtone
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      console.log('🔔 Ringtone playing with haptic feedback...');
      
      // Set up repeating haptic feedback for ringtone
      const hapticInterval = setInterval(async () => {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }, 2000); // Every 2 seconds
      
      // Store interval for cleanup
      (global as any).hapticInterval = hapticInterval;
    } catch (error) {
      console.log('Error playing ringtone:', error);
    }
  };

  const stopRingtone = async () => {
    try {
      // Clear haptic interval
      if ((global as any).hapticInterval) {
        clearInterval((global as any).hapticInterval);
        (global as any).hapticInterval = null;
      }
      console.log('🔇 Ringtone stopped');
    } catch (error) {
      console.log('Error stopping ringtone:', error);
    }
  };

  const playCallConnected = async () => {
    try {
      // Play haptic feedback for call connected
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      console.log('📞 Call connected with haptic feedback...');
    } catch (error) {
      console.log('Error playing call connected sound:', error);
    }
  };

  useEffect(() => {
    // Randomly show call notification between 30 seconds and 3 minutes
    const showCall = async () => {
      const randomCaller = fakeCallers[Math.floor(Math.random() * fakeCallers.length)];
      setCurrentCaller(randomCaller);
      setIsVisible(true);
      setIsRinging(true);
      setCallDuration(0);

      // Play ringtone
      await playRingtone();

      // Slide in animation
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();

      // Pulse animation for ringing
      const pulseAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      );
      pulseAnimation.start();

      // Auto dismiss after 15 seconds if not answered
      setTimeout(async () => {
        if (isVisible && isRinging) {
          await handleDecline();
        }
      }, 15000);
    };

    // Initial delay before first call
    const initialDelay = setTimeout(() => {
      showCall();
    }, 30000 + Math.random() * 60000); // 30-90 seconds

    // Set up recurring calls
    const interval = setInterval(() => {
      if (Math.random() < 0.3) { // 30% chance every interval
        showCall();
      }
    }, 120000 + Math.random() * 180000); // 2-5 minutes

    return () => {
      clearTimeout(initialDelay);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    // Call duration timer
    let interval: NodeJS.Timeout;
    if (isVisible && !isRinging) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isVisible, isRinging]);

  const handleAnswer = async () => {
    setIsRinging(false);
    
    // Stop ringtone and play call connected sound
    await stopRingtone();
    await playCallConnected();
    
    onAnswer?.();
    
    // Auto end call after random duration (30 seconds to 3 minutes)
    setTimeout(async () => {
      await handleDecline();
    }, 30000 + Math.random() * 150000);
  };

  const handleDecline = async () => {
    setIsVisible(false);
    setIsRinging(true);
    setCallDuration(0);
    
    // Stop ringtone
    await stopRingtone();
    
    // Slide out animation
    Animated.spring(slideAnim, {
      toValue: -200,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start();

    onDecline?.();
  };

  const handleDismiss = async () => {
    await handleDecline();
    onDismiss?.();
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isVisible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      {/* Caller Info */}
      <View style={styles.callerInfo}>
        <Animated.View
          style={[
            styles.callerImage,
            {
              transform: [{ scale: isRinging ? pulseAnim : 1 }],
            },
          ]}
        >
          <Image source={{ uri: currentCaller.image }} style={styles.image} />
          {isRinging && (
            <View style={[styles.ringingIndicator, { backgroundColor: colors.primary }]}>
              <Ionicons name="call" size={12} color={colors.textInverse} />
            </View>
          )}
        </Animated.View>
        
        <View style={styles.callerDetails}>
          <Text style={[styles.callerName, { color: colors.text }]}>
            {currentCaller.name}
          </Text>
          <Text style={[styles.callStatus, { color: colors.textSecondary }]}>
            {isRinging ? 'Incoming call...' : formatDuration(callDuration)}
          </Text>
          <Text style={[styles.callType, { color: colors.textSecondary }]}>
            {currentCaller.isVideo ? 'Video Call' : 'Voice Call'}
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        {isRinging ? (
          <>
            <TouchableOpacity
              style={[styles.actionButton, styles.declineButton, { backgroundColor: '#FF6B6B' }]}
              onPress={handleDecline}
            >
              <Ionicons name="call" size={24} color="white" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.actionButton, styles.answerButton, { backgroundColor: colors.success }]}
              onPress={handleAnswer}
            >
              <Ionicons name="call" size={24} color="white" />
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={[styles.actionButton, styles.endCallButton, { backgroundColor: '#FF6B6B' }]}
            onPress={handleDecline}
          >
            <Ionicons name="call" size={24} color="white" />
          </TouchableOpacity>
        )}
      </View>

      {/* Dismiss Button */}
      <TouchableOpacity style={styles.dismissButton} onPress={handleDismiss}>
        <Ionicons name="close" size={16} color={colors.textSecondary} />
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    zIndex: 1000,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  
  callerInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  callerImage: {
    position: 'relative',
    marginRight: 12,
  },
  
  image: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  
  ringingIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  callerDetails: {
    flex: 1,
  },
  
  callerName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  
  callStatus: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  
  callType: {
    fontSize: 12,
    fontWeight: '500',
  },
  
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  declineButton: {
    transform: [{ rotate: '135deg' }],
  },
  
  answerButton: {
    transform: [{ rotate: '0deg' }],
  },
  
  endCallButton: {
    transform: [{ rotate: '135deg' }],
  },
  
  dismissButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
