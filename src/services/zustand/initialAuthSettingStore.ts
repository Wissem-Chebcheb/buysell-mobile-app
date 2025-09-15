import { create } from 'zustand'

type RoleTypes = 'User' | 'Vendor' | 'Enterprise' | 'Artisan'
interface InitialAuthSettingState {
  role: RoleTypes
  setRole: (role: RoleTypes) => void
}

export const useInitialAuthSettingStore = create<InitialAuthSettingState>((set) => ({
  role: 'User',
  setRole: (role) => set({ role }),
}))
