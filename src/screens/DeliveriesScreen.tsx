import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Image,
} from 'react-native';
import { theme } from '../constants/theme';
import { CustomText } from '../components/CustomText';
import { Card } from '../components/Card';
import { Package, ChevronLeft, ArrowRight, Calendar, CheckCircle2 } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// ─── Types ──────────────────────────────────────────────────────────────────

type TabKey = 'ACTIVE' | 'COMPLETED';
type DeliveryStatus = 'Completed' | 'In Transit';

interface Delivery {
  id: string;
  packageId: string;
  status: DeliveryStatus;
  date: string;
  time: string;
  origin: string;
  destination: string;
  earnings: string;
  acceptedTime: string;
  pickedUpTime: string;
  completedTime: string;
}

// ─── Mock Data ───────────────────────────────────────────────────────────────

const DELIVERIES: Delivery[] = [
  {
    id: '1',
    packageId: 'NGR-1108220008',
    status: 'Completed',
    date: 'Jun 16',
    time: '2:00pm',
    origin: 'Sharon Str, Ketu.',
    destination: '12, Thomas Str, Palmgrove.',
    earnings: '₦ 4,000',
    acceptedTime: '2:00',
    pickedUpTime: '2:30',
    completedTime: '4:00',
  },
  {
    id: '2',
    packageId: 'NGR-1108220009',
    status: 'Completed',
    date: 'Jun 16',
    time: '5:00pm',
    origin: '14, Allen Avenue, Ikeja.',
    destination: '7, Broad Street, Lagos Island.',
    earnings: '₦ 3,200',
    acceptedTime: '5:00',
    pickedUpTime: '5:20',
    completedTime: '6:45',
  },
];

const BONUS = {
  goal: 15,
  current: 0,
  reward: '₦3,500',
  timeLeft: { h: 0, m: 50, s: 24 },
};

// ─── Countdown Hook ───────────────────────────────────────────────────────────

