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
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { CustomText } from '../components/CustomText';
import { MapPin } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

const MAP_HEIGHT  = height * 0.54;
const SHEET_HEIGHT = height * 0.5;
const NAVY = '#1C1F3A';

// ─── Ripple rings ─────────────────────────────────────────────────────────────

const RippleRings = () => {
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;
  const ring3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pulse = (anim: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, { toValue: 1, duration: 2000, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 0, duration: 0,    useNativeDriver: true }),
        ])
      ).start();
    pulse(ring1, 0);
    pulse(ring2, 500);
    pulse(ring3, 1000);
  }, []);

  const ringStyle = (anim: Animated.Value) => ({
    transform: [{ scale: anim.interpolate({ inputRange: [0, 1], outputRange: [1, 3.2] }) }],
    opacity:   anim.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0.55, 0.18, 0] }),
  });

  return (
    <View style={styles.rippleWrap}>
      <Animated.View style={[styles.rippleRing, ringStyle(ring1)]} />
      <Animated.View style={[styles.rippleRing, ringStyle(ring2)]} />
      <Animated.View style={[styles.rippleRing, ringStyle(ring3)]} />
    </View>
  );
};

// ─── Rider marker ─────────────────────────────────────────────────────────────

const RiderMarker = () => (
  <View style={styles.riderOuter}>
    <RippleRings />
    <View style={styles.riderAvatarRing}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' }}
        style={styles.riderImg}
      />
    </View>
  </View>
);

// ─── Destination pin + speech bubble ─────────────────────────────────────────
//
//   ●   ← navy teardrop pin (circle + pointed bottom)
//   |   ← short stem
//   △   ← upward triangle caret (white, points to pin)
//  [30 mins]  ← white rounded bubble
//
const DestinationMarker = () => (
  <View style={styles.destWrapper}>

    {/* Teardrop pin: circle on top, sharp point at bottom */}
    <View style={styles.destPinOuter}>
      {/* White inner dot */}
      <View style={styles.destPinInner} />
    </View>
    {/* The "point" of the teardrop */}
    <View style={styles.destPinTail} />

    {/* Short gap */}
    <View style={{ height: 4 }} />

    {/* ETA bubble with upward triangle caret */}
    <View style={styles.etaContainer}>
      {/* Triangle pointing UP toward the pin */}
      <View style={styles.etaTriangle} />
      <View style={styles.etaBubble}>
        <CustomText style={styles.etaText}>30 mins</CustomText>
      </View>
    </View>

  </View>
);

// ─── Address pill ─────────────────────────────────────────────────────────────

const AddressPill = () => (
  /* Thick white outer border = white wrapper with padding */
  <View style={styles.addressOuter}>
    <View style={styles.addressInner}>
      <View style={styles.addressDot} />
      <CustomText style={styles.addressText}>
        31, John Avenue, olabisi estate, Lekki, Lagos
      </CustomText>
    </View>
  </View>
);

// ─── Runner avatars ───────────────────────────────────────────────────────────

