import { Star } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";

export default function Review() {
  const reviews = [
    {
      id: 1,
      name: "John Doe",
      role: "Software Engineer",
      review:
        "I've been using Upper for a few months now and it's been great. I've made a lot of money and I'm very happy with the platform.",
      rating: 5,
    },
    {
      id: 2,
      name: "Jane Doe",
      role: "Entrepreneur",
      review:
        "I've been using Upper for a few months now and it's been great. I've made a lot of money and I'm very happy with the platform.",
      rating: 5,
    },
    {
      id: 3,
      name: "Jack Doe",
      role: "Software Engineer",
      review:
        "I've been using Upper for a few months now and it's been great. I've made a lot of money and I'm very happy with the platform.",
      rating: 5,
    },
  ];

  return (
    <section className="lg:bg-white lg:py-20 lg:px-32 mb-2 lg:mb-8">
      <div className="capped-width flex flex-col gap-4 items-center justify-center text-center">
        <h2 id="reviews-heading" className="text-3xl lg:text-5xl font-bold">
          What our users say
        </h2>
        <p className="font-normal max-w-2xs lg:max-w-none">
          Join thousands of satisfied users who are growing their wealth with
          Upper
        </p>
        <div
          role="list"
          aria-label="User reviews"
          className="w-full flex overflow-x-scroll gap-2.5 lg:gap-8 items-center lg:justify-center"
        >
          {reviews.map((review) => (
            <article
              key={review.id}
              role="listitem"
              className="flex flex-col gap-10 w-[320px] shrink-0"
            >
              <Card key={review.id} className="flex flex-col gap-10 h-full">
                <CardHeader>
                  <div className="flex items-center">
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <Star
                        className="w-4 h-4 text-yellow-500"
                        key={index}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="text-left">
                  <blockquote>
                    <p>{review.review}</p>
                  </blockquote>
                </CardContent>
                <CardFooter>
                  <div className="flex gap-4 items-center">
                    <div
                      className="flex items-center justify-center w-10 h-10 bg-black/10 rounded-full"
                      aria-hidden="true"
                    >
                      P
                    </div>
                    <div className="flex flex-col items-start text-left">
                      <p>{review.name}</p>
                      <p>{review.role}</p>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
