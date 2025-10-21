import React, { useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet, 
  TextInput 
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const DUMMY_DISCUSSIONS = [
  {
    id: '1',
    title: 'React Native Best Practices',
    author: 'John Doe',
    replies: 12,
    lastUpdated: '2 hours ago'
  },
  {
    id: '2',
    title: 'State Management in Mobile Apps',
    author: 'Jane Smith',
    replies: 8,
    lastUpdated: '1 day ago'
  }
];

const DiscussionForumScreen = ({ navigation }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const renderDiscussionItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.discussionItem}
      onPress={() => navigation.navigate('Chat', { userName: item.author })}
    >
      <View style={styles.discussionHeader}>
        <Text style={styles.discussionTitle}>{item.title}</Text>
        <Text style={styles.discussionReplies}>{item.replies} replies</Text>
      </View>
      <View style={styles.discussionFooter}>
        <Text style={styles.discussionAuthor}>By {item.author}</Text>
        <Text style={styles.discussionTime}>{item.lastUpdated}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#95a5a6" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search discussions"
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View>

      <FlatList
        data={DUMMY_DISCUSSIONS}
        renderItem={renderDiscussionItem}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No discussions found</Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.createDiscussionButton}>
        <Icon name="plus" size={24} color="white" />
        <Text style={styles.createDiscussionText}>Create Discussion</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    margin: 15,
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 50,
  },
  discussionItem: {
    backgroundColor: 'white',
    padding: 15,
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  discussionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  discussionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  discussionReplies: {
    color: '#3498db',
  },
  discussionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  discussionAuthor: {
    color: '#7f8c8d',
  },
  discussionTime: {
    color: '#7f8c8d',
  },
  createDiscussionButton: {
    flexDirection: 'row',
    backgroundColor: '#3498db',
    padding: 15,
    margin: 15,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createDiscussionText: {
    color: 'white',
    marginLeft: 10,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    color: '#7f8c8d',
    fontSize: 16,
  },
});

export default DiscussionForumScreen;