// ============================================================
// SecureBank - AccountCard Component
// Accessible, themed account summary card
// ============================================================

import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  AccessibilityInfo,
} from 'react-native';
import { Account } from '../../types';
import { colors, typography, spacing, borderRadius, shadows } from '../../theme';

interface AccountCardProps {
  account: Account;
  onPress: (accountId: string) => void;
  isDarkMode?: boolean;
}

const ACCOUNT_TYPE_LABELS: Record<string, string> = {
  checking: 'Checking',
  savings: 'Savings',
  credit: 'Credit Card',
  investment: 'Investment',
};

const ACCOUNT_TYPE_ICONS: Record<string, string> = {
  checking: '🏦',
  savings: '💰',
  credit: '💳',
  investment: '📈',
};

const AccountCard: React.FC<AccountCardProps> = ({
  account,
  onPress,
  isDarkMode = false,
}) => {
  const theme = isDarkMode ? colors.dark : colors.light;

  const handlePress = useCallback(() => {
    onPress(account.id);
  }, [account.id, onPress]);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: account.currency || 'USD',
    }).format(amount);
  };

  const formattedBalance = formatCurrency(account.balance);
  const formattedAvailable = formatCurrency(account.availableBalance);
  const typeLabel = ACCOUNT_TYPE_LABELS[account.type] || account.type;
  const typeIcon = ACCOUNT_TYPE_ICONS[account.type] || '🏦';

  // Accessibility label with full context
  const accessibilityLabel = `${typeLabel} account ${account.name}, ` +
    `ending in ${account.accountNumber.slice(-4)}, ` +
    `balance ${formattedBalance}, ` +
    `available ${formattedAvailable}. ` +
    `Double tap to view details.`;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
        },
        shadows.md,
      ]}
      onPress={handlePress}
      activeOpacity={0.7}
      accessible={true}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityHint="Opens account details and recent transactions"
    >
      {/* Header Row */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text
            style={styles.icon}
            accessibilityElementsHidden={true}
            importantForAccessibility="no"
          >
            {typeIcon}
          </Text>
          <View>
            <Text
              style={[styles.accountName, { color: theme.text.primary }]}
              numberOfLines={1}
            >
              {account.name}
            </Text>
            <Text style={[styles.accountType, { color: theme.text.secondary }]}>
              {typeLabel} · ****{account.accountNumber.slice(-4)}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor:
                account.status === 'active'
                  ? theme.success + '20'
                  : theme.error + '20',
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              {
                color:
                  account.status === 'active' ? theme.success : theme.error,
              },
            ]}
          >
            {account.status}
          </Text>
        </View>
      </View>

      {/* Balance Section */}
      <View style={styles.balanceSection}>
        <Text style={[styles.balanceLabel, { color: theme.text.secondary }]}>
          Current Balance
        </Text>
        <Text style={[styles.balanceAmount, { color: theme.text.primary }]}>
          {formattedBalance}
        </Text>
      </View>

      {/* Available Balance */}
      <View style={[styles.availableRow, { borderTopColor: theme.divider }]}>
        <Text style={[styles.availableLabel, { color: theme.text.secondary }]}>
          Available
        </Text>
        <Text style={[styles.availableAmount, { color: theme.primary }]}>
          {formattedAvailable}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    marginBottom: spacing.md,
    // Minimum touch target (accessibility)
    minHeight: 44,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  accountName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    lineHeight: typography.lineHeight.lg,
  },
  accountType: {
    fontSize: typography.fontSize.sm,
    lineHeight: typography.lineHeight.sm,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.round,
  },
  statusText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    textTransform: 'capitalize',
  },
  balanceSection: {
    marginBottom: spacing.md,
  },
  balanceLabel: {
    fontSize: typography.fontSize.sm,
    marginBottom: spacing.xs,
  },
  balanceAmount: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    lineHeight: typography.lineHeight.xxl,
  },
  availableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: spacing.md,
  },
  availableLabel: {
    fontSize: typography.fontSize.md,
  },
  availableAmount: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
});

export default React.memo(AccountCard);
