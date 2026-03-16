import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { X, CheckCircle2 } from 'lucide-react-native';
import { CustomText } from '../components/CustomText';

// ─── Types ────────────────────────────────────────────────────────────────────

interface TransferConfirmationModalProps {
  visible: boolean;
  onClose: () => void;
  onContinue: () => void;
  amount?: string;
  transferTo?: string;
  bank?: string;
  accountName?: string;
  bankCharge?: string;
}

// ─── Paper plane SVG icon (inline) ────────────────────────────────────────────
// Using a simple View-based placeholder that matches the teal paper plane icon
const PaperPlaneIcon = () => (
  <View style={styles.paperPlaneWrapper}>
    {/* Outer triangle body */}
    <View style={styles.planeFold} />
    <View style={styles.planeWing} />
  </View>
);

// ─── Row component ─────────────────────────────────────────────────────────────

const InfoRow = ({
  label,
  value,
  valueStyle,
  rightElement,
  noBorder,
}: {
  label: string;
  value: string;
  valueStyle?: object;
  rightElement?: React.ReactNode;
  noBorder?: boolean;
}) => (
  <View style={[styles.infoRow, noBorder && { borderBottomWidth: 0 }]}>
    <CustomText style={styles.infoLabel}>{label}</CustomText>
    <View style={styles.infoValueRow}>
      <CustomText style={[styles.infoValue, valueStyle]}>{value}</CustomText>
      {rightElement}
    </View>
  </View>
);

// ─── Main Modal ───────────────────────────────────────────────────────────────

