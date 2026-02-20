// ============================================================
// SecureBank - E2E Tests (Detox)
// Critical User Journey: Login → Dashboard → Account Details
// ============================================================

describe('Login Flow', () => {
  beforeAll(async () => {
    await device.launchApp({ newInstance: true });
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  // --- Login Screen ---

  describe('Login Screen', () => {
    it('should display login form', async () => {
      await expect(element(by.id('login-email-input'))).toBeVisible();
      await expect(element(by.id('login-password-input'))).toBeVisible();
      await expect(element(by.id('login-submit-button'))).toBeVisible();
    });

    it('should show validation errors for empty fields', async () => {
      await element(by.id('login-submit-button')).tap();

      await expect(element(by.text('Email is required'))).toBeVisible();
      await expect(element(by.text('Password is required'))).toBeVisible();
    });

    it('should show error for invalid credentials', async () => {
      await element(by.id('login-email-input')).typeText('wrong@email.com');
      await element(by.id('login-password-input')).typeText('wrongpassword');
      await element(by.id('login-submit-button')).tap();

      await waitFor(element(by.text('Invalid email or password')))
        .toBeVisible()
        .withTimeout(5000);
    });

    it('should login successfully with valid credentials', async () => {
      await element(by.id('login-email-input')).typeText('demo@securebank.com');
      await element(by.id('login-password-input')).typeText('Demo@123');
      await element(by.id('login-submit-button')).tap();

      // Should navigate to dashboard
      await waitFor(element(by.id('dashboard-screen')))
        .toBeVisible()
        .withTimeout(10000);
    });
  });

  // --- Dashboard ---

  describe('Dashboard', () => {
    beforeEach(async () => {
      // Login first
      await element(by.id('login-email-input')).typeText('demo@securebank.com');
      await element(by.id('login-password-input')).typeText('Demo@123');
      await element(by.id('login-submit-button')).tap();
      await waitFor(element(by.id('dashboard-screen')))
        .toBeVisible()
        .withTimeout(10000);
    });

    it('should display account cards', async () => {
      await expect(element(by.id('account-card-acc-001'))).toBeVisible();
    });

    it('should display total balance', async () => {
      await expect(element(by.id('total-balance'))).toBeVisible();
    });

    it('should navigate to account details on card tap', async () => {
      await element(by.id('account-card-acc-001')).tap();

      await waitFor(element(by.id('account-detail-screen')))
        .toBeVisible()
        .withTimeout(5000);
    });

    it('should show recent transactions on dashboard', async () => {
      await expect(element(by.id('recent-transactions-list'))).toBeVisible();
    });
  });

  // --- Transfer Flow ---

  describe('Transfer Flow', () => {
    beforeEach(async () => {
      await element(by.id('login-email-input')).typeText('demo@securebank.com');
      await element(by.id('login-password-input')).typeText('Demo@123');
      await element(by.id('login-submit-button')).tap();
      await waitFor(element(by.id('dashboard-screen')))
        .toBeVisible()
        .withTimeout(10000);

      // Navigate to transfer tab
      await element(by.id('tab-transfer')).tap();
    });

    it('should display transfer form', async () => {
      await expect(element(by.id('transfer-from-account'))).toBeVisible();
      await expect(element(by.id('transfer-to-account'))).toBeVisible();
      await expect(element(by.id('transfer-amount-input'))).toBeVisible();
    });

    it('should validate transfer amount', async () => {
      await element(by.id('transfer-amount-input')).typeText('0');
      await element(by.id('transfer-submit-button')).tap();

      await expect(
        element(by.text('Amount must be greater than $0'))
      ).toBeVisible();
    });

    it('should complete an internal transfer', async () => {
      // Select from account
      await element(by.id('transfer-from-account')).tap();
      await element(by.text('Primary Checking')).tap();

      // Select to account
      await element(by.id('transfer-to-account')).tap();
      await element(by.text('Savings')).tap();

      // Enter amount
      await element(by.id('transfer-amount-input')).typeText('100');

      // Add memo
      await element(by.id('transfer-memo-input')).typeText('Monthly savings');

      // Submit
      await element(by.id('transfer-submit-button')).tap();

      // Confirm
      await waitFor(element(by.id('transfer-confirm-modal')))
        .toBeVisible()
        .withTimeout(5000);
      await element(by.id('confirm-transfer-button')).tap();

      // Success
      await waitFor(element(by.text('Transfer Successful')))
        .toBeVisible()
        .withTimeout(10000);
    });
  });

  // --- Accessibility ---

  describe('Accessibility', () => {
    beforeEach(async () => {
      await element(by.id('login-email-input')).typeText('demo@securebank.com');
      await element(by.id('login-password-input')).typeText('Demo@123');
      await element(by.id('login-submit-button')).tap();
      await waitFor(element(by.id('dashboard-screen')))
        .toBeVisible()
        .withTimeout(10000);
    });

    it('account cards should be accessible', async () => {
      const card = element(by.id('account-card-acc-001'));
      await expect(card).toHaveLabel(
        expect.stringContaining('Checking account')
      );
    });

    it('navigation tabs should have accessible labels', async () => {
      await expect(element(by.id('tab-dashboard'))).toHaveLabel('Dashboard');
      await expect(element(by.id('tab-transactions'))).toHaveLabel(
        'Transactions'
      );
      await expect(element(by.id('tab-transfer'))).toHaveLabel('Transfer');
    });
  });
});