function useCountdown(initial: { h: number; m: number; s: number }) {
  const [time, setTime] = useState(initial.h * 3600 + initial.m * 60 + initial.s);

  useEffect(() => {
    const id = setInterval(() => setTime((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const h = Math.floor(time / 3600);
  const m = Math.floor((time % 3600) / 60);
  const s = time % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(h)} : ${pad(m)} : ${pad(s)}`;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const BonusCard = () => {
  const countdown = useCountdown(BONUS.timeLeft);

  return (
    <View style={styles.bonusCard}>
      {/* Text side */}
      <View style={styles.bonusLeft}>
        <CustomText variant="h2" style={styles.bonusTitle}>
          Bonus Challenge
        </CustomText>
        <CustomText variant="caption" style={styles.bonusSubtitle}>
          Complete {BONUS.goal} Deliveries by 11:59PM
        </CustomText>

        <View style={styles.timerPill}>
          <CustomText variant="caption" style={styles.timerText}>
            {countdown} Left
          </CustomText>
        </View>

        <CustomText variant="caption" style={styles.progressLabel}>
          <CustomText variant="caption" style={styles.progressBold}>Progress: </CustomText>
          {BONUS.current}/{BONUS.goal}
        </CustomText>
      </View>

      {/* Right: reward badge + illustration */}
      <View style={styles.bonusRight}>
        <View style={styles.rewardBadge}>
          <CustomText variant="tiny" style={styles.rewardText}>
            Reward {BONUS.reward}
          </CustomText>
        </View>
        <View style={styles.bikeIllustration}>
          <Image 
            source={require('../../assets/bikeIllustration.png')} 
            style={{ width: 80, height: 80, resizeMode: 'contain' }} 
          />
        </View>
      </View>
    </View>
  );
};

const StatusDot = ({ active }: { active: boolean }) => (
  <View style={[styles.dot, active && styles.dotActive]} />
);

const StepTrack = ({ steps }: { steps: { label: string; done: boolean }[] }) => (
  <View style={styles.stepTrack}>
    {steps.map((step, i) => (
      <React.Fragment key={step.label}>
        <View style={styles.stepItem}>
          <View style={[styles.stepCircle, step.done && styles.stepCircleDone]}>
            {step.done && (
              <Image 
                source={require('../../assets/check.png')}
                style={{ width: 14, height: 14, resizeMode: 'contain' }}
              />
            )}
          </View>
          <CustomText variant="tiny" style={[styles.stepLabel, step.done && styles.stepLabelDone]}>
            {step.label}
          </CustomText>
        </View>
        {i < steps.length - 1 && (
          <View style={[styles.stepLine, step.done && styles.stepLineDone]} />
        )}
      </React.Fragment>
    ))}
  </View>
);

const DeliveryCard = ({
  delivery,
  onPress,
}: {
  delivery: Delivery;
  onPress: () => void;
}) => {
  const steps = [
    { label: 'Accepted', done: true },
    { label: 'Picked Up', done: delivery.status === 'Completed' || delivery.status === 'In Transit' },
    { label: 'Completed', done: delivery.status === 'Completed' },
  ];

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
      <View style={styles.deliveryCard}>

        {/* ── Blue header block — edge-to-edge, rounded top ── */}
        <View style={styles.cardHeader}>
          {/* Top row: Package ID on left, date pill on right */}
          <View style={styles.cardHeaderTopRow}>
            <View style={styles.packageIdRow}>
              <CustomText style={styles.packageIdLabel}>Package ID:  </CustomText>
              <CustomText style={styles.packageId}>{delivery.packageId}</CustomText>
            </View>
            <View style={styles.datePill}>
              <Calendar size={11} color="#fff" />
              <CustomText style={styles.datePillText}>
                {delivery.date}, {delivery.time}
              </CustomText>
            </View>
          </View>

          {/* Delivery type row */}
          <View style={styles.deliveryTypeRow}>
            <CustomText style={styles.deliveryType}>Delivery</CustomText>
            <ArrowRight size={13} color="#6B8FBF" />
          </View>
        </View>

        {/* Route timeline */}
        <View style={styles.routeSection}>
          <View style={styles.routeRow}>
            <CustomText variant="tiny" style={styles.routeTime}>{delivery.acceptedTime}</CustomText>
            <View style={styles.routeDot}>
              <View style={styles.routeDotInner} />
            </View>
            <CustomText variant="caption" style={styles.routeAddress}>{delivery.origin}</CustomText>
          </View>
          <View style={styles.routeLine} />
          <View style={styles.routeRow}>
            <CustomText variant="tiny" style={styles.routeTime}>{delivery.completedTime}</CustomText>
            <View style={styles.routeArrowDown} />
            <CustomText variant="caption" style={styles.routeAddress}>{delivery.destination}</CustomText>
          </View>
        </View>

        {/* Step tracker */}
        <StepTrack steps={steps} />

        {/* Footer */}
        <View style={styles.cardFooter}>
          <CustomText variant="caption" style={styles.footerOrigin}>
            Origin : <CustomText variant="caption" style={styles.footerOriginBrand}>CrowdCargo Delivery</CustomText>
          </CustomText>
          <CustomText variant="h2" style={styles.earnings}>{delivery.earnings}</CustomText>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// ─── Main Screen ──────────────────────────────────────────────────────────────

export const DeliveriesScreen = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<TabKey>('COMPLETED');
  const completedCount = DELIVERIES.filter((d) => d.status === 'Completed').length;
  const tabs: { key: TabKey; label: string }[] = [
    { key: 'ACTIVE', label: 'Active' },
    { key: 'COMPLETED', label: 'Completed' },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft size={20} color="#fff" />
        </TouchableOpacity>
        <CustomText variant="h1" style={styles.headerTitle}>My Deliveries</CustomText>
        <View style={{ width: 40 }} />
      </View>

      {/* ── Bonus Card ── */}
      <View style={styles.bonusWrapper}>
        <BonusCard />
      </View>

      {/* ── Tabs ── */}
      <View style={styles.tabs}>
        {tabs.map(({ key, label }) => (
          <TouchableOpacity
            key={key}
            style={[styles.tab, activeTab === key && styles.activeTab]}
            onPress={() => setActiveTab(key)}
          >
            <View style={styles.tabWithBadge}>
              <CustomText
                variant="h3"
                style={[styles.tabLabel, activeTab === key && styles.tabLabelActive]}
              >
                {label}
              </CustomText>
              {key === 'COMPLETED' && (
                <View style={[styles.tabBadge, activeTab === key && styles.tabBadgeActive]}>
                  <CustomText variant="tiny" style={styles.tabBadgeText}>
                    {completedCount}
                  </CustomText>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── List ── */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {DELIVERIES.map((delivery) => (
          <DeliveryCard
            key={delivery.id}
            delivery={delivery}
            onPress={() => navigation.navigate('Tracking')}
          />
        ))}
      </ScrollView>

      {/* ── Bottom Nav ── */}
      <View style={[styles.bottomNav, { paddingBottom: insets.bottom || 12 }]}>
        {(['DELIVERIES', 'HOURS', 'CANCELS'] as const).map((tab) => (
          <TouchableOpacity key={tab} style={styles.navItem}>
            <CustomText
              variant="h3"
              style={[styles.navLabel, tab === 'DELIVERIES' && styles.navLabelActive]}
            >
              {tab}
            </CustomText>
            {tab === 'DELIVERIES' && <View style={styles.navIndicator} />}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const NAV_HEIGHT = 64;

const styles = StyleSheet.create({
  // Screen
  container: {
    flex: 1,
    backgroundColor: '#F4F6FB',
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#F4F6FB',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1C1F2E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1F2E',
  },

  // Bonus Card
  bonusWrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  bonusCard: {
    backgroundColor: '#E8EEF9',
    borderRadius: 18,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    overflow: 'hidden',
  },
  bonusLeft: {
    flex: 1,
  },
  bonusTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1F2E',
    marginBottom: 4,
  },
  bonusSubtitle: {
    fontSize: 12,
    color: '#666E82',
    marginBottom: 14,
  },
  timerPill: {
    backgroundColor: '#1C1F2E',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  timerText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 1,
  },
  progressLabel: {
    fontSize: 12,
    color: '#1C1F2E',
  },
  progressBold: {
    fontWeight: '700',
  },
  bonusRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 8,
  },
  rewardBadge: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  rewardText: {
    color: '#1C1F2E',
    fontWeight: '600',
    fontSize: 12,
  },
  bikeIllustration: {
    marginTop: 8,
    opacity: 0.85,
  },

  // Tabs
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E6EF',
    backgroundColor: '#F4F6FB',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#1C1F2E',
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#9AA0B0',
  },
  tabLabelActive: {
    color: '#1C1F2E',
    fontWeight: '700',
  },
  tabWithBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tabBadge: {
    backgroundColor: '#9AA0B0',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  tabBadgeActive: {
    backgroundColor: '#1C1F2E',
  },
  tabBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },

  // Scroll
  scrollContent: {
    padding: 16,
    paddingBottom: NAV_HEIGHT + 16,
  },

  // Delivery Card
  deliveryCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#8FA3C8',
    shadowOpacity: 0.14,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    backgroundColor: 'rgba(126, 178, 255, 0.2)',
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 12,
    // clip the date pill that overlaps top-right corner
    overflow: 'visible',
  },
  cardHeaderTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  packageIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    paddingTop: 2,
  },
  packageIdLabel: {
    fontSize: 13,
    color: '#3A4A6B',
    fontWeight: '500',
  },
  packageId: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1C1F2E',
  },
  datePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1F2E',
    paddingHorizontal: 10,
    paddingVertical: 7,
    // only round the bottom-left and top-left corners
    borderTopLeftRadius: 0,
    borderTopRightRadius: 14,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 0,
    gap: 5,
    // pull it flush to the top-right edge of the blue card
    marginTop: -12,
    marginRight: -14,
  },
  datePillText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '500',
  },
  deliveryTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  deliveryType: {
    fontSize: 12,
    color: '#6B8FBF',
  },

  // Route
  routeSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  routeTime: {
    fontSize: 12,
    color: '#9AA0B0',
    width: 30,
    textAlign: 'right',
  },
  routeDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4CAF85',
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff',
  },
  // Solid downward-pointing triangle — same width as routeDot so line aligns
  routeArrowDown: {
    width: 0,
    height: 0,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#1C1F2E',
  },
  routeAddress: {
    fontSize: 14,
    color: '#1C1F2E',
    fontWeight: '500',
    flex: 1,
  },
  routeLine: {
    width: 2,
    height: 36,
    backgroundColor: '#C5CDD8',
    // time col (30) + gap (10) + half of dot (7) = 47, minus half line width (1) = 46
    marginLeft: 46,
    marginVertical: 2,
  },

  // Step tracker
  stepTrack: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#EDF1FA',
    marginTop: 8,
  },
  stepItem: {
    alignItems: 'center',
    gap: 4,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E2E6EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleDone: {
    backgroundColor: '#1C1F2E',
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#E2E6EF',
    marginBottom: 20,
  },
  stepLineDone: {
    backgroundColor: '#1C1F2E',
  },
  stepLabel: {
    fontSize: 10,
    color: '#9AA0B0',
    textAlign: 'center',
  },
  stepLabelDone: {
    color: '#1C1F2E',
    fontWeight: '600',
  },

  // Card Footer
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 4,
  },
  footerOrigin: {
    fontSize: 12,
    color: '#9AA0B0',
  },
  footerOriginBrand: {
    fontSize: 12,
    color: '#555',
    fontWeight: '500',
  },
  earnings: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1F2E',
  },

  // Dot (unused, kept for completeness)
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E2E6EF',
  },
  dotActive: {
    backgroundColor: '#4CAF85',
  },

  // Bottom Nav
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: NAV_HEIGHT,
    backgroundColor: '#1C1F2E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  navLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7591',
    letterSpacing: 0.5,
  },
  navLabelActive: {
    color: '#fff',
  },
  navIndicator: {
    width: 24,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#4CAF85',
  },
});