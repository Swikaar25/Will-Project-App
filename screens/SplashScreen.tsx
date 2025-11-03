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
//something

type SplashNavProp = StackNavigationProp<RootStackParamList, 'Splash'>;


interface Props {
  navigation: SplashNavProp;
}

const { width, height } = Dimensions.get('window');

interface ParticleProps {
  index: number;
}

const Particle: React.FC<ParticleProps> = () => {
  const translateY = useRef(new Animated.Value(Math.random() * height)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = () => {
      const dur = (Math.random() * 3 + 2) * 1000;
      Animated.loop(
        Animated.parallel([
          Animated.timing(translateY, {
            toValue: Math.random() * height,
            duration: dur,
            useNativeDriver: true,
            easing: Easing.linear,
          }),
          Animated.sequence([
            Animated.timing(opacity, {
              toValue: 0.5,
              duration: dur / 2,
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: dur / 2,
              useNativeDriver: true,
            }),
          ]),
        ])
      ).start();
    };

    const delay = setTimeout(() => animate(), Math.random() * 2000);
    return () => clearTimeout(delay);
  }, [translateY, opacity]);

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          left: Math.random() * width,
          transform: [{ translateY }, { scale: Math.random() * 0.5 + 0.5 }],
          opacity,
        },
      ]}
    />
  );
};

interface LoadingDotProps {
  delay: number;
}

const LoadingDot: React.FC<LoadingDotProps> = ({ delay }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const animate = () => {
      Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(scale, { toValue: 1.5, duration: 500, useNativeDriver: true }),
            Animated.timing(scale, { toValue: 1, duration: 500, useNativeDriver: true }),
          ]),
          Animated.sequence([
            Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 0.5, duration: 500, useNativeDriver: true }),
          ]),
        ])
      ).start();
    };

    const timeout = setTimeout(() => animate(), delay);
    return () => clearTimeout(timeout);
  }, [scale, opacity, delay]);

  return <Animated.View style={[styles.loadingDot, { transform: [{ scale }], opacity }]} />;
};

export default function SplashScreen({ navigation }: Props) {
  const [stage, setStage] = useState(0);

  const logoScale = useRef(new Animated.Value(0)).current;
  const logoRotate = useRef(new Animated.Value(-180)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoFloat = useRef(new Animated.Value(0)).current;
  const sloganOpacity = useRef(new Animated.Value(0)).current;
  const sloganY = useRef(new Animated.Value(30)).current;
  const loadingOpacity = useRef(new Animated.Value(0)).current;
  const glowOpacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 2000),
      setTimeout(() => setStage(3), 3500),
      setTimeout(() => navigation.replace('MainTabs' as any), 5500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [navigation]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowOpacity, { toValue: 0.6, duration: 1500, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
        Animated.timing(glowOpacity, { toValue: 0.3, duration: 1500, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
      ])
    ).start();
  }, [glowOpacity]);

  useEffect(() => {
    if (stage >= 1) {
      Animated.parallel([
        Animated.timing(logoScale, { toValue: 1, duration: 1000, useNativeDriver: true, easing: Easing.out(Easing.ease) }),
        Animated.timing(logoRotate, { toValue: 0, duration: 1000, useNativeDriver: true, easing: Easing.out(Easing.ease) }),
        Animated.timing(logoOpacity, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ]).start(() => {
        Animated.loop(
          Animated.sequence([
            Animated.timing(logoFloat, { toValue: -10, duration: 1500, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
            Animated.timing(logoFloat, { toValue: 0, duration: 1500, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
          ])
        ).start();
      });
    }
  }, [stage, logoScale, logoRotate, logoOpacity, logoFloat]);

  useEffect(() => {
    if (stage >= 2) {
      Animated.parallel([
        Animated.timing(sloganOpacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(sloganY, { toValue: 0, duration: 800, useNativeDriver: true }),
      ]).start();
    }
  }, [stage, sloganOpacity, sloganY]);

  useEffect(() => {
    if (stage >= 3) {
      Animated.timing(loadingOpacity, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    }
  }, [stage, loadingOpacity]);

  const logoRotateInterpolate = logoRotate.interpolate({
    inputRange: [-180, 0],
    outputRange: ['-180deg', '0deg'],
  });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#94471aff', '#ce4712ff', '#ac4910ff']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.particleContainer}>
          {[...Array(20)].map((_, i) => (
            <Particle key={i} index={i} />
          ))}
        </View>

        <Animated.View style={[styles.glowEffect, { opacity: glowOpacity }]} />

        <View style={styles.content}>
          <Animated.View
            style={[
              styles.logoContainer,
              {
                transform: [{ scale: logoScale }, { rotate: logoRotateInterpolate }, { translateY: logoFloat }],
                opacity: logoOpacity,
              },
            ]}
          >
            <LinearGradient colors={['#fffbeb', '#fed7aa']} style={styles.logoBackground} />
            <Image source={Logo} style={styles.logo} resizeMode="contain" />
          </Animated.View>

          {stage >= 2 && (
            <Animated.View style={[styles.sloganContainer, { opacity: sloganOpacity, transform: [{ translateY: sloganY }] }]}>
              <Text style={styles.sloganTop}>UNLOCK YOUR</Text>
              <Text style={styles.sloganBottom}>FULL POTENTIAL</Text>
              <View style={styles.decorativeLine} />
            </Animated.View>
          )}

          {stage >= 3 && (
            <Animated.View style={[styles.loadingContainer, { opacity: loadingOpacity }]}>
              {[0, 1, 2].map((i) => (
                <LoadingDot key={i} delay={i * 200} />
              ))}
            </Animated.View>
          )}
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  particleContainer: { ...StyleSheet.absoluteFillObject },
  particle: {
    position: 'absolute',
    width: 8,
    height: 8,
    backgroundColor: 'rgba(251, 191, 36, 0.2)',
    borderRadius: 4,
  },
  glowEffect: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(217, 119, 6, 0.2)' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 },
  logoContainer: { width: 224, height: 224, justifyContent: 'center', alignItems: 'center', marginBottom: 48 },
  logoBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 112,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 20,
  },
  logo: { width: '80%', height: '80%', borderRadius: 112 },
  sloganContainer: { alignItems: 'center' },
  sloganTop: { fontSize: 20, fontWeight: '300', color: '#fef3c7', letterSpacing: 8, textAlign: 'center', marginBottom: 16 },
  sloganBottom: { fontSize: 20, fontWeight: '600', color: '#fcd34d', letterSpacing: 8, textAlign: 'center' },
  decorativeLine: { width: 200, height: 1, backgroundColor: '#fbbf24', marginTop: 24, opacity: 0.6 },
  loadingContainer: { position: 'absolute', bottom: 64, flexDirection: 'row' },
  loadingDot: { width: 12, height: 12, backgroundColor: '#fbbf24', borderRadius: 6, marginHorizontal: 4 },
});
