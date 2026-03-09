import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from './CartContext';

export interface OrderItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  totalPrice: number;
  date: string;
  status: 'pending' | 'shipping' | 'completed';
}

interface OrderContextType {
  currentOrder: Order | null;
  placeOrder: (items: OrderItem[], totalPrice: number) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  const placeOrder = (items: OrderItem[], totalPrice: number) => {
    const newOrder: Order = {
      id: `ORD-${new Date().getTime()}`,
      items: [...items],
      totalPrice,
      date: new Date().toLocaleDateString('th-TH', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'shipping'
    };
    setCurrentOrder(newOrder);
  };

  return (
    <OrderContext.Provider value={{ currentOrder, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrder must be used within an OrderProvider');
  return context;
};
