export interface Offer {
  id: number;
  title: string;
  description?: string;
  price: number;
  currency?: string;
  tags?: string[];
  isNew?: boolean;
}
