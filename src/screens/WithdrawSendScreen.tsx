import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
} from 'react-native';
import { Search, User } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CustomText } from '../components/CustomText';
import { TransferConfirmationModal } from '../components/TransferConfirmationModal';
import { ArrowLeftIcon } from '../components/ArrowLeftIcon';

interface Beneficiary {
  id: string;
  name: string;
  accountNumber: string;
  bank: string;
  verified?: boolean;
}

const SUGGESTED: Beneficiary[] = [
  { id: 's1', name: 'Kelechi Nnadi', accountNumber: '01234578908', bank: 'Moniepoint', verified: true },
  { id: 's2', name: 'Kelechi Nnadi', accountNumber: '01234578908', bank: 'Opay', verified: false },
];

const RECENT: Beneficiary[] = [
  { id: 'r1', name: 'Kelechi Nnadi',      accountNumber: '01234578908', bank: 'Guaranty Trust Bank', verified: true },
  { id: 'r2', name: 'Babafadedemi Tosin', accountNumber: '01234578908', bank: 'Guaranty Trust Bank', verified: false },
  { id: 'r3', name: 'Kelechi Nnadi',      accountNumber: '01234578908', bank: 'Guaranty Trust Bank', verified: true },
  { id: 'r4', name: 'Babafadedemi Tosin', accountNumber: '01234578908', bank: 'Guaranty Trust Bank', verified: false },
  { id: 'r5', name: 'Babafadedemi Tosin', accountNumber: '01234578908', bank: 'Guaranty Trust Bank', verified: false },
];

