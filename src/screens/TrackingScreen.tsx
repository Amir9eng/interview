import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  Image,
  ScrollView,
} from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { CustomText } from '../components/CustomText';
import { MapPin } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

// ─── Constants ────────────────────────────────────────────────────────────────

// Lagos coordinates
const ORIGIN      = { latitude: 6.5244, longitude: 3.3792 };   // rider position
const DESTINATION = { latitude: 6.5750, longitude: 3.4250 };   // drop-off

// Curved route waypoints (simulates a road curve)
const ROUTE_COORDS = [
  { latitude: 6.5244, longitude: 3.3792 },
  { latitude: 6.5300, longitude: 3.3900 },
  { latitude: 6.5400, longitude: 3.4050 },
  { latitude: 6.5560, longitude: 3.4180 },
  { latitude: 6.5700, longitude: 3.4230 },
  { latitude: 6.5750, longitude: 3.4250 },
];

const MAP_REGION = {
  latitude: 6.5490,
  longitude: 3.4000,
  latitudeDelta: 0.075,
  longitudeDelta: 0.075,
};

// ─── Ripple animation component ──────────────────────────────────────────────

const RippleRings = () => {
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pulse = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 1600,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();

    pulse(ring1, 0);
    pulse(ring2, 600);
  }, []);

  const ringStyle = (anim: Animated.Value) => ({
    transform: [{ scale: anim.interpolate({ inputRange: [0, 1], outputRange: [1, 2.4] }) }],
    opacity: anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.5, 0.2, 0] }),
  });

  return (
    <View style={styles.rippleContainer}>
      <Animated.View style={[styles.rippleRing, ringStyle(ring1)]} />
      <Animated.View style={[styles.rippleRing, ringStyle(ring2)]} />
    </View>
  );
};

// ─── Rider marker ─────────────────────────────────────────────────────────────

const RiderMarker = () => (
  <View style={styles.riderMarkerWrapper}>
    <RippleRings />
    <View style={styles.riderAvatarRing}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face' }}
        style={styles.riderAvatar}
      />
    </View>
  </View>
);

// ─── Destination marker ───────────────────────────────────────────────────────

const DestinationMarker = () => (
  <View style={styles.destMarkerWrapper}>
    <View style={styles.destPin}>
      <View style={styles.destPinDot} />
    </View>
    <View style={styles.etaBubble}>
      <CustomText style={styles.etaText}>30 mins</CustomText>
    </View>
  </View>
);

// ─── Address pill (floating over map) ────────────────────────────────────────

const AddressPill = () => (
  <View style={styles.addressPill}>
    <View style={styles.addressDot} />
    <CustomText style={styles.addressText}>
      31, John Avenue, olabisi estate, Lekki, Lagos
    </CustomText>
  </View>
);

// ─── Runner avatars row ───────────────────────────────────────────────────────

const RunnerAvatars = () => {
  const urls = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=48&h=48&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=48&h=48&fit=crop&crop=face',
  ];
  return (
    <View style={styles.runnersRow}>
      <CustomText style={styles.runnersText}>3 runners viewing request...</CustomText>
      <View style={styles.avatarStack}>
        {urls.map((url, i) => (
          <View
            key={i}
            style={[styles.stackedAvatarRing, { marginLeft: i === 0 ? 0 : -10, zIndex: 3 - i }]}
          >
            <Image source={{ uri: url }} style={styles.stackedAvatar} />
          </View>
        ))}
      </View>
    </View>
  );
};

// ─── Main Screen ──────────────────────────────────────────────────────────────

