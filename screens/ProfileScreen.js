import React from 'react';
import styles from '../styles/AppStyle';

import {
  View,
  Text,
  Image,
  ImageBackground,
  ScrollView,
} from 'react-native';

export default function ProfileScreen() {
  return (

    // 🌈 พื้นหลัง
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085'
      }}
      style={styles.background}
    >

      {/* 🔥 overlay */}
      <View style={styles.overlayDark}>

        <ScrollView
          contentContainerStyle={styles.profileScroll}
          showsVerticalScrollIndicator={false}
        >

          {/* 🟦 Title */}
          
          <Text style={styles.profileTitle}>
            👨‍💻 ผู้จัดทำ
          </Text>

          {/* 👤 คนที่ 1 */}
          <View style={styles.profileCard}>

            <Image
              style={styles.profileImage}
              source={{
                uri: 'https://raw.githubusercontent.com/Rachata031/image/main/r.jpg'
              }}
            />

            <Text style={styles.name}>
              นาย รชต ทัดทอง
            </Text>

            <Text style={styles.profileText}>
              รหัสนักศึกษา: 368345221031
            </Text>

            <Text style={styles.profileText}>
              สาขา: DT36822N
            </Text>

          </View>

          {/* 👤 คนที่ 2 */}
          <View style={styles.profileCard}>

            <Image
              style={styles.profileImage}
              source={{
                uri: 'https://raw.githubusercontent.com/Rachata031/image/main/w.jpg'
              }}
            />

            <Text style={styles.name}>
              นาย วิศรุต อินโต
            </Text>

            <Text style={styles.profileText}>
              รหัสนักศึกษา: 368345221038
            </Text>

            <Text style={styles.profileText}>
              สาขา: DT36822N
            </Text>

          </View>

        </ScrollView>

      </View>

    </ImageBackground>
  );
}