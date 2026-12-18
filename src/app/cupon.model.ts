export interface Cupon {
  id: number;
  title: string;
  emoji: string;
  description: string;
  category: 'pipa' | 'rosario';
  badge?: string;
  isRedeemed: boolean;
  terms?: string;
  cooldownHours?: number;
  lastRedeemed?: number;
  requiresInput?: boolean;
  options?: string[];
  userNote?: string;
}
