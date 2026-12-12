export const siteName = 'Folio Books'

export const storeDetails = {
  freeShippingThreshold: 499,
  returnWindowDays: 7,
} as const

export const siteNavigation = [
  { label: 'Shop', href: '#shop' },
  { label: 'Why Folio', href: '#why-folio' },
] as const

export const accountsUnavailableMessage =
  'Accounts are not connected yet, so nothing was submitted. Sign in and account creation will work once the account service is set up.'
