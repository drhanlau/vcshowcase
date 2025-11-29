import { Anchor, Aperture, Archive, Award, Bell, Bluetooth, Gamepad2, Image, Receipt, Shirt } from 'lucide-react';

export interface AppData {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: any;
  color: string;
  size: 'small' | 'medium' | 'large';
  url?: string;
}

export const apps: AppData[] = [
  {
    id: '1',
    title: 'Receipt King',
    description: 'An AI receipt scanner and recorder using OCR technology.',
    category: 'Productivity',
    icon: Receipt,
    color: 'bg-blue-500',
    size: 'medium',
    url: 'https://receiptking.theleadapps.com',
  },
  {
    id: '2',
    title: 'Snake Game',
    description: 'Classic Snake game with a modern twist.',
    category: 'Games',
    icon: Gamepad2,
    color: 'bg-green-500',
    size: 'small',
    url: 'https://snake.theleadapps.com',
  },
  {
    id: '3',
    title: 'FlowState',
    description: 'Ambient soundscapes to help you get in the zone.',
    category: 'Health & Fitness',
    icon: Aperture,
    color: 'bg-teal-500',
    size: 'small',
  },
  {
    id: '4',
    title: 'Z-Image Generator',
    description: "It's an image generator using latest Alibaba Z-Image model.",
    category: 'Graphics',
    icon: Image,
    color: 'bg-rose-500',
    size: 'medium',
    url: 'https://zimage.theleadapps.com',
  },
  {
    id: '5',
    title: 'Lumina',
    description: 'Smart home controller for your lighting setup.',
    category: 'Utilities',
    icon: Anchor,
    color: 'bg-amber-500',
    size: 'small',
  },
  {
    id: '6',
    title: 'Echo',
    description: 'Voice recorder with instant transcription.',
    category: 'Utilities',
    icon: Bell,
    color: 'bg-indigo-500',
    size: 'small',
  },
  {
    id: '7',
    title: 'Halloween Clothes Changer',
    description: 'Instantly try on spooky Halloween costumes with AI.',
    category: 'Photo & Video',
    icon: Shirt,
    color: 'bg-orange-500',
    size: 'large',
    url: 'https://halloween.theleadapps.com/',
  },
  {
    id: '8',
    title: 'Orbit',
    description: 'Social network for close friends and family.',
    category: 'Social',
    icon: Bluetooth,
    color: 'bg-cyan-500',
    size: 'small',
  },
  {
    id: '9',
    title: 'Vault',
    description: 'Secure password manager with biometric login.',
    category: 'Security',
    icon: Archive,
    color: 'bg-slate-600',
    size: 'small',
  },
  {
    id: '10',
    title: 'Pulse',
    description: 'Real-time news aggregator tailored to you.',
    category: 'News',
    icon: Award,
    color: 'bg-red-500',
    size: 'medium',
  },

];
