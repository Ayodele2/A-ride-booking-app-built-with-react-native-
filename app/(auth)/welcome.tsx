import CustomButton from "@/components/CustomButton";
import { onboarding } from "@/constants";
import { router } from "expo-router";
import { JSX, useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  Platform,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Swiper from "react-native-swiper";

// Theme Configuration
const THEME = {
  colors: {
    primary: '#6B46C1',      // Purple 600
    secondary: '#8B5CF6',    // Purple 500
    tertiary: '#A855F7',     // Purple 500
    accent: '#3B82F6',       // Blue 500
    background: '#1E1B4B',   // Indigo 900
    surface: '#312E81',      // Indigo 800
    onSurface: '#F8FAFC',    // Slate 50
    onSurfaceVariant: '#CBD5E1', // Slate 300
    overlay: 'rgba(59, 3, 87, 0.8)',
    glass: 'rgba(139, 92, 246, 0.1)',
  },
  shadows: {
    small: {
      shadowColor: '#6B46C1',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
    medium: {
      shadowColor: '#6B46C1',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 6,
    },
  }
};

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

/**
 * Main Onboarding Component
 * 
 * @returns {JSX.Element} The rendered onboarding screen
 */
const OnboardingScreen = (): JSX.Element => {
  // Refs and State Management
  const swiperRef = useRef<Swiper>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  
  // Computed Values
  const isLastSlide = activeIndex === onboarding.length - 1;
  const progressPercentage = ((activeIndex + 1) / onboarding.length) * 100;

  /**
   * Initialize component with fade-in animation
   */
  useEffect(() => {
    // Set status bar style for immersive experience
    StatusBar.setBarStyle('light-content', true);
    if (Platform.OS === 'android') {
      StatusBar.setBackgroundColor('transparent', true);
      StatusBar.setTranslucent(true);
    }
  }, []);

  /**
   * Handle skip action with fade animation
   * Navigates directly to sign-up screen
   */
  const handleSkip = useCallback(async () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      router.replace("/(auth)/sign-up");
    });
  }, [fadeAnim]);

  /**
   * Handle next action with smooth transition
   * Advances to next slide or navigates to sign-up on last slide
   */
  const handleNext = useCallback(() => {
    if (isLastSlide) {
      handleSkip();
    } else {
      swiperRef.current?.scrollBy(1);
    }
  }, [isLastSlide, handleSkip]);

  /**
   * Handle slide index change
   * Updates active index state for UI updates
   * 
   * @param {number} index - New active slide index
   */
  const handleIndexChanged = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  /**
   * Render individual slide content
   * 
   * @param {Object} item - Onboarding item data
   * @param {number} index - Slide index
   * @returns {JSX.Element} Rendered slide component
   */
  const renderSlide = useCallback((item: any, index: number) => (
    <View 
      key={item.id}
      className="flex-1 relative"
      accessibilityLabel={`Slide ${index + 1} of ${onboarding.length}: ${item.title}`}
    >
      {/* Background Image with Overlay */}
      <View className="absolute inset-0">
        <Image
          source={item.image}
          className="w-full h-full"
          resizeMode="cover"
          // accessibilityLabel={item.title}
        />
        {/* Gradient Overlay for Better Text Readability */}
        <View 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(
              180deg, 
              rgba(30, 27, 75, 0.3) 0%, 
              rgba(59, 3, 87, 0.7) 70%, 
              rgba(30, 27, 75, 0.95) 100%
            )`
          }}
        />
      </View>

      {/* Content Overlay */}
      <View className="flex-1 justify-end pb-32 px-6">
        {/* Glass Morphism Content Card */}
        <View 
          className="rounded-3xl p-6 mb-6"
          style={{
            backgroundColor: THEME.colors.glass,
            backdropFilter: 'blur(20px)',
            borderWidth: 1,
            borderColor: 'rgba(139, 92, 246, 0.2)',
            ...THEME.shadows.medium,
          }}
        >
          {/* Title */}
          <Text 
            className="text-3xl font-bold text-white mb-3 text-center"
            style={{ 
              textShadowColor: 'rgba(0, 0, 0, 0.3)',
              textShadowOffset: { width: 0, height: 2 },
              textShadowRadius: 4
            }}
          >
            {item.title}
          </Text>
          
          {/* Description */}
          {item.description && (
            <Text 
              className="text-lg text-slate-200 text-center leading-6"
              style={{ opacity: 0.9 }}
            >
              {item.description}
            </Text>
          )}
        </View>
      </View>
    </View>
  ), []);

  /**
   * Render custom pagination dots
   * 
   * @returns {JSX.Element} Custom pagination component
   */
  const renderPagination = useCallback(() => (
    <View className="absolute bottom-36 left-0 right-0 flex-row justify-center items-center px-6">
      {/* Animated Progress Bar */}
      <View 
        className="h-1 rounded-full mr-4 flex-1 max-w-24"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
      >
        <View
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${progressPercentage}%`,
            backgroundColor: THEME.colors.accent
          }}
        />
      </View>
      
      {/* Slide Counter */}
      <Text 
        className="text-white font-medium text-sm"
        style={{ opacity: 0.8 }}
      >
        {activeIndex + 1} / {onboarding.length}
      </Text>
    </View>
  ), [activeIndex, progressPercentage]);

  // Handle Empty Onboarding Data
  if (!onboarding || onboarding.length === 0) {
    return (
      <SafeAreaView 
        className="flex-1 items-center justify-center px-6"
        style={{ backgroundColor: THEME.colors.background }}
      >
        <View 
          className="rounded-3xl p-8 w-full max-w-sm"
          style={{
            backgroundColor: THEME.colors.glass,
            borderWidth: 1,
            borderColor: 'rgba(139, 92, 246, 0.2)',
            ...THEME.shadows.medium,
          }}
        >
          <Text className="text-white text-xl font-bold text-center mb-4">
            Welcome!
          </Text>
          <Text className="text-slate-300 text-center mb-6 leading-6">
            No onboarding content available, but you can still get started with our amazing app.
          </Text>
          <CustomButton
            title="Get Started"
            onPress={handleSkip}
            className="w-full"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <Animated.View 
      className="flex-1"
      style={{ 
        backgroundColor: THEME.colors.background,
        opacity: fadeAnim 
      }}
    >
      {/* Skip Button - Glass Morphism Style */}
      <TouchableOpacity
        onPress={handleSkip}
        className="absolute top-12 right-6 z-20 rounded-full px-4 py-2"
        style={{
          backgroundColor: THEME.colors.glass,
          borderWidth: 1,
          borderColor: 'rgba(139, 92, 246, 0.3)',
          ...THEME.shadows.small,
        }}
        accessibilityLabel="Skip onboarding"
        accessibilityRole="button"
        accessibilityHint="Skip the onboarding process and go directly to sign up"
      >
        <Text 
          className="text-white font-semibold text-sm"
          style={{ opacity: 0.9 }}
        >
          Skip
        </Text>
      </TouchableOpacity>

      {/* Main Swiper Container */}
      <Swiper
        ref={swiperRef}
        loop={false}
        showsPagination={false}
        onIndexChanged={handleIndexChanged}
        accessibilityLabel={`Onboarding slides, ${onboarding.length} total`}
        scrollEnabled={true}
        removeClippedSubviews={false}
        style={{ backgroundColor: 'transparent' }}
      >
        {onboarding.map(renderSlide)}
      </Swiper>

      {/* Custom Pagination */}
      {renderPagination()}

      {/* Bottom Navigation Controls */}
      <View className="absolute bottom-0 left-0 right-0 pb-8 px-6">
        <SafeAreaView edges={['bottom']}>
          {/* Main Action Button */}
          <View
            className="rounded-2xl"
            style={{
              backgroundColor: THEME.colors.glass,
              borderWidth: 1,
              borderColor: 'rgba(139, 92, 246, 0.2)',
              ...THEME.shadows.medium,
            }}
          >
            <CustomButton
              title={isLastSlide ? "Get Started" : "Continue"}
              onPress={handleNext}
              className="w-full"
              style={{
                backgroundColor: THEME.colors.accent,
                borderRadius: 16,
              }}
              accessibilityLabel={
                isLastSlide
                  ? "Complete onboarding and get started with the app"
                  : `Continue to next slide, ${onboarding.length - activeIndex - 1} slides remaining`
              }
            />
          </View>
        </SafeAreaView>
      </View>
    </Animated.View>
  );
};

export default OnboardingScreen;

