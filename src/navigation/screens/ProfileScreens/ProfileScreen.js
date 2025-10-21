import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet, 
  TextInput,
  Alert,
  FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import DocumentPicker from 'react-native-document-picker';
import RNFetchBlob from 'rn-fetch-blob';
import { launchImageLibrary } from 'react-native-image-picker';
import QRCode from 'react-native-qrcode-svg';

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


export const ProfileScreen = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('userData');
        setUserData(JSON.parse(storedUser));
      } catch (error) {
        console.error('Profile data fetch error', error);
      }
    };

    fetchUserData();
  }, []);

  const handleImageUpload = () => {
    const options = {
      mediaType: 'photo',
      maxWidth: 500,
      maxHeight: 500,
      quality: 0.7
    };

    launchImageLibrary(options, async (response) => {
      if (response.didCancel) return;
      
      if (response.assets && response.assets.length > 0) {
        const asset = response.assets[0];
        
        try {
          // Upload to server
          const formData = new FormData();
          formData.append('profile', {
            uri: asset.uri,
            type: asset.type,
            name: asset.fileName
          });

          const uploadResponse = await axios.post('/api/upload-profile', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
          });

          // Update local state
          setProfileImage(uploadResponse.data.imageUrl);
          
          // Update user data
          const updatedUserData = {
            ...userData,
            avatar: uploadResponse.data.imageUrl
          };
          
          await AsyncStorage.setItem('userData', JSON.stringify(updatedUserData));
          setUserData(updatedUserData);
        } catch (error) {
          Alert.alert('Upload Failed', 'Unable to upload profile picture');
        }
      }
    });
  };

  const handleLogout = async () => {
    try {
      // Clear local storage
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');

      // Navigate to login
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }]
      });
    } catch (error) {
      console.error('Logout error', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.profileHeader}>
          <TouchableOpacity onPress={handleImageUpload}>
            <Image 
              source={{ 
                uri: userData?.avatar || 'https://via.placeholder.com/150' 
              }}
              style={styles.profileAvatar}
            />
            <View style={styles.editAvatarOverlay}>
              <Icon name="edit" size={20} color={COLORS.white} />
            </View>
          </TouchableOpacity>
          
          <Text style={styles.profileName}>{userData?.name}</Text>
          <Text style={styles.profileEmail}>{userData?.email}</Text>
        </View>

        <View style={styles.profileMenuContainer}>
          <TouchableOpacity 
            style={styles.profileMenuItem}
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Icon name="edit" size={20} color={COLORS.primary} />
            <Text style={styles.profileMenuText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.profileMenuItem}
            onPress={() => navigation.navigate('Downloads')}
          >
            <Icon name="download" size={20} color={COLORS.primary} />
            <Text style={styles.profileMenuText}>Downloads</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.profileMenuItem}
            onPress={() => navigation.navigate('Certificate')}
          >
            <Icon name="award" size={20} color={COLORS.primary} />
            <Text style={styles.profileMenuText}>Certificates</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.profileMenuItem}
            onPress={handleLogout}
          >
            <Icon name="log-out" size={20} color={COLORS.error} />
            <Text style={[styles.profileMenuText, { color: COLORS.error }]}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};