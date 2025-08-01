import { PropertyProps } from "@/interfaces";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Sunny Villa",
    rating: 4.9,
    address: { city: "Barcelona", country: "Spain" },
    image: "/images/villa1.jpg",
    images: [
      "/images/villa1.jpg",
      "/images/villa2.jpg",
      "/images/villa3.jpg",
      "/images/villa4.jpg",
      "/images/villa5.jpg",
    ],
    description: "A beautiful sunny villa with amazing views.",
    category: ["Wi-Fi", "Pool", "Kitchen", "Parking", "Washer"],
    price: 200,
    reviews: [
      {
        name: "Alice",
        avatar: "/images/user1.jpg",
        rating: 5,
        comment: "Amazing stay! Very clean and well located."
      },
      {
        name: "Bob",
        avatar: "/images/user2.jpg",
        rating: 4,
        comment: "Comfortable and quiet. Would return again."
      }
    ]
  },
];
