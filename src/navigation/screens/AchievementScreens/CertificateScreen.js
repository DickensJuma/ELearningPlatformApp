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
  