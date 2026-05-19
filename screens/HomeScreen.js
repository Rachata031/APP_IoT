import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import styles from '../styles/AppStyle';

export default function HomeScreen({ navigation }) {
  return (

    // 🌈 พื้นหลังสวย
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1523966211575-eb4a01e7dd51'
      }}
      style={styles.background}
    >

      {/* 🔵 กล่องเนื้อหา */}
      <View style={styles.overlay}>

        <View style={styles.card}>

          <Text style={styles.headerTitle}>
            📱 IoT Sensor App
          </Text>

          <Text style={styles.subtitle}>
            ระบบควบคุมและแสดงผลอุปกรณ์ IoT
          </Text>

        

        

          <Text style={styles.text20}>
            เริ่มต้นใช้งาน
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Detail')}
          >
            <Text style={styles.buttonText}>
              ไปหน้ารายละเอียด →
            </Text>
          </TouchableOpacity>
</View>
        </View>

     

    </ImageBackground>
  );
}