export const TrackingScreen = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>

      {/* ── Full-screen map ── */}
      <MapView
        style={styles.map}
        provider={PROVIDER_DEFAULT}
        initialRegion={MAP_REGION}
        showsUserLocation={false}
        showsPointsOfInterest={false}
        showsBuildings={false}
      >
        {/* Route polyline — thick dark navy */}
        <Polyline
          coordinates={ROUTE_COORDS}
          strokeColor="#1C1F3A"
          strokeWidth={5}
          lineCap="round"
          lineJoin="round"
        />

        {/* Rider marker with ripple */}
        <Marker coordinate={ORIGIN} anchor={{ x: 0.5, y: 0.5 }}>
          <RiderMarker />
        </Marker>

        {/* Destination marker + ETA bubble */}
        <Marker coordinate={DESTINATION} anchor={{ x: 0.5, y: 1 }}>
          <DestinationMarker />
        </Marker>
      </MapView>

      {/* ── Floating address pill ── */}
      <View style={[styles.addressLayer, { top: insets.top + 12 }]}>
        <AddressPill />
      </View>

      {/* ── Bottom sheet ── */}
      <View style={styles.sheet}>
        {/* Drag handle */}
        <View style={styles.dragHandle} />

        <ScrollView
          contentContainerStyle={styles.sheetContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Runners row */}
          <RunnerAvatars />

          {/* Waiting card — blue-tinted */}
          <View style={styles.waitingCard}>
            {/* Map/image placeholder — grey rounded rect */}
            <View style={styles.waitingImagePlaceholder} />
            <CustomText style={styles.waitingTitle}>
              Don't worry it will only take a minute
            </CustomText>
            <CustomText style={styles.waitingSubtitle}>Please be patient...</CustomText>
          </View>

          {/* Pick-up address row */}
          <View style={styles.pickupSection}>
            <CustomText style={styles.pickupLabel}>Pick-up Address</CustomText>
            <View style={styles.pickupRow}>
              <View style={styles.pickupIconWrap}>
                <MapPin size={18} color="#3B82F6" strokeWidth={2} />
              </View>
              <CustomText style={styles.pickupName}>Kingdom Hall</CustomText>
              <View style={styles.amountPill}>
                <CustomText style={styles.amountNaira}>₦</CustomText>
                <CustomText style={styles.amountValue}>60,000</CustomText>
              </View>
            </View>
          </View>

          {/* Cancel button — soft pink */}
          <TouchableOpacity
            style={styles.cancelBtn}
            activeOpacity={0.8}
            onPress={() => navigation.goBack()}
          >
            <CustomText style={styles.cancelText}>Cancel</CustomText>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const SHEET_HEIGHT = height * 0.5;
const NAVY = '#1C1F3A';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#E8F0FE',
  },

  // Map
  map: {
    width,
    height,
    position: 'absolute',
    top: 0,
    left: 0,
  },

  // Floating address pill
  addressLayer: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 20,
  },
  addressPill: {
    backgroundColor: '#fff',
    borderRadius: 50,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 10,
    elevation: 6,
  },
  addressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#3B82F6',
    marginRight: 10,
    flexShrink: 0,
  },
  addressText: {
    fontSize: 13,
    color: '#1C1F3A',
    fontWeight: '500',
    flex: 1,
  },

  // Rider marker
  riderMarkerWrapper: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rippleContainer: {
    position: 'absolute',
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rippleRing: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: '#3B82F6',
    backgroundColor: 'rgba(59,130,246,0.1)',
  },
  riderAvatarRing: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 3,
    borderColor: '#fff',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 6,
  },
  riderAvatar: {
    width: 40,
    height: 40,
  },

  // Destination marker
  destMarkerWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  destPin: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: NAVY,
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 5,
  },
  destPinDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  etaBubble: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  etaText: {
    fontSize: 13,
    fontWeight: '700',
    color: NAVY,
  },

  // Bottom sheet
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: SHEET_HEIGHT,
    backgroundColor: '#fff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: -4 },
    shadowRadius: 20,
    elevation: 20,
  },
  dragHandle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
    marginTop: 10,
    marginBottom: 4,
  },
  sheetContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    paddingTop: 8,
  },

  // Runners row
  runnersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  runnersText: {
    fontSize: 13,
    color: '#6B7280',
    fontStyle: 'italic',
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stackedAvatarRing: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#fff',
    overflow: 'hidden',
    backgroundColor: '#E5E7EB',
  },
  stackedAvatar: {
    width: 28,
    height: 28,
  },

  // Waiting card
  waitingCard: {
    backgroundColor: '#EEF4FF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 18,
  },
  waitingImagePlaceholder: {
    width: '100%',
    height: 140,
    backgroundColor: '#D1D5DB',
    borderRadius: 12,
  },
  waitingTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1C1F3A',
    textAlign: 'center',
    marginTop: 14,
    marginHorizontal: 16,
    lineHeight: 22,
  },
  waitingSubtitle: {
    fontSize: 13,
    color: '#9CA3AF',
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: 4,
    marginBottom: 16,
  },

  // Pick-up section
  pickupSection: {
    marginBottom: 18,
  },
  pickupLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
    marginBottom: 10,
  },
  pickupRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pickupIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EEF4FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  pickupName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1F3A',
    flex: 1,
  },
  amountPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF4FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 2,
  },
  amountNaira: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '700',
  },
  amountValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1C1F3A',
  },

  // Cancel button
  cancelBtn: {
    backgroundColor: '#FFE4E6',
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: 'center',
  },
  cancelText: {
    color: '#E11D48',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});