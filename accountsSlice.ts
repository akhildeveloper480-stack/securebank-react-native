// ============================================================
// SecureBank - Accounts Redux Slice
// State management for bank accounts
// ============================================================

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Account, AccountsState } from '../../types';
import apiClient from '../../api/client';

const initialState: AccountsState = {
  accounts: [],
  selectedAccountId: null,
  isLoading: false,
  error: null,
};

// --- Async Thunks ---

export const fetchAccounts = createAsyncThunk(
  'accounts/fetchAccounts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<{ data: Account[] }>('/accounts');
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch accounts');
    }
  }
);

export const fetchAccountById = createAsyncThunk(
  'accounts/fetchAccountById',
  async (accountId: string, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<{ data: Account }>(
        `/accounts/${accountId}`
      );
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch account');
    }
  }
);

// --- Slice ---

const accountsSlice = createSlice({
  name: 'accounts',
  initialState,
  reducers: {
    selectAccount: (state, action: PayloadAction<string>) => {
      state.selectedAccountId = action.payload;
    },
    clearAccountsError: (state) => {
      state.error = null;
    },
    resetAccounts: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Fetch all accounts
      .addCase(fetchAccounts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAccounts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.accounts = action.payload;
      })
      .addCase(fetchAccounts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch single account
      .addCase(fetchAccountById.fulfilled, (state, action) => {
        const index = state.accounts.findIndex(
          (acc) => acc.id === action.payload.id
        );
        if (index !== -1) {
          state.accounts[index] = action.payload;
        } else {
          state.accounts.push(action.payload);
        }
      });
  },
});

export const { selectAccount, clearAccountsError, resetAccounts } =
  accountsSlice.actions;

// --- Selectors ---

export const selectAllAccounts = (state: { accounts: AccountsState }) =>
  state.accounts.accounts;

export const selectSelectedAccount = (state: { accounts: AccountsState }) => {
  const { accounts, selectedAccountId } = state.accounts;
  return accounts.find((acc) => acc.id === selectedAccountId) || null;
};

export const selectTotalBalance = (state: { accounts: AccountsState }) =>
  state.accounts.accounts.reduce((sum, acc) => sum + acc.balance, 0);

export const selectAccountsByType = (type: string) => (state: { accounts: AccountsState }) =>
  state.accounts.accounts.filter((acc) => acc.type === type);

export const selectAccountsLoading = (state: { accounts: AccountsState }) =>
  state.accounts.isLoading;

export const selectAccountsError = (state: { accounts: AccountsState }) =>
  state.accounts.error;

export default accountsSlice.reducer;
