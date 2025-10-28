import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';
import { Ionicons } from '@expo/vector-icons';
import ConfettiCannon from 'react-native-confetti-cannon';

type CongratulationsNavProp = StackNavigationProp<RootStackParamList, 'Congratulations'>;

interface Props {
  navigation: CongratulationsNavProp;
}

export default function CongratulationsScreen({ navigation }: Props) {
  const confettiRef = useRef<ConfettiCannon>(null);

  useEffect(() => {
    setTimeout(() => {
      if (confettiRef.current) {
        confettiRef.current.start();
      }
    }, 100);
  }, []);

  return (
    <View style={styles.container}>
      <ConfettiCannon
        ref={confettiRef}
        count={200}
        origin={{x: -10, y: 0}}
        autoStart={false}
        fadeOut={true}
        explosionSpeed={350}
        fallSpeed={3000}
        colors={['#ff6f00', '#E5784C', '#fff', '#00b6b2']}
      />
      <View style={styles.content}>
        <Image 
          source={require('../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>
          Congratulations! 🎉
        </Text>
        <Text style={styles.subtitle}>
          You're enrolled and ready to learn!
        </Text>

        <View style={styles.whatsNextContainer}>
          <Text style={styles.whatsNextTitle}>What's Next?</Text>
          <View style={styles.stepContainer}>
            <Ionicons name="mail-outline" size={24} color="#00b6b2" />
            <Text style={styles.stepText}>Check your email for enrollment confirmation</Text>
          </View>
          <View style={styles.stepContainer}>
            <Ionicons name="calendar-outline" size={24} color="#00b6b2" />
            <Text style={styles.stepText}>Your classes start soon</Text>
          </View>
          <View style={styles.stepContainer}>
            <Ionicons name="school-outline" size={24} color="#00b6b2" />
            <Text style={styles.stepText}>Get ready to unlock your potential</Text>
          </View>
          <View style={styles.stepContainer}>
            <Ionicons name="trophy-outline" size={24} color="#00b6b2" />
            <Text style={styles.stepText}>Your journey to success begins now!</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('MainTabs')}
        >
          <Text style={styles.buttonText}>Start Learning</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00b6b2',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 40,
  },
  whatsNextContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    marginBottom: 24,
  },
  whatsNextTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00b6b2',
    marginBottom: 20,
    textAlign: 'center',
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
    flex: 1,
  },
  button: {
    backgroundColor: '#ff6f00',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 10,
    width: '100%',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});