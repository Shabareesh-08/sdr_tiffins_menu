export type OutletImage = {
  src: string;
  alt: string;
};

export type Outlet = {
  id: string;
  name: string;
  area: string;
  address: string;
  hours: string;
  hoursNote: string;
  phoneDisplay: string;
  phoneHref: string;
  directionsUrl: string;
  gmbCategory: string;
  rating: number;
  reviewCount: string;
  varieties: readonly string[];
  images: readonly OutletImage[];
};

export const outlets: readonly Outlet[] = [
  {
    id: "gaddiannaram",
    name: "Sahadeva Reddy Sweets Chaat & Tiffins",
    area: "Gaddiannaram",
    address:
      "16-11-740/9/A/38, Gaddiannaram, Dilsukhnagar, Hyderabad, Telangana 500060",
    hours: "7:00 AM – 10:00 PM",
    hoursNote: "Open daily (Mon – Sun)",
    phoneDisplay: "040 4017 1516",
    phoneHref: "tel:04040171516",
    directionsUrl: "https://share.google/9AfMGhB7JReR01iIr",
    gmbCategory: "Indian sweets shop",
    rating: 4.0,
    reviewCount: "1,968",
    varieties: [
      "Pure Ghee Sweets",
      "Namkeen",
      "Juices",
      "Chaat",
      "Tiffins",
      "Sandwiches",
      "Pizzas",
    ],
    images: [
      {
        src: "/outlets/gaddiannaram-1.jpg",
        alt: "Sahadeva Reddy Sweets Chaat & Tiffins Gaddiannaram storefront",
      },
      {
        src: "/outlets/gaddiannaram-2.jpg",
        alt: "Sweets and namkeen counter inside Gaddiannaram outlet",
      },
      {
        src: "/outlets/gaddiannaram-3.jpg",
        alt: "Fresh chaat served at Gaddiannaram outlet",
      },
      {
        src: "/outlets/gaddiannaram-4.jpg",
        alt: "Pure ghee sweets display case at Gaddiannaram outlet",
      },
    ],
  },
  {
    id: "dilsukhnagar",
    name: "Sahadeva Reddy Sweets Chaat and Tiffins",
    area: "Dilsukhnagar",
    address:
      "11-477, 16, 6/1 1 1, Chaitanyapuri Main Rd, Dilsukhnagar, Hyderabad, Telangana 500060",
    hours: "8:00 AM – 9:00 PM",
    hoursNote: "Open daily (Mon – Sun)",
    phoneDisplay: "040 4006 1516",
    phoneHref: "tel:04040061516",
    directionsUrl: "https://share.google/pTY07T50QYmbRSJyD",
    gmbCategory: "Indian sweets shop",
    rating: 4.2,
    reviewCount: "103",
    varieties: [
      "Pure Ghee Sweets",
      "Namkeen",
      "Juices",
      "Chaat",
      "Tiffins",
      "Sandwiches",
      "Pizzas",
    ],
    images: [
      {
        src: "/outlets/dilsukhnagar-1.jpg",
        alt: "Sahadeva Reddy Sweets Chaat and Tiffins Chaitanyapuri Dilsukhnagar storefront",
      },
      {
        src: "/outlets/dilsukhnagar-2.jpg",
        alt: "Fresh packaged snacks at Dilsukhnagar outlet",
      },
      {
        src: "/outlets/dilsukhnagar-3.jpg",
        alt: "Crispy dosa tiffin served with chutneys at Dilsukhnagar outlet",
      },
      {
        src: "/outlets/dilsukhnagar-4.jpg",
        alt: "Indoor dining seating area at Dilsukhnagar outlet",
      },
    ],
  },
];
