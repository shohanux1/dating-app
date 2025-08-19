# 💕 Dating App

A modern, minimalist dating application built with React Native and Expo, featuring a beautiful UI inspired by popular dating platforms like Tinder, Bumble, and Hinge.

## ✨ Features

### 🎯 Core Features
- **Discover Profiles**: Browse through profiles in a beautiful grid layout
- **Swipe Cards**: Tinder-like swipe interface for matches
- **User Details**: Comprehensive profile pages with photos and information
- **International Support**: Country badges and filtering by location
- **Real-time Status**: Online indicators and verification badges

### 🌟 Interactive Elements
- **Fake Call Notifications**: Realistic incoming call notifications with haptic feedback
- **Match Counter**: Live match counter with pulsing animations
- **Action Buttons**: Like, super like, chat, and decline actions
- **Smooth Animations**: Beautiful transitions and micro-interactions

### 🎨 Design Features
- **Modern UI**: Clean, minimalist design inspired by Notion and Linear
- **Dark/Light Mode**: Full theme support with system preference detection
- **Responsive Design**: Optimized for all screen sizes
- **Romantic Color Palette**: Pink/rose accent colors for dating theme

### 📱 Screens
- **Discover**: Grid view of profiles with country filtering
- **Matches**: Swipe cards for existing matches
- **Messages**: Conversation list (placeholder)
- **Profile**: User profile and settings
- **User Details**: Comprehensive profile view with photo gallery

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/shohanux1/dating-app.git
   cd dating-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - Scan the QR code with Expo Go app (iOS/Android)
   - Press `i` for iOS simulator
   - Press `a` for Android emulator

## 📁 Project Structure

```
dating-app/
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Discover page
│   │   ├── matches.tsx    # Matches page
│   │   ├── messages.tsx   # Messages page
│   │   └── profile.tsx    # Profile page
│   ├── login.tsx          # Login screen
│   ├── signup.tsx         # Signup screen
│   └── user-details/      # User detail pages
├── components/            # Reusable components
│   ├── ui/               # UI components
│   └── FakeCallNotification.tsx
├── constants/            # App constants
│   └── Colors.ts         # Color schemes
├── hooks/               # Custom hooks
│   └── useColorScheme.ts
└── assets/              # Static assets
```

## 🎨 Design System

### Colors
- **Primary**: Romantic pink/rose (`#FF6B9D`)
- **Success**: Green for online status (`#4CAF50`)
- **Background**: Neutral grays with warm undertones
- **Text**: High contrast for accessibility

### Typography
- **Headers**: Bold, modern sans-serif
- **Body**: Clean, readable text
- **Captions**: Smaller, secondary information

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Consistent styling with hover states
- **Badges**: Country flags and verification indicators

## 🔧 Technical Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **Icons**: Expo Vector Icons (Ionicons)
- **Audio**: Expo AV for sound effects
- **Haptics**: Expo Haptics for feedback
- **Styling**: React Native StyleSheet
- **TypeScript**: Full type safety

## 🌍 International Features

### Country Support
- **Bangladesh** 🇧🇩
- **India** 🇮🇳
- **USA** 🇺🇸
- **Pakistan** 🇵🇰
- **UK** 🇬🇧
- **Spain** 🇪🇸
- **Japan** 🇯🇵
- **Brazil** 🇧🇷

### Localization Ready
- Country-specific content
- Cultural considerations
- Easy to add more countries

## 📱 Fake Call System

### Features
- **Random Timing**: Calls appear at random intervals
- **Multiple Callers**: 4 different fake callers
- **Call Types**: Voice and video calls
- **Haptic Feedback**: Realistic phone vibrations
- **Auto Management**: Calls automatically end and dismiss

### Callers
- **Sarah**: Marketing Manager, Bangladesh
- **Priya**: Visual Artist, India
- **Jessica**: Fitness Enthusiast, USA
- **Emma**: Bookworm, UK

## 🎯 User Experience

### Discover Page
- Grid layout for efficient browsing
- Country filtering
- Profile cards with key information
- Quick like buttons

### Matches Page
- Swipe card interface
- Detailed match information
- Action buttons for interaction
- Mutual interests display

### User Details
- Full-screen profile view
- Photo gallery with navigation
- Comprehensive user information
- Interactive action buttons

## 🔮 Future Enhancements

### Planned Features
- **Real Authentication**: Firebase Auth integration
- **Chat System**: Real-time messaging
- **Push Notifications**: Actual push notifications
- **Photo Upload**: User photo management
- **Location Services**: Real location-based matching
- **Video Calls**: Actual video calling
- **Premium Features**: Subscription system

### Technical Improvements
- **State Management**: Redux or Zustand
- **API Integration**: Backend services
- **Database**: User data persistence
- **Analytics**: User behavior tracking
- **Testing**: Unit and integration tests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: Notion, Linear, Tinder, Bumble
- **Icons**: Expo Vector Icons
- **Images**: Unsplash for placeholder images
- **Community**: React Native and Expo communities

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the maintainers.

---

Made with ❤️ by [Your Name]
