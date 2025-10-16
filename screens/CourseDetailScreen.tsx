import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';
import { Ionicons } from '@expo/vector-icons';

type CourseDetailRouteProp = RouteProp<RootStackParamList, 'CourseDetail'>;
type CourseDetailNavProp = StackNavigationProp<RootStackParamList, 'CourseDetail'>;

interface Props {
  route: CourseDetailRouteProp;
  navigation: CourseDetailNavProp;
}

export default function CourseDetailScreen({ route, navigation }: Props) {
  const { course } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Title & Duration */}
        <Text style={styles.title}>
          {course.title} ({course.duration})
        </Text>

        {/* Rating */}
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={18} color="#FFD700" />
          <Text style={styles.ratingText}>
            {course.rating} ({course.reviews} reviews)
          </Text>
        </View>

        {/* Overview */}
        <Text style={styles.sectionTitle}>Overview</Text>
        {course.fullDescription.split('. ').map((sentence: string, index: number) => (
          <Text key={index} style={styles.description}>
            {sentence.trim()}
            {sentence.trim().endsWith('.') ? '' : '.'}
          </Text>
        ))}

        {/* What You'll Learn */}
        <Text style={styles.sectionTitle}>What You'll Learn:</Text>
        {course.learnList.map((item: string, index: number) => (
          <View key={index} style={styles.learnItem}>
            <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
            <Text style={styles.learnText}>{item}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <Text style={styles.price}>R{course.price}</Text>
        <Text style={styles.paymentText}>One-time payment</Text>
        <TouchableOpacity 
          style={styles.enrollButton}
          onPress={() => {
            navigation.navigate('MainTabs' as any, { 
              screen: 'Calculator' 
            });
          }}
        >
          <Text style={styles.enrollText}>Enroll Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 16,flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginTop: 50, marginHorizontal: 16 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginVertical: 6 },
  ratingText: { marginLeft: 6, fontSize: 14, color: '#555' },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 16, marginBottom: 8, marginHorizontal: 16 },
  description: { fontSize: 14, lineHeight: 22, color: '#333', marginHorizontal: 16, marginBottom: 12, textAlign: 'justify' },
  learnItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, marginHorizontal: 16 },
  learnText: { marginLeft: 8, fontSize: 14, color: '#333' },
  bottomBar: { flexDirection: 'row', alignItems: 'center', padding: 16, borderTopWidth: 1, borderColor: '#eee', backgroundColor: '#fff' },
  price: { fontSize: 20, fontWeight: 'bold', color: '#000', flex: 1 },
  paymentText: { fontSize: 12, color: '#555', position: 'absolute', bottom: 4, left: 16 },
  enrollButton: { backgroundColor: '#00b6b2', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  enrollText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});