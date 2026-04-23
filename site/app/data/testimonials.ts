export type Testimonial = {
  author: string;
  source: "Google" | "Yelp";
  quote: string;
  rating: 5;
};

export const testimonials: Testimonial[] = [
  {
    author: "Mary E.",
    source: "Google",
    rating: 5,
    quote:
      "I have been going to Hillsdale Dental Care for many years. Dr. Jacob and the entire staff are wonderful. They are caring, professional, and always make me feel comfortable. I highly recommend this practice to anyone looking for excellent dental care.",
  },
  {
    author: "Johannes H.",
    source: "Yelp",
    rating: 5,
    quote:
      "Best dental office I've ever been to. Dr. Azzarelli is gentle and thorough, and the front desk team is incredibly welcoming. They explained every step of my treatment and made sure I understood my options before moving forward.",
  },
  {
    author: "Evelio V.",
    source: "Google",
    rating: 5,
    quote:
      "Hillsdale Dental Care is the best! I had an emergency and they were able to see me the same day. Dr. Jacob was so kind and took care of everything quickly. The whole team is friendly and professional — I won't go anywhere else.",
  },
  {
    author: "Shahram S.",
    source: "Google",
    rating: 5,
    quote:
      "Dr. Jacob and his team are fantastic. I have been a patient for over a decade and they have always provided outstanding care. The office is clean, modern, and the staff is always friendly. Highly recommend.",
  },
];
