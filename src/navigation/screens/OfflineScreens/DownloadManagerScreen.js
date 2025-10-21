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
  
export const DownloadManagerScreen = ({ route }) => {
    const [downloads, setDownloads] = useState([]);
    const { courseId } = route.params;
  
    useEffect(() => {
      const fetchDownloadableContent = async () => {
        try {
          const response = await axios.get(`/api/courses/${courseId}/downloadables`);
          setDownloads(response.data);
        } catch (error) {
          console.error('Download content fetch error', error);
        }
      };
  
      fetchDownloadableContent();
    }, [courseId]);
  
    const downloadFile = async (file) => {
      try {
        const { fs } = RNFetchBlob;
        const downloads = fs.dirs.DownloadDir;
        
        const configOptions = {
          fileCache: true,
          addAndroidDownloads: {
            useDownloadManager: true,
            notification: true,
            path: `${downloads}/${file.name}`,
            description: `Downloading ${file.name}`
          }
        };
  
        await RNFetchBlob
          .config(configOptions)
          .fetch('GET', file.url);
  
        Alert.alert('Download Complete', `${file.name} has been downloaded`);
      } catch (error) {
        Alert.alert('Download Failed', 'Unable to download file');
      }
    };
  
    const renderDownloadItem = ({ item }) => (
      <View style={styles.downloadItem}>
        <Text style={styles.downloadItemTitle}>{item.name}</Text>
        <TouchableOpacity 
          style={styles.downloadButton}
          onPress={() => downloadFile(item)}
        >
          <Icon name="download" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    );
  
    return (
      <SafeAreaView style={styles.container}>
        <FlatList
          data={downloads}
          renderItem={renderDownloadItem}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={
            <Text style={styles.emptyListText}>
              No downloadable content available
            </Text>
          }
        />
      </SafeAreaView>
    );
  };
  
  // 7. Certificate Screen
  export const CertificateScreen = () => {
    const [certificates, setCertificates] = useState([]);
  
    useEffect(() => {
      const fetchCertificates = async () => {
        try {
          const response = await axios.get('/api/certificates');
          setCertificates(response.data);
        } catch (error) {
          console.error('Certificates fetch error', error);
        }
      };
  
      fetchCertificates();
    }, []);
  
    const renderCertificate = (certificate) => {
      const generateQRCodeData = () => {
        return JSON.stringify({
          courseTitle: certificate.courseName,
          studentName: certificate.studentName,
          dateIssued: certificate.dateIssued
        });
      };
  
      return (
        <View style={styles.certificateContainer}>
          <Text style={styles.certificateTitle}>
            {certificate.courseName}
          </Text>
          <Text style={styles.certificateDetails}>
            Awarded to: {certificate.studentName}
          </Text>
          <Text style={styles.certificateDetails}>
            Date: {certificate.dateIssued}
          </Text>
          
          <View style={styles.qrCodeContainer}>
            <QRCode
              value={generateQRCodeData()}
              size={150}
            />
          </View>
  
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>
              Download Certificate
            </Text>
          </TouchableOpacity>
        </View>
      );
    };
  
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          {certificates.map(renderCertificate)}
        </ScrollView>
      </SafeAreaView>
    );
  };
  