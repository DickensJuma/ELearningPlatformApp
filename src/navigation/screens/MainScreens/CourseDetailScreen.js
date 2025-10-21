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
  
  
export const CourseDetailScreen = ({ route, navigation }) => {
    const { courseId } = route.params;
    const [course, setCourse] = useState(null);
    const [modules, setModules] = useState([]);
  
    useEffect(() => {
      const fetchCourseDetails = async () => {
        try {
          const courseResponse = await axios.get(`/api/courses/${courseId}`);
          const modulesResponse = await axios.get(`/api/courses/${courseId}/modules`);
          
          setCourse(courseResponse.data);
          setModules(modulesResponse.data);
        } catch (error) {
          Alert.alert('Error', 'Unable to load course details');
        }
      };
  
      fetchCourseDetails();
    }, [courseId]);
  
    const renderModule = (module) => (
      <TouchableOpacity 
        key={module.id}
        style={styles.moduleCard}
        onPress={() => navigation.navigate('Module', { moduleId: module.id })}
      >
        <View style={styles.moduleCardContent}>
          <Text style={styles.moduleTitle}>{module.title}</Text>
          <View style={styles.moduleDetails}>
            <Text style={styles.moduleDuration}>
              {module.duration} mins
            </Text>
            {module.completed && (
              <Icon 
                name="check-circle" 
                size={20} 
                color={COLORS.secondary} 
              />
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  
    if (!course) return <Text>Loading...</Text>;
  
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.courseDetailHeader}>
            <Text style={styles.courseDetailTitle}>{course.title}</Text>
            <Text style={styles.courseDetailInstructor}>
              By {course.instructor}
            </Text>
          </View>
  
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Course Modules</Text>
            {modules.map(renderModule)}
          </View>
  
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => navigation.navigate('DownloadManager', { courseId })}
          >
            <Text style={styles.primaryButtonText}>
              Download Course Content
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  };
  