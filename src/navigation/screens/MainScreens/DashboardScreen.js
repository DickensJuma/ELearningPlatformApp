import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet, 
  TextInput,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const COLORS = {
    primary: '#3498db',
    secondary: '#2ecc71',
    background: '#f7f9fc',
    text: '#2c3e50',
    white: '#ffffff',
    gray: '#95a5a6',
    error: '#e74c3c'
  };

  // Comprehensive Styles
const styles = StyleSheet.create({
    // Define comprehensive styles for all components
    container: {
      flex: 1,
      backgroundColor: COLORS.background
    },
    // Add more styles for each component
    loginButton: {
      backgroundColor: COLORS.primary,
      padding: 15,
      borderRadius: 10,
      alignItems: 'center',
      marginTop: 20
    },
    // Continue with more styles...
  });
  
  
export const DashboardScreen = ({ navigation }) => {
    const [userData, setUserData] = useState(null);
    const [courses, setCourses] = useState([]);
  
    useEffect(() => {
      const fetchData = async () => {
        try {
          // Fetch user data
          const storedUser = await AsyncStorage.getItem('userData');
          setUserData(JSON.parse(storedUser));
  
          // Fetch courses
          const response = await axios.get('/api/courses');
          setCourses(response.data);
        } catch (error) {
          console.error('Dashboard fetch error', error);
        }
      };
  
      fetchData();
    }, []);
  
    const renderCourseCard = (course) => (
      <TouchableOpacity 
        key={course.id}
        style={styles.courseCard}
        onPress={() => navigation.navigate('CourseDetail', { courseId: course.id })}
      >
        <View style={styles.courseCardHeader}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.courseProgress}>
            {course.completedModules}/{course.totalModules} Modules
          </Text>
        </View>
        <View style={styles.progressBarContainer}>
          <View 
            style={[
              styles.progressBar, 
              { 
                width: `${(course.completedModules/course.totalModules) * 100}%`,
                backgroundColor: COLORS.primary
              }
            ]} 
          />
        </View>
      </TouchableOpacity>
    );
  
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.dashboardHeader}>
            <View>
              <Text style={styles.welcomeText}>
                Hello, {userData?.name || 'Learner'}
              </Text>
              <Text style={styles.subheaderText}>
                Ready to continue learning?
              </Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              <Image 
                source={{ uri: userData?.avatar }} 
                style={styles.profileAvatar} 
              />
            </TouchableOpacity>
          </View>
  
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>My Courses</Text>
            {courses.map(renderCourseCard)}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  };