import React, { useRef, useState } from 'react';
import { StyleSheet, SafeAreaView, Animated, View, useWindowDimensions } from 'react-native';
import { 
  useFonts, 
  Jost_300Light, 
  Jost_400Regular, 
  Jost_500Medium 
} from '@expo-google-fonts/jost';
import { 
  PlayfairDisplay_400Regular_Italic 
} from '@expo-google-fonts/playfair-display';

import { COLORS } from './constants/theme';
import Header from './components/Header';
import Hero from './components/Hero';
import Specialities from './components/Specialities';
import WipToast from './components/WipToast';

export default function App() {
  const [wipVisible, setWipVisible] = useState(false);
  const { height } = useWindowDimensions();
  const scrollY = useRef(new Animated.Value(0)).current;

  const [fontsLoaded] = useFonts({
    Jost_300Light,
    Jost_400Regular,
    Jost_500Medium,
    PlayfairDisplay_400Regular_Italic,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header scrollY={scrollY} onPedirCita={() => setWipVisible(true)} />

      <Animated.ScrollView 
        contentContainerStyle={styles.scrollContainer}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <View style={{ height: height, width: '100%', backgroundColor: COLORS.fondoCrema }} />
        <Hero onPedirCita={() => setWipVisible(true)} />
        <Specialities />
      </Animated.ScrollView>

      <WipToast visible={wipVisible} onClose={() => setWipVisible(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.fondoCrema,
  },
  scrollContainer: {
    flexGrow: 1,
  },
});
