export interface MenuItem {
    _id: string;
    name: string;
    description?: string;
    priceCents: number;
  }
  
  export interface Restaurant {
    _id: string;
    name: string;
    category: string;
    tags: string[];
    description?: string;
    address?: string;
    image?: string;
    deliveryFeeCents: number;
    minOrderCents: number;
    deliveryTime: { min: number; max: number };
  }
  
  export interface RestaurantDetail extends Restaurant {
    menu: MenuItem[];
  }
  
  export interface QuoteLine {
    itemId: string;
    name: string;
    unitPriceCents: number;
    quantity: number;
    totalCents: number;
  }
  
  export interface Quote {
    restaurant: { id: string; name: string };
    lines: QuoteLine[];
    subtotalCents: number;
    deliveryCents: number;
    totalCents: number;
    minOrderCents: number;
    belowMinimum: boolean;
    missingCents: number;
    canCheckout: boolean;
  }
  
  export interface OrderConfirmation {
    orderId: string;
    restaurantName: string;
    status: string;
    totalCents: number;
  }