export const TransferConfirmationModal = ({
  visible,
  onClose,
  onContinue,
  amount = 'NGN 60,560.00',
  transferTo = '0123456789',
  bank = 'Guaranty Trust Bank',
  accountName = 'Bakare Sofia Adeola',
  bankCharge = 'NGN 50',
}: TransferConfirmationModalProps) => {
  const [description, setDescription] = useState('');
  const [saveAsBeneficiary, setSaveAsBeneficiary] = useState(false);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
    >
      {/* Dim overlay */}
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.kavWrapper}
        >
          {/* Modal sheet */}
          <View style={styles.sheet}>
            {/* Drag handle */}
            <View style={styles.dragHandle} />

            {/* Close button */}
            <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.7}>
              <X size={18} color="#6B7280" strokeWidth={2.5} />
            </TouchableOpacity>

            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* Paper plane icon */}
              <View style={styles.iconContainer}>
                {/* Teal paper-plane using SVG-like box composition */}
                <Image 
                  source={require('../../assets/loader.gif')} 
                  style={{ width: 80, height: 80, resizeMode: 'contain' }} 
                />
              </View>

              {/* Title */}
              <CustomText style={styles.title}>Transfer Confirmation</CustomText>

              {/* Amount pill */}
              <View style={styles.amountPill}>
                <CustomText style={styles.amountLabel}>Amount:</CustomText>
                <CustomText style={styles.amountValue}>{amount}</CustomText>
              </View>

              {/* Info rows */}
              <View style={styles.infoTable}>
                <InfoRow label="Transfer to" value={transferTo} />
                <InfoRow label="Bank" value={bank} valueStyle={styles.boldValue} />
                <InfoRow
                  label="Account Name"
                  value={accountName}
                  valueStyle={styles.boldValue}
                  rightElement={
                    <View style={styles.verifiedBadge}>
                      <Image source={require('../../assets/sofia.png')} style={{ width: 16, height: 16 }} resizeMode="contain" />
                    </View>
                  }
                />
                <InfoRow label="Bank Charge" value={bankCharge} noBorder />
              </View>

              {/* Description input */}
              <View style={styles.descriptionBox}>
                <TextInput
                  style={styles.descriptionInput}
                  placeholder="Description"
                  placeholderTextColor="#9CA3AF"
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  textAlignVertical="top"
                />
              </View>

              {/* Save as Beneficiary checkbox */}
              <TouchableOpacity
                style={styles.checkboxRow}
                onPress={() => setSaveAsBeneficiary(!saveAsBeneficiary)}
                activeOpacity={0.7}
              >
                <View style={[styles.checkbox, saveAsBeneficiary && styles.checkboxChecked]}>
                  {saveAsBeneficiary && (
                    <View style={styles.checkboxTick} />
                  )}
                </View>
                <CustomText style={styles.checkboxLabel}>Save as Beneficiary</CustomText>
              </TouchableOpacity>

              {/* Warning note */}
              <View style={styles.warningRow}>
                <View style={styles.warningIconBg}>
                  <CustomText style={styles.warningIconText}>!</CustomText>
                </View>
                <CustomText style={styles.warningText}>
                  Please double check and confirm the recipient details before authorization
                </CustomText>
              </View>

              {/* Continue button */}
              <TouchableOpacity
                style={styles.continueBtn}
                onPress={onContinue}
                activeOpacity={0.85}
              >
                <CustomText style={styles.continueBtnText}>Continue</CustomText>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(10, 14, 40, 0.55)',
    justifyContent: 'flex-end',
  },
  kavWrapper: {
    justifyContent: 'flex-end',
  },

  // Sheet
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 12,
    paddingHorizontal: 20,
    paddingBottom: 0,
    minHeight: '80%',
    maxHeight: '95%',
  },
  dragHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D1D5DB',
    marginBottom: 12,
  },

  // Close button
  closeBtn: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    zIndex: 10,
  },

  scrollContent: {
    paddingTop: 8,
    paddingBottom: 40,
  },

  // Paper plane icon
  iconContainer: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  planeIconOuter: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // These compose a simplified paper-plane silhouette
  planeBody: {
    width: 0,
    height: 0,
    borderLeftWidth: 26,
    borderRightWidth: 0,
    borderBottomWidth: 16,
    borderTopWidth: 16,
    borderLeftColor: '#67C4D8',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
    position: 'absolute',
    right: 0,
  },
  planeTrail: {
    width: 0,
    height: 0,
    borderLeftWidth: 18,
    borderRightWidth: 0,
    borderBottomWidth: 14,
    borderTopWidth: 0,
    borderLeftColor: '#4BAFC4',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
    position: 'absolute',
    bottom: 2,
    right: 0,
  },
  planeTip: {
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: '#A8E0EA',
    position: 'absolute',
    top: 14,
    left: 2,
    transform: [{ rotate: '45deg' }],
  },
  // (legacy - unused but kept)
  paperPlaneWrapper: { width: 48, height: 48 },
  planeFold: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderLeftWidth: 24,
    borderRightWidth: 0,
    borderTopWidth: 12,
    borderBottomWidth: 12,
    borderLeftColor: '#67C4D8',
    borderRightColor: 'transparent',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    top: 12,
    left: 4,
  },
  planeWing: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderLeftWidth: 16,
    borderRightWidth: 0,
    borderTopWidth: 10,
    borderBottomWidth: 0,
    borderLeftColor: '#4BAFC4',
    borderRightColor: 'transparent',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    bottom: 10,
    left: 4,
  },

  // Title
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 0.2,
  },

  // Amount pill
  amountPill: {
    backgroundColor: '#EEF4FF',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },
  amountLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  amountValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2563EB',
    letterSpacing: 0.3,
  },

  // Info table
  infoTable: {
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    backgroundColor: '#fff',
  },
  infoLabel: {
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '400',
  },
  infoValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoValue: {
    fontSize: 13,
    color: '#111827',
    fontWeight: '400',
  },
  boldValue: {
    fontWeight: '700',
    fontSize: 13,
    color: '#111827',
  },
  verifiedBadge: {
    marginLeft: 4,
  },

  // Description
  descriptionBox: {
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 12,
    marginBottom: 16,
    minHeight: 80,
  },
  descriptionInput: {
    fontSize: 14,
    color: '#374151',
    minHeight: 56,
    padding: 0,
  },

  // Checkbox
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  checkboxTick: {
    width: 10,
    height: 6,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#fff',
    transform: [{ rotate: '-45deg' }],
    marginTop: -2,
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },

  // Warning
  warningRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1074FD1A',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    marginBottom: 16,
  },
  warningIconBg: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
  warningIconText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
    marginTop: -1, // slight visual centering
  },
  warningText: {
    fontSize: 10,
    color: '#6B7280',
    flex: 1,
  },

  // Continue button
  continueBtn: {
    backgroundColor: '#2563EB',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#2563EB',
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 14,
    elevation: 6,
  },
  continueBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});