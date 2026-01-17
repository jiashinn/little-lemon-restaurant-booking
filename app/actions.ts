"use server";

export async function createBooking(formData: FormData) {
  const booking = {
    name: formData.get("name"),
    email: formData.get("email"),
    date: formData.get("date"),
    time: formData.get("time"),
    guests: formData.get("guests"),
  };

  console.log("New booking:", booking);

  // In real app:
  // await db.booking.create({ data: booking })
}
let reviews = [
  { id: 1, name: "Alice", message: "Amazing food and atmosphere!", rating: 5 },
  {
    id: 2,
    name: "John",
    message: "Great service, will come again.",
    rating: 4,
  },
  {
    id: 3,
    name: "Nancy",
    message: "Love the food, had a great time there!",
    rating: 4,
  },
];

export async function getReviews() {
  return reviews;
}

export async function addReview(formData: FormData) {
  const newReview = {
    id: Date.now(),
    name: formData.get("name") as string,
    message: formData.get("message") as string,
    rating: Number(formData.get("rating")),
  };

  reviews.unshift(newReview);
}
