import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Switch,
  Text,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, Search, Mic, MoreVertical } from 'lucide-react-native';

// Color constants matching the design exactly
const BLUE_HEADER = '#1074FD66';       // header top section
const DARK_BG = '#131313';           // main body background
const BLUE_ACCENT = '#3B5BDB';       // button, toggle
const BORDER_PURPLE = '#5B4FCF';     // search card border glow

const BackgroundVectors = () => {
  return (
    <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
      <Image source={require('../../assets/vector1.png')} style={[styles.bgVector, { top: 20, left: -20, width: 80, height: 80 }]} />
      <Image source={require('../../assets/vector2.png')} style={[styles.bgVector, { top: 120, right: -10, width: 100, height: 100 }]} />
      <Image source={require('../../assets/vector3.png')} style={[styles.bgVector, { top: 300, left: 30, width: 120, height: 120 }]} />
      <Image source={require('../../assets/vector4.png')} style={[styles.bgVector, { top: 400, right: 40, width: 90, height: 90 }]} />
      <Image source={require('../../assets/vector6.png')} style={[styles.bgVector, { top: 650, right: -20, width: 110, height: 110 }]} />
      <Image source={require('../../assets/vector7.png')} style={[styles.bgVector, { top: 180, left: 150, width: 60, height: 60 }]} />
      <Image source={require('../../assets/vector8.png')} style={[styles.bgVector, { top: 480, left: 120, width: 70, height: 70 }]} />
    </View>
  );
};

export const HomeScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const [makeMoneyEnabled, setMakeMoneyEnabled] = React.useState(true);

  return (
    <View style={[styles.outerContainer, { paddingTop: insets.top }]}>
      {/* ── BLUE HEADER SECTION ── */}
      <View style={styles.headerSection}>
        <View style={styles.header}>
          {/* Hamburger */}
          <TouchableOpacity style={styles.iconBtn}>
            <Image source={require('../../assets/menu.png')} style={{ width: 22, height: 22, tintColor: '#fff' }} />
          </TouchableOpacity>

          {/* Switch to Make Money pill */}
          <View style={styles.switchPill}>
            <Image
              source={require('../../assets/avatar.png')}
              style={styles.avatar}
            />
            <Text style={styles.switchLabel}>Switch to Make Money</Text>
            <Switch
              value={makeMoneyEnabled}
              onValueChange={setMakeMoneyEnabled}
              trackColor={{ false: '#555', true: '#1074FD' }}
              thumbColor="#fff"
              ios_backgroundColor="#555"
              style={{ transform: [{ scaleX: 0.75 }, { scaleY: 0.75 }] }}
            />
          </View>

          {/* Bell */}
          <TouchableOpacity style={styles.iconBtn}>
            <Bell color="#fff" size={20} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── DARK BODY ── */}
      <View style={styles.bodySection}>
        <BackgroundVectors />
        {/* Category bar – white card */}
        <View style={styles.categoryBar}>
          {/* Bike & Cashback pill */}
          <LinearGradient
            colors={['#1074FD', '#0D38CF']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.bikeCashbackContainer}
          >
            <View style={styles.bikeIconWrap}>
              <Image source={require('../../assets/bike.png')} style={{ width: 18, height: 18, resizeMode: 'contain', tintColor: '#fff' }} />
            </View>
            <View style={styles.cashbackPill}>
              <View style={styles.cashbackDot} />
              <Text style={styles.cashbackText}>Cashback:₦0.00</Text>
            </View>
          </LinearGradient>

          <View style={styles.categoryItem}>
            <Image source={require('../../assets/food.png')} style={styles.catIcon} />
          </View>
          <Text style={styles.catLabel}>Food</Text>

          <View style={styles.categoryItem}>
            <Image source={require('../../assets/shop.png')} style={styles.catIcon} />
          </View>
          <Text style={styles.catLabel}>Shop</Text>

          <View style={styles.categoryItem}>
            <Image source={require('../../assets/book.png')} style={styles.catIcon} />
          </View>

          <MoreVertical color="#666" size={16} />
        </View>

        {/* Main scroll area */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Search + Dispatch Card */}
          <View style={styles.searchCard}>
            {/* Search row */}
            <View style={styles.searchRow}>
              <Search color="#888" size={17} style={{ marginRight: 8 }} />
              <TextInput
                placeholder="Search and find anything"
                placeholderTextColor="#888"
                style={styles.searchInput}
              />
              {/* Camera circle */}
              <View style={styles.cameraCircle}>
                <View style={styles.cameraInner} />
              </View>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Action row */}
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.bookBtn}>
                <Text style={styles.bookBtnText}>Book a Dispatch</Text>
                <Image source={require('../../assets/dispatch.png')} style={styles.dispatchIcon} />
              </TouchableOpacity>

              <TouchableOpacity style={styles.micBtn}>
                <Mic color="#aaa" size={19} />
              </TouchableOpacity>

              <TouchableOpacity style={styles.goBtn}>
                <Text style={styles.goBtnText}>Go</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Sub-text white card – attached below search card */}
          <View style={styles.subTextCard}>
            <Text style={styles.subText}>
              Search anything you need: products, food, services, items, vendors,
              bills, stories, dispatch, and more, all in one.
            </Text>
          </View>
        </ScrollView>

        {/* Version text – fixed just above tab bar */}
        <Text style={styles.versionText}>crowdcargo v0.1</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: DARK_BG,
  },

  // ── Header ──
  headerSection: {
    backgroundColor: BLUE_HEADER,
    paddingTop: 24,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  switchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF1A',
    borderRadius: 18,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 6,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#f59e0b',
    overflow: 'hidden',
  },
  switchLabel: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },

  // ── Category bar ──
  bodySection: {
    flex: 1,
    backgroundColor: DARK_BG,
    position: 'relative',
    overflow: 'hidden',
  },
  bgVector: {
    position: 'absolute',
    resizeMode: 'contain',
    opacity: 0.1,
  },
  categoryBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  bikeCashbackContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    padding: 3,
    paddingRight: 6,
    gap: 4,
  },
  bikeIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cashbackPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 5,
    gap: 4,
  },
  cashbackDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1361FD',
  },
  cashbackText: {
    fontSize: 11,
    color: '#111',
    fontWeight: '600',
  },
  categoryItem: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dispatchIcon: {
    width: 20,
    height: 20,
    marginLeft: 6,
    resizeMode: 'contain',
  },
  catIcon: {
    width: 20,  
    height: 20,
    resizeMode: 'contain',
  },
  catLabel: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },

  // ── Search card ──
  scrollContent: {
    padding: 16,
    flexGrow: 1,
  },
  searchCard: {
    backgroundColor: '#1A1A2E',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderWidth: 1.5,
    borderBottomWidth: 0,
    borderColor: BORDER_PURPLE,
    padding: 14,
    marginBottom: 10,
    shadowColor: BORDER_PURPLE,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 14,
    elevation: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
    paddingVertical: 2,
  },
  cameraCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2.5,
    borderColor: '#5B4FCF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraInner: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#5B4FCF',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginBottom: 12,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  bookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BLUE_ACCENT,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 11,
    flex: 1,
  },
  bookBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  micBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  goBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: BLUE_ACCENT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  goBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },

  // Sub text – attaches directly below search card
  subTextCard: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    padding: 14,
    borderWidth: 1.5,
    borderTopWidth: 0,
    borderColor: BORDER_PURPLE,
    marginBottom: 0,
  },
  subText: {
    color: '#374151',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },

  versionText: {
    color: 'rgba(255,255,255,0.35)',
    fontSize: 12,
    textAlign: 'center',
    paddingVertical: 14,
  },
});
