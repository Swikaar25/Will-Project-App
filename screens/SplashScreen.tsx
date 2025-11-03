import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  Animated,
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';
import Logo from '../assets/logo.png';

/*--CODE ATTRIBUTION--*/
/*--TITLE: TypeScript Object Types--*/
/*--AUTHOR: W3Schools--*/
/*--DATE: Accessed 2025--*/
/*--VERSION: Current--*/
/*--AVAILABLE: https://www.w3schools.com/typescript/typescript_object_types.php--*/

// Define navigation prop type for Splash screen
type SplashNavProp = StackNavigationProp<RootStackParamList, 'Splash'>;

// Props interface for SplashScreen component
interface Props {
  navigation: SplashNavProp; // Navigation object from React Navigation
}

// Get device dimensions for responsive layout
const { width, height } = Dimensions.get('window');

// Props interface for Particle component
interface ParticleProps {
  index: number; // Index of particle for unique key
}

/*--CODE ATTRIBUTION--*/
/*--TITLE: React Components--*/
/*--AUTHOR: W3Schools--*/
/*--DATE: Accessed 2025--*/
/*--VERSION: Current--*/
/*--AVAILABLE: https://www.w3schools.com/react/react_components.asp--*/

// Particle component - creates animated floating particles in background
const Particle: React.FC<ParticleProps> = () => {
  // Animated values for particle movement and visibility
  const translateY = useRef(new Animated.Value(Math.random() * height)).current; // Vertical position
  const opacity = useRef(new Animated.Value(0)).current; // Transparency

  /*--CODE ATTRIBUTION--*/
  /*--TITLE: React useEffect Hook--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/react/react_useeffect.asp--*/

  useEffect(() => {
    // Animate particle floating and fading
    const animate = () => {
      const dur = (Math.random() * 3 + 2) * 1000; // Random duration between 2-5 seconds
      Animated.loop( // Loop animation infinitely
        Animated.parallel([ // Run animations simultaneously
          Animated.timing(translateY, { // Vertical movement
            toValue: Math.random() * height, // Random target position
            duration: dur,
            useNativeDriver: true, // Use native driver for performance
            easing: Easing.linear, // Linear easing
          }),
          Animated.sequence([ // Sequential fade in/out
            Animated.timing(opacity, { // Fade in
              toValue: 0.5,
              duration: dur / 2,
              useNativeDriver: true,
            }),
            Animated.timing(opacity, { // Fade out
              toValue: 0,
              duration: dur / 2,
              useNativeDriver: true,
            }),
          ]),
        ])
      ).start();
    };

    // Start animation after random delay
    const delay = setTimeout(() => animate(), Math.random() * 2000);
    return () => clearTimeout(delay); // Cleanup timeout on unmount
  }, [translateY, opacity]);

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          left: Math.random() * width, // Random horizontal position
          transform: [{ translateY }, { scale: Math.random() * 0.5 + 0.5 }], // Apply vertical movement and random scale
          opacity, // Apply opacity animation
        },
      ]}
    />
  );
};

// Props interface for LoadingDot component
interface LoadingDotProps {
  delay: number; // Delay before animation starts
}

// LoadingDot component - creates pulsing loading indicator dots
const LoadingDot: React.FC<LoadingDotProps> = ({ delay }) => {
  // Animated values for dot pulsing effect
  const scale = useRef(new Animated.Value(1)).current; // Size scale
  const opacity = useRef(new Animated.Value(0.5)).current; // Transparency

  useEffect(() => {
    // Animate dot pulsing
    const animate = () => {
      Animated.loop( // Loop animation infinitely
        Animated.parallel([ // Run animations simultaneously
          Animated.sequence([ // Scale up and down
            Animated.timing(scale, { toValue: 1.5, duration: 500, useNativeDriver: true }), // Grow
            Animated.timing(scale, { toValue: 1, duration: 500, useNativeDriver: true }), // Shrink
          ]),
          Animated.sequence([ // Fade in and out
            Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }), // Fade in
            Animated.timing(opacity, { toValue: 0.5, duration: 500, useNativeDriver: true }), // Fade out
          ]),
        ])
      ).start();
    };

    // Start animation after specified delay
    const timeout = setTimeout(() => animate(), delay);
    return () => clearTimeout(timeout); // Cleanup timeout on unmount
  }, [scale, opacity, delay]);

  return <Animated.View style={[styles.loadingDot, { transform: [{ scale }], opacity }]} />;
};

/*--CODE ATTRIBUTION--*/
/*--TITLE: TypeScript Functions--*/
/*--AUTHOR: W3Schools--*/
/*--DATE: Accessed 2025--*/
/*--VERSION: Current--*/
/*--AVAILABLE: https://www.w3schools.com/typescript/typescript_functions.php--*/