const RunnerAvatars = () => (
  <View style={styles.runnersRow}>
    <CustomText style={styles.runnersText}>3 runners viewing request...</CustomText>
    <View style={styles.avatarStack}>
      {[0, 1, 2].map((i) => (
        <View
          key={i}
          style={[styles.runnerRing, { marginLeft: i === 0 ? 0 : -10, zIndex: 3 - i }]}
        />
      ))}
    </View>
  </View>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────

export const TrackingScreen = () => {
  const navigation = useNavigation<any>();
  const insets     = useSafeAreaInsets();

  // Rider position: ~23% from left, ~72% down the map
  const riderX = width * 0.23;
  const riderY = MAP_HEIGHT * 0.72;

  // Destination position: ~87% from left, ~30% down the map
  const destX = width * 0.87;
  const destY = MAP_HEIGHT * 0.28;

  return (
    <View style={styles.container}>

      {/* ══ MAP ZONE ══ */}
      <View style={[styles.mapZone, { height: MAP_HEIGHT }]}>
        {/* Light blue map background */}
        <View style={[StyleSheet.absoluteFillObject, styles.mapBg]} />

        {/* SVG route line — connects rider center to destination pin center */}
        <Svg
          width={width}
          height={MAP_HEIGHT}
          style={StyleSheet.absoluteFillObject}
          pointerEvents="none"
        >
          <Path
            d={`
              M ${riderX} ${riderY}
              C ${riderX + width * 0.15} ${riderY + 10},
                ${riderX + width * 0.28} ${riderY - MAP_HEIGHT * 0.10},
                ${riderX + width * 0.38} ${riderY - MAP_HEIGHT * 0.18}
              C ${riderX + width * 0.48} ${riderY - MAP_HEIGHT * 0.26},
                ${destX - width * 0.12}  ${destY + MAP_HEIGHT * 0.14},
                ${destX}                 ${destY + 15}
            `}
            stroke={NAVY}
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>

        {/* Rider marker (centered on riderX, riderY) */}
        <View style={[styles.absMarker, { left: riderX - 32, top: riderY - 32 }]}>
          <RiderMarker />
        </View>

        {/* Destination marker — pin head centered at destX, top edge at destY */}
        {/* left: destX - 60 centers the 120px wrapper so pin circle sits exactly on destX */}
        <View style={[styles.absMarker, { left: destX - 60, top: destY - 15 }]}>
          <DestinationMarker />
        </View>
      </View>

      {/* ── Floating address pill ── */}
      <View style={[styles.addressLayer, { top: insets.top + 14 }]}>
        <AddressPill />
      </View>

      {/* ══ BOTTOM SHEET ══ */}
      <View style={[styles.sheet, { height: SHEET_HEIGHT }]}>
        <View style={styles.dragHandle} />

        <ScrollView
          contentContainerStyle={styles.sheetContent}
          showsVerticalScrollIndicator={false}
        >
          <RunnerAvatars />

          {/* Waiting card */}
          <View style={styles.waitingCard}>
            <View style={styles.waitingImg} />
            <CustomText style={styles.waitingTitle}>
              Don't worry it will only take a minute
            </CustomText>
            <CustomText style={styles.waitingSub}>Please be patient...</CustomText>
          </View>

          {/* Pick-up address */}
          <View style={styles.pickupSection}>
            <CustomText style={styles.pickupLabel}>Pick-up Address</CustomText>
            <View style={styles.pickupRow}>
              <View style={styles.pickupIcon}>
                <MapPin size={18} color="#3B82F6" strokeWidth={2} />
              </View>
              <CustomText style={styles.pickupName}>Kingdom Hall</CustomText>
              <View style={styles.amountPill}>
                <View style={styles.nairaCircle}>
                  <CustomText style={styles.nairaText}>₦</CustomText>
                </View>
                <CustomText style={styles.amountValue}>60,000</CustomText>
              </View>
            </View>
          </View>

          {/* Cancel */}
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

const styles = StyleSheet.create({

  container: { flex: 1, backgroundColor: '#C9DCF0' },

  // Map
  mapZone: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    overflow: 'hidden',
  },
  mapBg: { backgroundColor: '#D6E8F5' },
  absMarker: { position: 'absolute' },

  // Address pill — thick white outer border via wrapper padding
  addressLayer: {
    position: 'absolute',
    left: 16, right: 16,
    zIndex: 30,
  },
  addressOuter: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 6,                    // thick white border effect
    borderWidth: 6,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.13,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 14,
    elevation: 8,
  },
  addressInner: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressDot: {
    width: 11, height: 11, borderRadius: 6,
    backgroundColor: '#3B82F6',
    marginRight: 12, flexShrink: 0,
  },
  addressText: {
    fontSize: 14, color: NAVY, fontWeight: '500', flex: 1,
  },

  // Ripple
  rippleWrap: {
    position: 'absolute',
    width: 80, height: 80,
    alignItems: 'center', justifyContent: 'center',
  },
  rippleRing: {
    position: 'absolute',
    width: 52, height: 52, borderRadius: 26,
    borderWidth: 1.5,
    borderColor: 'rgba(59,130,246,0.5)',
    backgroundColor: 'rgba(59,130,246,0.07)',
  },

  // Rider
  riderOuter: {
    width: 64, height: 64,
    alignItems: 'center', justifyContent: 'center',
  },
  riderAvatarRing: {
    width: 44, height: 44, borderRadius: 22,
    borderWidth: 3, borderColor: '#fff',
    overflow: 'hidden',
    backgroundColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 8,
  },
  riderImg: { width: 38, height: 38 },

  // Destination — teardrop pin
  destWrapper: { alignItems: 'center', width: 120 },

  // The round head of the pin
  destPinOuter: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: NAVY,
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 8,
    zIndex: 2,
  },
  destPinInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  // The pointy bottom tail of the teardrop (downward triangle)
  destPinTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: NAVY,
    marginTop: -2,               // overlap slightly with circle for seamless join
    zIndex: 1,
  },

  destStem: { width: 0, height: 0 }, // no longer needed, kept to avoid missing key errors

  // ETA bubble
  etaContainer: { alignItems: 'center' },
  // Upward triangle caret — white, points up toward the pin tail above
  etaTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 9,
    borderRightWidth: 9,
    borderBottomWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#fff',
    // pull it right against the bubble so they look connected
    marginBottom: -1,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: -1 },
    shadowRadius: 2,
    elevation: 4,
  },
  etaBubble: {
    backgroundColor: '#fff',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 5,
  },
  etaText: {
    fontSize: 14,
    fontWeight: '800',
    color: NAVY,
  },

  // Sheet
  sheet: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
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
    width: 48, height: 5, borderRadius: 3,
    backgroundColor: '#D1D5DB',
    marginTop: 10, marginBottom: 6,
  },
  sheetContent: {
    paddingHorizontal: 20,
    paddingBottom: 36,
    paddingTop: 6,
  },

  // Runners
  runnersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  runnersText: { fontSize: 13, color: '#6B7280', fontStyle: 'italic' },
  avatarStack: { flexDirection: 'row', alignItems: 'center' },
  runnerRing: {
    width: 34, height: 34, borderRadius: 17,
    borderWidth: 2, borderColor: '#fff',
    backgroundColor: '#D1D5DB',
  },

  // Waiting card
  waitingCard: {
    backgroundColor: '#EEF4FF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 18,
  },
  waitingImg: {
    width: '100%', height: 138,
    backgroundColor: '#D1D5DB',
    borderRadius: 12,
  },
  waitingTitle: {
    fontSize: 16, fontWeight: '700', color: NAVY,
    textAlign: 'center',
    marginTop: 14, marginHorizontal: 16, lineHeight: 23,
  },
  waitingSub: {
    fontSize: 13, color: '#6B7280',
    textAlign: 'center',
    marginTop: 6, marginBottom: 16,
  },

  // Pick-up section
  pickupSection: { marginBottom: 18 },
  pickupLabel: { fontSize: 12, color: '#9CA3AF', marginBottom: 8, fontWeight: '600' },
  pickupRow: { flexDirection: 'row', alignItems: 'center' },
  pickupIcon: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#EFF6FF',
    alignItems: 'center', justifyContent: 'center',
    marginRight: 10,
  },
  pickupName: { fontSize: 15, fontWeight: '600', color: NAVY, flex: 1 },
  amountPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    paddingRight: 10,
    overflow: 'hidden',
  },
  nairaCircle: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: NAVY,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 6,
  },
  nairaText: { fontSize: 13, fontWeight: '700', color: '#fff' },
  amountValue: { fontSize: 13, fontWeight: '700', color: NAVY },

  // Cancel button
  cancelBtn: {
    backgroundColor: '#FEE2E2',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 4,
  },
  cancelText: { fontSize: 15, fontWeight: '700', color: '#EF4444' },
});