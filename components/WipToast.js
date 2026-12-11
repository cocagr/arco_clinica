import React, { useEffect, useRef } from 'react';
import { Animated, Platform, TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS } from '../constants/theme';

export default function WipToast({ visible, onClose }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    if (!visible) return;

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      handleDismiss();
    }, 5000);

    return () => clearTimeout(timer);
  }, [visible]);

  const handleDismiss = () => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 16,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (onClose) onClose();
    });
  };

  if (!visible) return null;

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <Animated.View
        style={[
          styles.toast,
          { opacity, transform: [{ translateY }] },
        ]}
      >
        <View style={styles.content}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>WORK IN PROGRESS</Text>
          </View>
          <Text style={styles.title}>Cita online en desarrollo</Text>
          <Text style={styles.message}>
            Estamos ultimando la integración de nuestro sistema de reservas. Muy pronto podrás solicitar tu cita directamente desde aquí.
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleDismiss}
          style={styles.closeButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: Platform.OS === 'web' ? 'fixed' : 'absolute',
    bottom: 24,
    right: 24,
    left: 24,
    alignItems: 'flex-end',
    zIndex: 9999,
  },
  toast: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: COLORS.textoOscuro,
    borderRadius: 6,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
  content: {
    flex: 1,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.verdePiedra,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 3,
    marginBottom: 8,
  },
  badgeText: {
    color: COLORS.blanco,
    fontFamily: FONTS.medium,
    fontSize: 10,
    letterSpacing: 1.2,
  },
  title: {
    color: COLORS.blanco,
    fontFamily: FONTS.medium,
    fontSize: 15,
    marginBottom: 4,
  },
  message: {
    color: COLORS.fondoCrema,
    fontFamily: FONTS.regular,
    fontSize: 13,
    lineHeight: 19,
    opacity: 0.9,
  },
  closeButton: {
    padding: 4,
  },
  closeText: {
    color: COLORS.fondoCrema,
    fontFamily: FONTS.medium,
    fontSize: 14,
  },
});
