import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  ImageBackground,
} from 'react-native';

import styles from '../styles/AppStyle';

export default function DetailScreen({ navigation }) {
  return (

    // 🌈 พื้นหลัง
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1518770660439-4636190af475'
      }}
      style={styles.background}
    >

      {/* 🔥 overlay ทำให้อ่านง่าย */}
      <View style={styles.overlayLight}>

        {/* 🟦 Header */}
        
        <View style={styles.centerCard}>

          <Text style={styles.headerTitle}>
            📡 เซ็นเซอร์ IoT
          </Text>

          <Text style={styles.text16}>
            เลือกอุปกรณ์เพื่อดูรายละเอียด
          </Text>

        </View>

        {/* 📱 Scroll Card */}
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/* 1 */}
          <TouchableOpacity
            style={styles.iotCard}
            onPress={() => navigation.navigate('next1')}
          >

            <Image
              style={styles.iotImage}
              source={{
                uri: 'https://raw.githubusercontent.com/Rachata031/image/main/ESP32-2_grande_08bdb9e7-3753-48a4-994d-317ba209a164_grande.jpg'
              }}
            />

            <Text style={styles.iotText}>1. ESP32</Text>

          </TouchableOpacity>

          {/* 2 */}
          <TouchableOpacity
            style={styles.iotCard}
            onPress={() => navigation.navigate('next2')}
          >

            <Image
              style={styles.iotImage}
              source={{
                uri: 'https://raw.githubusercontent.com/Rachata031/image/main/delay.jpg'
              }}
            />

            <Text style={styles.iotText}>2. Relay Module</Text>

          </TouchableOpacity>

          {/* 3 */}
          <TouchableOpacity
            style={styles.iotCard}
            onPress={() => navigation.navigate('next3')}
          >

            <Image
              style={styles.iotImage}
              source={{
                uri: 'https://raw.githubusercontent.com/Rachata031/image/main/tem.jpg'
              }}
            />

            <Text style={styles.iotText}>3. Temperature</Text>

          </TouchableOpacity>

          {/* 4 */}
          <TouchableOpacity
            style={styles.iotCard}
            onPress={() => navigation.navigate('next4')}
          >

            <Image
              style={styles.iotImage}
              source={{
                uri: 'https://raw.githubusercontent.com/Rachata031/image/main/lcd.png'
              }}
            />

            <Text style={styles.iotText}>4. LCD Display</Text>

          </TouchableOpacity>

          {/* 5 */}
          <TouchableOpacity
            style={styles.iotCard}
            onPress={() => navigation.navigate('next5')}
          >

            <Image
              style={styles.iotImage}
              source={{
                uri: 'https://raw.githubusercontent.com/Rachata031/image/main/ldr.jpg'
              }}
            />

            <Text style={styles.iotText}>5. LDR Sensor</Text>

          </TouchableOpacity>

        </ScrollView>

      </View>

    </ImageBackground>
  );
}