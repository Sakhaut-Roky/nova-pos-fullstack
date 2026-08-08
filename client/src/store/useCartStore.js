import { create } from 'zustand';

/**
 * Zustand Global Cart & Session Store for POS Terminal.
 * Provides high-performance reactive cart state, quantity management,
 * discounts, tax calculations, and warehouse assignment.
 */
export const useCartStore = create((set, get) => ({
  cart: [],
  customerName: 'Walk-in Customer',
  customerPhone: '',
  discountAmount: 0,
  warehouseId: 1,

  // Add variant to cart (Increment if already exists)
  addItem: (variant) => {
    const { cart } = get();
    const existingIndex = cart.findIndex(item => item.variant_id === variant.id);

    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
      set({ cart: updatedCart });
    } else {
      const newItem = {
        variant_id: variant.id,
        sku: variant.sku,
        name: variant.product_name || variant.name,
        variant_name: variant.variant_name,
        unit_price: Number(variant.retail_price),
        tax_rate: Number(variant.tax_rate || 0),
        quantity: 1,
        discount: 0
      };
      set({ cart: [...cart, newItem] });
    }
  },

  // Update item quantity directly
  updateQuantity: (variant_id, newQty) => {
    if (newQty <= 0) {
      get().removeItem(variant_id);
      return;
    }
    set(state => ({
      cart: state.cart.map(item =>
        item.variant_id === variant_id ? { ...item, quantity: Number(newQty) } : item
      )
    }));
  },

  // Remove single item
  removeItem: (variant_id) => {
    set(state => ({
      cart: state.cart.filter(item => item.variant_id !== variant_id)
    }));
  },

  // Apply order-level discount
  setDiscount: (amount) => set({ discountAmount: Number(amount) }),

  // Set Customer Details
  setCustomer: (name, phone = '') => set({ customerName: name, customerPhone: phone }),

  // Set Warehouse
  setWarehouse: (id) => set({ warehouseId: id }),

  // Reset Cart State
  clearCart: () => set({
    cart: [],
    customerName: 'Walk-in Customer',
    customerPhone: '',
    discountAmount: 0
  }),

  // Computed Financial Totals
  getSubtotal: () => {
    return get().cart.reduce((sum, item) => sum + (item.unit_price * item.quantity - item.discount), 0);
  },

  getTaxTotal: () => {
    return get().cart.reduce((sum, item) => {
      const lineSubtotal = (item.unit_price * item.quantity) - item.discount;
      return sum + (lineSubtotal * (item.tax_rate / 100));
    }, 0);
  },

  getGrandTotal: () => {
    const subtotal = get().getSubtotal();
    const tax = get().getTaxTotal();
    const discount = get().discountAmount;
    return Math.max(0, (subtotal - discount) + tax);
  }
}));
