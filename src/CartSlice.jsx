import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: []
  },
  reducers: {
    addItem: (state, action) => {
      const plant = action.payload
      const existingPlant = state.items.find(item => item.name === plant.name)

      if (existingPlant) {
        existingPlant.quantity += 1
      } else {
        state.items.push({ ...plant, quantity: 1 })
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.name !== action.payload)
    },
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload
      const plant = state.items.find(item => item.name === name)

      if (plant && quantity > 0) {
        plant.quantity = quantity
      }
    }
  }
})

export const { addItem, removeItem, updateQuantity } = cartSlice.actions
export default cartSlice.reducer
