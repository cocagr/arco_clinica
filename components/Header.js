import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, useWindowDimensions, Animated } from 'react-native';
import { COLORS, FONTS } from '../constants/theme';

export default function Header({ scrollY, onPedirCita }) {
  const { width, height } = useWindowDimensions();
  const isMobile = width < 768;

  const SCROLL_DISTANCE = isMobile ? height * 0.4 : height * 0.6; 

  const logoScale = scrollY.interpolate({
    inputRange: [0, SCROLL_DISTANCE],
    outputRange: [isMobile ? 2.2 : 3.5, 1], 
    extrapolate: 'clamp',
  });

  const logoTranslateY = scrollY.interpolate({
    inputRange: [0, SCROLL_DISTANCE],
    outputRange: [(height / 2) - (isMobile ? 60 : 80), 0],
    extrapolate: 'clamp',
  });

  const paddingLeft = width * 0.05;
  const logoEstimatedWidth = 80; // Ancho aproximado del texto
  const moveX = (width / 2) - paddingLeft - (logoEstimatedWidth / 2);

  const logoTranslateX = scrollY.interpolate({
    inputRange: [0, SCROLL_DISTANCE],
    outputRange: [moveX, 0],
    extrapolate: 'clamp',
  });

  const menuOpacity = scrollY.interpolate({
    inputRange: [SCROLL_DISTANCE * 0.5, SCROLL_DISTANCE],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const bgOpacity = scrollY.interpolate({
    inputRange: [SCROLL_DISTANCE * 0.8, SCROLL_DISTANCE],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.headerWrapper} pointerEvents="box-none">
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: COLORS.fondoCrema, opacity: bgOpacity }]} />
      
      <View style={styles.navbar}>
        <Animated.View 
          style={[
            styles.logoContainer,
            {
              transform: [
                { translateX: logoTranslateX },
                { translateY: logoTranslateY },
                { scale: logoScale }
              ]
            }
          ]}
        >
          <Text style={styles.brandName}>ARCO</Text>
          <Text style={styles.brandSub}>CLÍNICA</Text>
        </Animated.View>

        {!isMobile && (
          <Animated.View style={[styles.navLinks, { opacity: menuOpacity }]} pointerEvents={menuOpacity === 0 ? 'none' : 'auto'}>
            <TouchableOpacity><Text style={styles.navText}>Especialidades</Text></TouchableOpacity>
            <TouchableOpacity><Text style={styles.navText}>Filosofía</Text></TouchableOpacity>
            <TouchableOpacity><Text style={styles.navText}>Instalaciones</Text></TouchableOpacity>
            <TouchableOpacity><Text style={styles.navText}>Contacto</Text></TouchableOpacity>
          </Animated.View>
        )}

        <Animated.View style={{ opacity: menuOpacity }} pointerEvents={menuOpacity === 0 ? 'none' : 'auto'}>
          <TouchableOpacity 
            onPress={onPedirCita}
            style={[styles.btnPrimary, isMobile && styles.btnPrimaryMobile]}
          >
            <Text style={[styles.btnPrimaryText, isMobile && styles.btnPrimaryTextMobile]}>
              {isMobile ? 'Cita' : 'Pedir Cita'}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingVertical: 15,
  },
  logoContainer: {
    alignItems: 'flex-start',
    transformOrigin: 'center left',
  },
  brandName: {
    fontFamily: FONTS.light,
    fontSize: 22,
    letterSpacing: 4,
    color: COLORS.textoOscuro,
  },
  brandSub: {
    fontFamily: FONTS.regular,
    fontSize: 10,
    letterSpacing: 3,
    color: COLORS.textoSuave,
  },
  navLinks: {
    flexDirection: 'row',
    gap: 30,
  },
  navText: {
    fontFamily: FONTS.regular,
    fontSize: 15,
    color: COLORS.textoOscuro,
  },
  btnPrimary: {
    backgroundColor: COLORS.verdePiedra,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 4,
  },
  btnPrimaryMobile: {
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  btnPrimaryText: {
    color: COLORS.blanco,
    fontFamily: FONTS.medium,
    fontSize: 13,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  btnPrimaryTextMobile: {
    fontSize: 11,
  }
});
