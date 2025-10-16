import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

// ✅ Import the logo image
import Logo from '../assets/logo.png';

type SplashNavProp = StackNavigationProp<RootStackParamList, 'Splash'>;

interface Props {
  navigation: SplashNavProp;
}

export default function SplashScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image source={Logo} style={styles.logo} resizeMode="contain" />

      {/* Title */}
      <Text style={styles.title}>Unlock Your{'\n'}Potential</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        SkillUp Pro empowers domestic workers and gardeners with essential professional skills. 
        Learn at your own pace and advance your career.
      </Text>

      {/* Button */}
      <TouchableOpacity onPress={() => navigation.navigate('MainTabs')} style={styles.button}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#f7925b', // Solid background color (teal/blue)
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000000ff',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#000000ff',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    alignItems: 'center',
    elevation: 3, // adds shadow for Android
  },
  buttonText: {
    color: '#000000ff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