// Main SplashScreen component - displays animated splash screen on app launch
export default function SplashScreen({ navigation }: Props) {
  /*--CODE ATTRIBUTION--*/
  /*--TITLE: React useState Hook--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/react/react_usestate.asp--*/

  const [stage, setStage] = useState(0); // Current animation stage (0-3)

  // Animated values for logo animations
  const logoScale = useRef(new Animated.Value(0)).current; // Logo size scale
  const logoRotate = useRef(new Animated.Value(-180)).current; // Logo rotation angle
  const logoOpacity = useRef(new Animated.Value(0)).current; // Logo transparency
  const logoFloat = useRef(new Animated.Value(0)).current; // Logo floating movement
  
  // Animated values for slogan animations
  const sloganOpacity = useRef(new Animated.Value(0)).current; // Slogan transparency
  const sloganY = useRef(new Animated.Value(30)).current; // Slogan vertical position
  
  // Animated values for loading indicator
  const loadingOpacity = useRef(new Animated.Value(0)).current; // Loading dots transparency
  const glowOpacity = useRef(new Animated.Value(0.3)).current; // Background glow effect

  /*--CODE ATTRIBUTION--*/
  /*--TITLE: React useEffect Hook--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/react/react_useeffect.asp--*/

  // Manage splash screen stages and navigation timing
  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500),   // Stage 1: Show logo (0.5s)
      setTimeout(() => setStage(2), 2000),  // Stage 2: Show slogan (2s)
      setTimeout(() => setStage(3), 3500),  // Stage 3: Show loading (3.5s)
      setTimeout(() => navigation.replace('MainTabs' as any), 5500), // Navigate to main app (5.5s)
    ];
    return () => timers.forEach(clearTimeout); // Cleanup all timers on unmount
  }, [navigation]);

  // Animate background glow effect
  useEffect(() => {
    Animated.loop( // Loop animation infinitely
      Animated.sequence([ // Sequential glow brightening/dimming
        Animated.timing(glowOpacity, { 
          toValue: 0.6, // Brighten
          duration: 1500, 
          useNativeDriver: true, 
          easing: Easing.inOut(Easing.ease) 
        }),
        Animated.timing(glowOpacity, { 
          toValue: 0.3, // Dim
          duration: 1500, 
          useNativeDriver: true, 
          easing: Easing.inOut(Easing.ease) 
        }),
      ])
    ).start();
  }, [glowOpacity]);

  // Animate logo entrance (Stage 1)
  useEffect(() => {
    if (stage >= 1) {
      Animated.parallel([ // Run animations simultaneously
        Animated.timing(logoScale, { // Scale up from 0 to 1
          toValue: 1, 
          duration: 1000, 
          useNativeDriver: true, 
          easing: Easing.out(Easing.ease) 
        }),
        Animated.timing(logoRotate, { // Rotate from -180 to 0 degrees
          toValue: 0, 
          duration: 1000, 
          useNativeDriver: true, 
          easing: Easing.out(Easing.ease) 
        }),
        Animated.timing(logoOpacity, { // Fade in from 0 to 1
          toValue: 1, 
          duration: 1000, 
          useNativeDriver: true 
        }),
      ]).start(() => {
        // After logo appears, start floating animation
        Animated.loop( // Loop animation infinitely
          Animated.sequence([ // Sequential up/down movement
            Animated.timing(logoFloat, { 
              toValue: -10, // Move up
              duration: 1500, 
              useNativeDriver: true, 
              easing: Easing.inOut(Easing.ease) 
            }),
            Animated.timing(logoFloat, { 
              toValue: 0, // Move down
              duration: 1500, 
              useNativeDriver: true, 
              easing: Easing.inOut(Easing.ease) 
            }),
          ])
        ).start();
      });
    }
  }, [stage, logoScale, logoRotate, logoOpacity, logoFloat]);

  // Animate slogan entrance (Stage 2)
  useEffect(() => {
    if (stage >= 2) {
      Animated.parallel([ // Run animations simultaneously
        Animated.timing(sloganOpacity, { // Fade in
          toValue: 1, 
          duration: 800, 
          useNativeDriver: true 
        }),
        Animated.timing(sloganY, { // Slide up from below
          toValue: 0, 
          duration: 800, 
          useNativeDriver: true 
        }),
      ]).start();
    }
  }, [stage, sloganOpacity, sloganY]);

  // Animate loading indicator entrance (Stage 3)
  useEffect(() => {
    if (stage >= 3) {
      Animated.timing(loadingOpacity, { // Fade in
        toValue: 1, 
        duration: 400, 
        useNativeDriver: true 
      }).start();
    }
  }, [stage, loadingOpacity]);

  // Convert rotation value to degrees for transform
  const logoRotateInterpolate = logoRotate.interpolate({
    inputRange: [-180, 0], // Input range
    outputRange: ['-180deg', '0deg'], // Output range in degrees
  });

  /*--CODE ATTRIBUTION--*/
  /*--TITLE: React Conditional Rendering--*/
  /*--AUTHOR: W3Schools--*/
  /*--DATE: Accessed 2025--*/
  /*--VERSION: Current--*/
  /*--AVAILABLE: https://www.w3schools.com/react/react_conditional_rendering.asp--*/

  return (
    <View style={styles.container}>
      {/* Background gradient */}
      <LinearGradient
        colors={['#94471aff', '#ce4712ff', '#ac4910ff']} // Orange to brown gradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {/* Animated particles background */}
        <View style={styles.particleContainer}>
          {[...Array(20)].map((_, i) => (
            <Particle key={i} index={i} />
          ))}
        </View>

        {/* Animated glow effect overlay */}
        <Animated.View style={[styles.glowEffect, { opacity: glowOpacity }]} />

        {/* Main content */}
        <View style={styles.content}>
          {/* Animated logo */}
          <Animated.View
            style={[
              styles.logoContainer,
              {
                transform: [
                  { scale: logoScale }, // Scale animation
                  { rotate: logoRotateInterpolate }, // Rotation animation
                  { translateY: logoFloat } // Floating animation
                ],
                opacity: logoOpacity, // Fade animation
              },
            ]}
          >
            {/* Logo background with gradient */}
            <LinearGradient colors={['#fffbeb', '#fed7aa']} style={styles.logoBackground} />
            {/* Logo image */}
            <Image source={Logo} style={styles.logo} resizeMode="contain" />
          </Animated.View>

          {/* Slogan text (appears in stage 2) */}
          {stage >= 2 && (
            <Animated.View style={[styles.sloganContainer, { opacity: sloganOpacity, transform: [{ translateY: sloganY }] }]}>
              <Text style={styles.sloganTop}>UNLOCK YOUR</Text>
              <Text style={styles.sloganBottom}>FULL POTENTIAL</Text>
              <View style={styles.decorativeLine} />
            </Animated.View>
          )}

          {/* Loading indicator (appears in stage 3) */}
          {stage >= 3 && (
            <Animated.View style={[styles.loadingContainer, { opacity: loadingOpacity }]}>
              {[0, 1, 2].map((i) => (
                <LoadingDot key={i} delay={i * 200} /> // Stagger animation by 200ms
              ))}
            </Animated.View>
          )}
        </View>
      </LinearGradient>
    </View>
  );
}