function formatAmount(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  const num = parseInt(digits, 10);
  return (num / 100).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const SuggestedItem = ({ item, onPress }: { item: Beneficiary; onPress: () => void }) => (
  <TouchableOpacity style={styles.suggestedItem} onPress={onPress} activeOpacity={0.75}>
    <View style={styles.suggestedAvatar}>
      <User size={20} color="#16A34A" strokeWidth={2} />
    </View>
    <View style={styles.itemInfo}>
      <CustomText style={styles.itemName}>{item.name}</CustomText>
      <CustomText style={styles.itemMeta}>{item.accountNumber}- {item.bank}</CustomText>
    </View>
  </TouchableOpacity>
);

const RecentItem = ({ item }: { item: Beneficiary }) => (
  <View style={styles.recentItem}>
    <View style={[styles.recentAvatar, item.verified && styles.recentAvatarVerified]}>
      <User size={20} color={item.verified ? '#16A34A' : '#9CA3AF'} strokeWidth={2} />
    </View>
    <View style={styles.itemInfo}>
      <CustomText style={styles.itemName}>{item.name}</CustomText>
      <CustomText style={styles.itemMeta}>{item.accountNumber}- {item.bank}</CustomText>
    </View>
  </View>
);

export const WithdrawSendScreen = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [rawAmount, setRawAmount] = useState('150000000');
  const [accountNumber, setAccountNumber] = useState('01234567890');
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const displayAmount = formatAmount(rawAmount) || '0.00';

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>

      {/* Dark hero — rounded bottom */}
      <View style={styles.heroCard}>
        <View style={styles.navRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <ArrowLeftIcon width={20} height={20} color="#fff" />
          </TouchableOpacity>
          <CustomText style={styles.screenTitle}>Withdraw/Send</CustomText>
          <Image source={require('../../assets/naira.png')} style={{ width: 44, height: 44, resizeMode: 'contain' }} />
        </View>

        <CustomText style={styles.enterAmountLabel}>Enter Amount</CustomText>

        <View style={styles.amountBox}>
          <CustomText style={styles.amountNairaBlue}>₦</CustomText>
          <TextInput
            style={styles.amountInput}
            value={displayAmount}
            keyboardType="numeric"
            onChangeText={(t) => setRawAmount(t.replace(/\D/g, ''))}
            selectionColor="#4B8BFF"
          />
        </View>

        {/* Spacer for pill overlap */}
        <View style={{ height: 26 }} />
      </View>

      {/* Balance pill overlapping the rounded bottom */}
      <View style={styles.balancePillWrapper}>
        <View style={styles.balancePill}>
          <CustomText style={styles.balancePillLabel}>Available Balance  </CustomText>
          <CustomText style={styles.balancePillAmount}>₦1,500,000.00</CustomText>
        </View>
      </View>

      {/* Light content zone */}
      <ScrollView
        style={styles.contentZone}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Account card */}
        <View style={styles.accountCard}>
          <View style={styles.accountRow}>
            <View style={styles.accountLeft}>
              <CustomText style={styles.accountLabel}>Account Number</CustomText>
              <TextInput
                style={styles.accountInput}
                value={accountNumber}
                onChangeText={(t) => { setAccountNumber(t); setShowSuggestions(true); }}
                keyboardType="numeric"
                onFocus={() => setShowSuggestions(true)}
              />
            </View>
            <TouchableOpacity onPress={() => setShowSuggestions(true)}>
              <CustomText style={styles.selectBeneficiaryText}>Select Beneficiary</CustomText>
            </TouchableOpacity>
          </View>

          {showSuggestions && (
            <View style={styles.suggestionsDropdown}>
              {SUGGESTED.map((item) => (
                <SuggestedItem
                  key={item.id}
                  item={item}
                  onPress={() => { setAccountNumber(item.accountNumber); setShowSuggestions(false); }}
                />
              ))}
            </View>
          )}
        </View>

        {/* Recent Transactions */}
        <View style={styles.recentCard}>
          <View style={styles.recentHeader}>
            <CustomText style={styles.recentHeaderTitle}>Recent Transactions</CustomText>
            <View style={styles.searchBtn}>
              <Search size={16} color="#6B7280" strokeWidth={2} />
            </View>
          </View>
          {RECENT.map((item, index) => (
            <View key={item.id}>
              <RecentItem item={item} />
              {index < RECENT.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        {/* Continue Button */}
        <TouchableOpacity 
          style={styles.continueBtn} 
          activeOpacity={0.8}
          onPress={() => setShowConfirmation(true)}
        >
          <CustomText style={styles.continueBtnText}>Continue</CustomText>
        </TouchableOpacity>
      </ScrollView>

      <TransferConfirmationModal
        visible={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        onContinue={() => { /* handle transfer */ }}
        amount="NGN 60,560.00"
        transferTo="0123456789"
        bank="Guaranty Trust Bank"
        accountName="Bakare Sofia Adeola"
        bankCharge="NGN 50"
      />
    </View>
  );
};

const NAVY     = '#13183F';
const NAVY_BOX = '#1C2260';
const LIGHT_BG = '#F0F2F8';
const TEXT_DARK = '#0F1535';
const TEXT_GRAY = '#8A94A6';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LIGHT_BG },

  heroCard: {
    backgroundColor: NAVY,
    paddingHorizontal: 20,
    paddingTop: 8,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    zIndex: 1,
  },

  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingTop: 6,
  },

  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2B5CE6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  screenTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.2,
  },

  nairaRingOuter: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2.5,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-15deg' }],
  },
  nairaRingGap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 3,
    borderColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nairaBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nairaBadgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '900',
  },

  enterAmountLabel: {
    color: '#F59E0B',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 0.4,
  },

  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: NAVY_BOX,
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  amountNairaBlue: {
    color: '#4B8BFF',
    fontSize: 32,
    fontWeight: '700',
    marginRight: 6,
    lineHeight: 40,
  },
  amountInput: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '800',
    flex: 1,
    padding: 0,
    letterSpacing: 0.5,
  },

  balancePillWrapper: {
    alignItems: 'center',
    marginTop: -22,
    zIndex: 2,
    marginBottom: 10,
  },
  balancePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#22C55E',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 28,
    shadowColor: '#16A34A',
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 6,
  },
  balancePillLabel: { color: '#fff', fontSize: 13, fontWeight: '500' },
  balancePillAmount: { color: '#fff', fontSize: 13, fontWeight: '800' },

  contentZone: { flex: 1, backgroundColor: LIGHT_BG },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 32 },

  accountCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#C0D4F8',
    marginBottom: 14,
    overflow: 'hidden',
    shadowColor: '#4B8BFF',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  accountLeft: { flex: 1 },
  accountLabel: { fontSize: 11, color: TEXT_GRAY, fontWeight: '500', marginBottom: 4 },
  accountInput: { fontSize: 16, color: TEXT_DARK, fontWeight: '600', padding: 0 },
  selectBeneficiaryText: { color: '#2B5CE6', fontSize: 13, fontWeight: '600', marginLeft: 10 },

  suggestionsDropdown: { borderTopWidth: 1, borderTopColor: '#EEF2FF' },
  suggestedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F7FF',
    backgroundColor: '#fff',
  },
  suggestedAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  recentCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  recentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  recentHeaderTitle: { fontSize: 15, fontWeight: '700', color: TEXT_DARK },
  searchBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  recentAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  recentAvatarVerified: { backgroundColor: '#DCFCE7' },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 14, fontWeight: '600', color: TEXT_DARK, marginBottom: 2 },
  itemMeta: { fontSize: 12, color: TEXT_GRAY },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginLeft: 74 },
  
  // Continue Button
  continueBtn: {
    backgroundColor: '#2563EB',
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 30,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  continueBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});