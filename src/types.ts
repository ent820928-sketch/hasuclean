export interface Appointment {
  id: string;
  services: string[];
  name: string;
  phone: string;
  location: string;
  preferredTime: string;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'dispatched' | 'resolved';
  memo?: string;
}

export interface ServiceOption {
  id: string;
  name: string;
  emoji: string;
  description: string;
  estimatedPrice: string;
}