/*--CODE ATTRIBUTION--*/
/*--TITLE: React CSS Styling--*/
/*--AUTHOR: W3Schools--*/
/*--DATE: Accessed 2025--*/
/*--VERSION: Current--*/
/*--AVAILABLE: https://www.w3schools.com/react/react_css.asp--*/

const styles = StyleSheet.create({
  container: { flex: 1 }, // Full screen container
  gradient: { flex: 1, justifyContent: 'center', alignItems: 'center' }, // Gradient background
  particleContainer: { ...StyleSheet.absoluteFillObject }, // Absolute position to fill screen
  particle: { // Individual particle styling
    position: 'absolute',
    width: 8,
    height: 8,
    backgroundColor: 'rgba(251, 191, 36, 0.2)', // Semi-transparent yellow
    borderRadius: 4, // Circular shape
  },
  glowEffect: { // Background glow overlay
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(217, 119, 6, 0.2)' // Semi-transparent orange
  },
  content: { // Main content container
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingHorizontal: 32 
  },
  logoContainer: { // Logo wrapper
    width: 224, 
    height: 224, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 48 
  },
  logoBackground: { // Logo background gradient
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 112, // Circular
    shadowColor: '#000', // Shadow properties
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 20, // Android shadow
  },
  logo: { // Logo image
    width: '80%', 
    height: '80%', 
    borderRadius: 112 
  },
  sloganContainer: { alignItems: 'center' }, // Slogan wrapper
  sloganTop: { // Top slogan text
    fontSize: 20, 
    fontWeight: '300', 
    color: '#fef3c7', // Light cream
    letterSpacing: 8, // Wide letter spacing
    textAlign: 'center', 
    marginBottom: 16 
  },
  sloganBottom: { // Bottom slogan text
    fontSize: 20, 
    fontWeight: '600', 
    color: '#fcd34d', // Golden yellow
    letterSpacing: 8, 
    textAlign: 'center' 
  },
  decorativeLine: { // Decorative line under slogan
    width: 200, 
    height: 1, 
    backgroundColor: '#fbbf24', // Golden
    marginTop: 24, 
    opacity: 0.6 
  },
  loadingContainer: { // Loading indicator wrapper
    position: 'absolute', 
    bottom: 64, 
    flexDirection: 'row' 
  },
  loadingDot: { // Individual loading dot
    width: 12, 
    height: 12, 
    backgroundColor: '#fbbf24', // Golden
    borderRadius: 6, // Circular
    marginHorizontal: 4 
  },
});

