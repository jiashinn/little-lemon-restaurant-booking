import { getReviews } from "../actions";

export default async function Reviews() {
  const reviews = await getReviews();

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-500">
          Customer Reviews
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-600">{review.name}</h4>
                <span className="text-yellow-500">
                  {"⭐".repeat(review.rating)}
                </span>
              </div>
              <p className="text-gray-600 text-sm">{review.message}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
