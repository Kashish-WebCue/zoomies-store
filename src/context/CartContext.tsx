"use client";

import {
  createContext,
  useContext,
  useReducer,
  ReactNode,
} from "react";
import { Bundle, Product } from "@/lib/data";

export interface CartItem {
  product: Product;
  bundle: Bundle;
  isSubscription: boolean;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
  isOrderComplete: boolean;
}

type CartAction =
  | { type: "ADD_ITEM"; product: Product; bundle: Bundle; isSubscription: boolean }
  | { type: "REMOVE_ITEM"; bundleId: string }
  | { type: "UPDATE_QUANTITY"; bundleId: string; quantity: number }
  | { type: "OPEN_DRAWER" }
  | { type: "CLOSE_DRAWER" }
  | { type: "TOGGLE_DRAWER" }
  | { type: "COMPLETE_ORDER" }
  | { type: "RESET" };

const initialState: CartState = {
  items: [],
  isDrawerOpen: false,
  isOrderComplete: false,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find(
        (item) => item.bundle.id === action.bundle.id && item.isSubscription === action.isSubscription
      );
      if (existing) {
        return {
          ...state,
          isDrawerOpen: true,
          items: state.items.map((item) =>
            item.bundle.id === action.bundle.id && item.isSubscription === action.isSubscription
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        isDrawerOpen: true,
        items: [
          ...state.items,
          { product: action.product, bundle: action.bundle, isSubscription: action.isSubscription, quantity: 1 },
        ],
      };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((item) => item.bundle.id !== action.bundleId) };
    case "UPDATE_QUANTITY":
      if (action.quantity <= 0) {
        return { ...state, items: state.items.filter((item) => item.bundle.id !== action.bundleId) };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.bundle.id === action.bundleId ? { ...item, quantity: action.quantity } : item
        ),
      };
    case "OPEN_DRAWER":
      return { ...state, isDrawerOpen: true };
    case "CLOSE_DRAWER":
      return { ...state, isDrawerOpen: false };
    case "TOGGLE_DRAWER":
      return { ...state, isDrawerOpen: !state.isDrawerOpen };
    case "COMPLETE_ORDER":
      return { ...state, isOrderComplete: true };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

interface CartContextType {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function getItemPrice(item: CartItem): number {
  const price = item.isSubscription ? item.bundle.subscribePrice : item.bundle.oneTimePrice;
  return price * item.quantity;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const cartTotal = state.items.reduce((sum, item) => sum + getItemPrice(item), 0);
  const cartCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ state, dispatch, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

export { getItemPrice };
