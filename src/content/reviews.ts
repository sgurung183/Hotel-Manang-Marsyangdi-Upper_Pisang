/** Real public Google reviews, copied word for word (no edits). Reviewer names, ratings and wording are exactly as
 * shown on the hotel's Google listing. Google shows only relative dates, so `posted` is kept as displayed on
 * `googleReviews.checkedOn`. To add or change a review, copy it by hand from the listing; never rewrite it. */
export const googleReviews = {
  rating: "4.3",
  count: 21,
  checkedOn: "December 2026",
  url: "https://www.google.com/travel/hotels/entity/CgsI0OeR_ZmE7rCuARAB/reviews?hl=en-US&gl=us",
} as const;

export type GuestReview = {
  name: string;
  stars: 1 | 2 | 3 | 4 | 5;
  posted: string;
  text: string;
};

export const guestReviews: GuestReview[] = [
  {
    name: "Kristy Dixon",
    stars: 5,
    posted: "a year ago",
    text: "Stayed here in Upper Pisang in the off season as part of our Great Himalaya Trail crossing of Nepal in 2025.\nNice huts with ensuite toilet. Good food and lovely views from the dining room. Owner let us cook our own protein (freeze dried chicken) to add to the dahl bat they made for us.\nShower available but we did not use those facilities. WiFi available, as well as electricity in the room for lighting and charging devices. FYI no cell service (Namaste) in this area.",
  },
  {
    name: "Adammsilverr",
    stars: 5,
    posted: "7 months ago",
    text: "Super kind and helpful people. Gave me all I needed and when I turned sick they got a doctor for me. Couldn’t recommend more.",
  },
  {
    name: "ewin davis",
    stars: 5,
    posted: "4 years ago",
    text: "Incredible place, really nice and modern rooms and bathrooms with an amazing view of Annapurna 2. The food was also delicious. One of the best dal Bhat’s we had on the trek. Highly recommend it.",
  },
  {
    name: "Ramya S",
    stars: 5,
    posted: "4 years ago",
    text: "Amazing place, new rooms and very clean. Beautiful views of Annapurna 2. Highly recommend.",
  },
  {
    name: "Tashi Palzor Sherpa",
    stars: 5,
    posted: "a year ago",
    text: "Best location. Great service. Good view from here.",
  },
  {
    name: "Jagadish Parajuli",
    stars: 5,
    posted: "8 years ago",
    text: "Hospitality was awesome. The breakfast was delicious. Thank you.",
  },
  {
    name: "Bardali Creations",
    stars: 4,
    posted: "8 years ago",
    text: "Nice food and hospitality. The owner is inspiring person !!",
  },
];
