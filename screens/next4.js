import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';

import { Audio } from 'expo-av';
import styles from '../styles/AppStyle';
import { nextData } from '../data/data';

export default function Next1({ navigation }) {

  const item = nextData.find((i) => i.id === '4');

  const soundRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playSound = async () => {
    try {

      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
        setIsPlaying(false);
        return;
      }

      const { sound } = await Audio.Sound.createAsync(
        { uri: item.sound },
        { shouldPlay: true }
      );

      soundRef.current = sound;
      setIsPlaying(true);

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          sound.unloadAsync();
          soundRef.current = null;
          setIsPlaying(false);
        }
      });

    } catch (error) {
      console.log('เสียงมีปัญหา:', error);
    }
  };

  return (

    // 🌈 พื้นหลัง
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1518770660439-4636190af475'
      }}
      style={styles.background}
    >

      {/* 🔥 overlay */}
      <View style={styles.overlayLight}>

        {/* 📦 Card */}
        <View style={styles.centerCard}>

          <Text style={styles.headerText}>
            {item.title}
          </Text>

          <Image
            source={{ uri: item.image }}
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.text16}>
            {item.description}
          </Text>

          {/* 🎧 ปุ่มเสียง */}
          <TouchableOpacity
            style={styles.soundButton}
            onPress={playSound}
          >
            <Text style={styles.buttonText}>
              {isPlaying ? '⏹ หยุดเสียง' : '🔊 เล่นเสียง'}
            </Text>
          </TouchableOpacity>

          {/* 🔙 เมนู */}
          <View style={styles.row}>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => navigation.goBack()}
            >
              <Image
                style={styles.logomenu}
                source={require('../assets/back.png')}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => navigation.popToTop()}
            >
              <Image
                style={styles.logomenu}
                source={require('../assets/home.png')}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => navigation.navigate('next5')}
            >
              <Image
                style={styles.logomenu}
                source={require('../assets/next.png')}
              />
            </TouchableOpacity>

          </View>

        </View>

      </View>

    </ImageBackground>
  );
}