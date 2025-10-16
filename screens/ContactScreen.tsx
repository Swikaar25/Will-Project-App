// src/screens/ContactScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

const venues = [
  {
    id: '1',
    name: 'Sandton Campus',
    address: '150 Rivonia Rd, Sandton, Johannesburg, 2196',
    maps: 'https://www.google.com/maps?q=150+Rivonia+Rd+Sandton+Johannesburg',
    image: 'https://i.postimg.cc/t4fj9Fmq/Picture4.png', // replace with your own
  },
  {
    id: '2',
    name: 'Soweto Campus',
    address: 'University of Johannesburg, Soweto Campus, Chris Hani Rd, Soweto, 1804',
    maps: 'https://www.google.com/maps?q=University+of+Johannesburg+Soweto+Campus',
    image: 'https://i.postimg.cc/jC0xqPjv/Picture5.png', // replace with your own
  },
  {
    id: '3',
    name: 'Rosebank Office',
    address: 'Rosebank Towers, 15 Biermann Ave, Rosebank, Johannesburg, 2196',
    maps: 'https://www.google.com/maps?q=Rosebank+Towers+Johannesburg',
    image: 'https://i.postimg.cc/cHk7z4Js/Picture6.png', // replace with your own
  },
];

export default function ContactScreen() {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header Section */}
      <View style={styles.headerCard}>
        <Text style={styles.mainTitle}>Empowering the Nation</Text>
        <Text style={styles.subtitle}>We're here to help you achieve your goals.</Text>
      </View>
      <TouchableOpacity
        style={styles.signUpButton}
        onPress={() => navigation.navigate('SignUp')}
      >
        <Text style={styles.signUpButtonText}>Sign Up</Text>
      </TouchableOpacity>

      {/* General Contact Section */}
      <View style={styles.contactSection}>
        <Text style={styles.sectionTitle}>General Contact</Text>
        <View style={styles.contactRow}>
          <Text style={styles.contactIcon}>📞</Text>
          <Text style={styles.contactText}>+27 81 313 8759</Text>
        </View>
        <View style={styles.contactRow}>
          <Text style={styles.contactIcon}>✉️</Text>
          <Text style={styles.contactText}>info@empoweringthenation.org</Text>
        </View>
      </View>

      {/* Venues Section */}
      <Text style={styles.venuesTitle}>Our Venues in Johannesburg</Text>

      {venues.map((venue) => (
        <View key={venue.id} style={styles.venueCard}>
          <Text style={styles.venueLocation}>Johannesburg - {venue.name}</Text>
          <Text style={styles.venueAddress}>{venue.address}</Text>

          {/* Venue Image */}
          <Image source={{ uri: venue.image }} style={styles.venueImage} resizeMode="cover" />

          {/* Directions Button */}
          <TouchableOpacity
            style={styles.directionsButton}
            onPress={() => Linking.openURL(venue.maps)}
          >
            <Text style={styles.directionsButtonText}>Get Directions →</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 16,
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32
  },
  headerCard: {
    backgroundColor: '#00b6b2',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8
  },
   signUpButton: {
     position: 'absolute',
    top: 18,
    right: 20,
    backgroundColor: '#00b6b2',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    zIndex: 20,
  },
  signUpButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  subtitle: {
    fontSize: 16,
    color: '#ffffff',
    textAlign: 'center',
    opacity: 0.9
  },
  contactSection: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  },
  contactIcon: {
    fontSize: 16,
    marginRight: 8,
    width: 24
  },
  contactText: {
    fontSize: 16,
    color: '#333333'
  },
  venuesTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
    marginTop: 8
  },
  venueCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  venueLocation: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8
  },
  venueAddress: {
    fontSize: 14,
    color: '#ffffff',
    marginBottom: 12,
    opacity: 0.9,
    lineHeight: 20
  },
  venueImage: {
    width: '100%',
    height: 140,
    borderRadius: 8,
    marginBottom: 12,
  },
  directionsButton: {
    backgroundColor: '#00b6b2',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8
  },
  directionsButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600'
  }
});
