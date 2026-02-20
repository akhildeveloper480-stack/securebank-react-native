// ============================================================
// SecureBank - AccountCard Component Tests
// Unit & Accessibility tests
// ============================================================

import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import AccountCard from '../../../src/components/accounts/AccountCard';
import { Account } from '../../../src/types';

// --- Test Data ---

const mockAccount: Account = {
  id: 'acc-001',
  name: 'Primary Checking',
  type: 'checking',
  status: 'active',
  accountNumber: '****1234',
  routingNumber: '021000021',
  balance: 5432.1,
  availableBalance: 5200.0,
  currency: 'USD',
  lastUpdated: '2025-01-15T10:30:00Z',
};

const mockSavingsAccount: Account = {
  ...mockAccount,
  id: 'acc-002',
  name: 'Emergency Savings',
  type: 'savings',
  balance: 15000.0,
  availableBalance: 15000.0,
};

const mockCreditAccount: Account = {
  ...mockAccount,
  id: 'acc-003',
  name: 'Rewards Credit Card',
  type: 'credit',
  status: 'active',
  accountNumber: '****5678',
  balance: -1250.75,
  availableBalance: 8749.25,
};

const mockOnPress = jest.fn();

// --- Tests ---

describe('AccountCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // --- Rendering ---

  describe('Rendering', () => {
    it('renders account name correctly', () => {
      render(<AccountCard account={mockAccount} onPress={mockOnPress} />);
      expect(screen.getByText('Primary Checking')).toBeTruthy();
    });

    it('renders account type and masked number', () => {
      render(<AccountCard account={mockAccount} onPress={mockOnPress} />);
      expect(screen.getByText('Checking · ****1234')).toBeTruthy();
    });

    it('renders formatted balance', () => {
      render(<AccountCard account={mockAccount} onPress={mockOnPress} />);
      expect(screen.getByText('$5,432.10')).toBeTruthy();
    });

    it('renders available balance', () => {
      render(<AccountCard account={mockAccount} onPress={mockOnPress} />);
      expect(screen.getByText('$5,200.00')).toBeTruthy();
    });

    it('renders active status badge', () => {
      render(<AccountCard account={mockAccount} onPress={mockOnPress} />);
      expect(screen.getByText('active')).toBeTruthy();
    });

    it('renders savings account with correct icon context', () => {
      render(<AccountCard account={mockSavingsAccount} onPress={mockOnPress} />);
      expect(screen.getByText('Emergency Savings')).toBeTruthy();
      expect(screen.getByText('Savings · ****1234')).toBeTruthy();
    });

    it('renders credit card balance correctly', () => {
      render(<AccountCard account={mockCreditAccount} onPress={mockOnPress} />);
      expect(screen.getByText('Rewards Credit Card')).toBeTruthy();
    });
  });

  // --- Interactions ---

  describe('Interactions', () => {
    it('calls onPress with account ID when tapped', () => {
      render(<AccountCard account={mockAccount} onPress={mockOnPress} />);

      const card = screen.getByRole('button');
      fireEvent.press(card);

      expect(mockOnPress).toHaveBeenCalledTimes(1);
      expect(mockOnPress).toHaveBeenCalledWith('acc-001');
    });

    it('calls onPress with correct ID for different accounts', () => {
      render(
        <AccountCard account={mockSavingsAccount} onPress={mockOnPress} />
      );

      const card = screen.getByRole('button');
      fireEvent.press(card);

      expect(mockOnPress).toHaveBeenCalledWith('acc-002');
    });
  });

  // --- Accessibility ---

  describe('Accessibility', () => {
    it('has accessible role of button', () => {
      render(<AccountCard account={mockAccount} onPress={mockOnPress} />);
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('has descriptive accessibility label', () => {
      render(<AccountCard account={mockAccount} onPress={mockOnPress} />);

      const card = screen.getByRole('button');
      expect(card.props.accessibilityLabel).toContain('Checking account');
      expect(card.props.accessibilityLabel).toContain('Primary Checking');
      expect(card.props.accessibilityLabel).toContain('1234');
      expect(card.props.accessibilityLabel).toContain('$5,432.10');
    });

    it('has accessibility hint for navigation', () => {
      render(<AccountCard account={mockAccount} onPress={mockOnPress} />);

      const card = screen.getByRole('button');
      expect(card.props.accessibilityHint).toContain('account details');
    });

    it('hides decorative icon from screen readers', () => {
      render(<AccountCard account={mockAccount} onPress={mockOnPress} />);

      // The emoji icon should be hidden from accessibility tree
      const iconElement = screen.getByText('🏦');
      expect(iconElement.props.accessibilityElementsHidden).toBe(true);
    });
  });

  // --- Dark Mode ---

  describe('Dark Mode', () => {
    it('renders correctly in dark mode', () => {
      const { toJSON } = render(
        <AccountCard
          account={mockAccount}
          onPress={mockOnPress}
          isDarkMode={true}
        />
      );
      expect(toJSON()).toBeTruthy();
    });
  });

  // --- Edge Cases ---

  describe('Edge Cases', () => {
    it('handles zero balance', () => {
      const zeroBalanceAccount = { ...mockAccount, balance: 0, availableBalance: 0 };
      render(
        <AccountCard account={zeroBalanceAccount} onPress={mockOnPress} />
      );
      expect(screen.getByText('$0.00')).toBeTruthy();
    });

    it('handles very large balances', () => {
      const largeBalance = { ...mockAccount, balance: 1234567.89 };
      render(<AccountCard account={largeBalance} onPress={mockOnPress} />);
      expect(screen.getByText('$1,234,567.89')).toBeTruthy();
    });

    it('handles frozen account status', () => {
      const frozenAccount = { ...mockAccount, status: 'frozen' as const };
      render(<AccountCard account={frozenAccount} onPress={mockOnPress} />);
      expect(screen.getByText('frozen')).toBeTruthy();
    });
  });
});
