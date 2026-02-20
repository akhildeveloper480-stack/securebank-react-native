// ============================================================
// SecureBank - Analytics Service
// Firebase Analytics integration with typed events
// ============================================================

import analytics from '@react-native-firebase/analytics';
import { AnalyticsEvent, AnalyticsEventParams } from '../../types';

class AnalyticsService {
  private isEnabled: boolean = true;

  /**
   * Enable or disable analytics tracking
   */
  setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
    analytics().setAnalyticsCollectionEnabled(enabled);
  }

  /**
   * Track a screen view event
   */
  async trackScreenView(screenName: string, screenClass?: string): Promise<void> {
    if (!this.isEnabled) return;

    try {
      await analytics().logScreenView({
        screen_name: screenName,
        screen_class: screenClass || screenName,
      });

      if (__DEV__) {
        console.log(`[Analytics] Screen: ${screenName}`);
      }
    } catch (error) {
      console.warn('[Analytics] Failed to track screen view:', error);
    }
  }

  /**
   * Track a custom event with parameters
   */
  async trackEvent(
    event: AnalyticsEvent,
    params?: AnalyticsEventParams
  ): Promise<void> {
    if (!this.isEnabled) return;

    try {
      await analytics().logEvent(event, params);

      if (__DEV__) {
        console.log(`[Analytics] Event: ${event}`, params);
      }
    } catch (error) {
      console.warn('[Analytics] Failed to track event:', error);
    }
  }

  /**
   * Track transfer flow events
   */
  async trackTransferEvent(
    action: 'initiated' | 'completed' | 'failed',
    params: {
      transferType: string;
      amount?: number;
      errorMessage?: string;
    }
  ): Promise<void> {
    const event = `transfer_${action}` as AnalyticsEvent;
    await this.trackEvent(event, {
      action,
      category: params.transferType,
      value: params.amount,
      error_message: params.errorMessage,
    });
  }

  /**
   * Track login events
   */
  async trackLogin(
    success: boolean,
    method: 'password' | 'biometric',
    errorMessage?: string
  ): Promise<void> {
    const event: AnalyticsEvent = success ? 'login_success' : 'login_failure';
    await this.trackEvent(event, {
      action: method,
      error_message: errorMessage,
    });

    if (success) {
      await analytics().logLogin({ method });
    }
  }

  /**
   * Set user properties for segmentation
   */
  async setUserProperties(properties: Record<string, string>): Promise<void> {
    if (!this.isEnabled) return;

    try {
      for (const [key, value] of Object.entries(properties)) {
        await analytics().setUserProperty(key, value);
      }
    } catch (error) {
      console.warn('[Analytics] Failed to set user properties:', error);
    }
  }

  /**
   * Set the user ID for analytics
   */
  async setUserId(userId: string | null): Promise<void> {
    if (!this.isEnabled) return;

    try {
      await analytics().setUserId(userId);
    } catch (error) {
      console.warn('[Analytics] Failed to set user ID:', error);
    }
  }

  /**
   * Track search events
   */
  async trackSearch(searchTerm: string, resultsCount: number): Promise<void> {
    await this.trackEvent('search_performed', {
      action: searchTerm,
      value: resultsCount,
    });

    await analytics().logSearch({ search_term: searchTerm });
  }

  /**
   * Track error events for monitoring
   */
  async trackError(
    errorCode: string,
    errorMessage: string,
    screenName?: string
  ): Promise<void> {
    await this.trackEvent('error_occurred', {
      error_message: errorMessage,
      action: errorCode,
      screen_name: screenName,
    });
  }
}

// Singleton instance
export const analyticsService = new AnalyticsService();
