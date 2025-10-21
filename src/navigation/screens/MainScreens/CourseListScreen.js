import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const CourseListScreen = ({ navigation }) => {
  const courses = [
    { id: '1', name: 'React Native Basics', description: 'Learn the basics of React Native' },
    { id: '2', name: 'Advanced JavaScript', description: 'Master JavaScript concepts' },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.courseItem}
            onPress={() =>
              navigation.navigate('CourseDetail', {
                courseName: item.name,
                courseId: item.id,
              })
            }
          >
            <Text style={styles.courseTitle}>{item.name}</Text>
            <Text style={styles.courseDescription}>{item.description}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f7f9fc',
  },
  courseItem: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    marginBottom: 8,
    elevation: 2,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  courseDescription: {
    fontSize: 14,
    color: '#7f8c8d',
  },
});

export default CourseListScreen;
