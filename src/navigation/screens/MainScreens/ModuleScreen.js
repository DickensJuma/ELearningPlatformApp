import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ModuleScreen = ({ route }) => {
  const { moduleName, moduleContent } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{moduleName}</Text>
      <Text style={styles.content}>{moduleContent}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f7f9fc',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  content: {
    fontSize: 16,
    color: '#34495e',
  },
});

export default ModuleScreen;
