import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import type {
  RegistrationDetails,
  RegistrationOtpDetails,
  RegistrationState,
} from './registration.types'

const initialState: RegistrationState = {
  details: null,
  otpDetails: null,
}

const registrationSlice = createSlice({
  name: 'registration',
  initialState,

  reducers: {
    setRegistrationDetails(
      state,
      action: PayloadAction<RegistrationDetails>
    ) {
      state.details = action.payload
      state.otpDetails = null
    },

    setRegistrationOtpDetails(
      state,
      action: PayloadAction<RegistrationOtpDetails>
    ) {
      state.otpDetails = action.payload
    },

    clearRegistrationDetails() {
      return initialState
    },
  },

  selectors: {
    selectRegistrationDetails: (state) => state.details,

    selectRegistrationOtpDetails: (state) => state.otpDetails,
  },
})

export const {
  setRegistrationDetails,
  setRegistrationOtpDetails,
  clearRegistrationDetails,
} = registrationSlice.actions

export const {
  selectRegistrationDetails,
  selectRegistrationOtpDetails,
} = registrationSlice.selectors

export default registrationSlice.reducer