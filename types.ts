
export interface ServiceItem {
  name: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
  image: string;
}

export interface ContactInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
}
