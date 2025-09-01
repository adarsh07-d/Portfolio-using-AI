import React from "react";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { testimonials } from "../mock";

const Testimonials = ({ id }) => {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section id={id} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-lg">What people say</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
              Testimonials
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Here's what colleagues and collaborators have to say about working with me.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="hover:shadow-xl transition-all duration-300 relative">
                <CardContent className="p-6">
                  {/* Quote Icon */}
                  <div className="absolute -top-3 left-6">
                    <div className="bg-blue-600 p-2 rounded-full">
                      <Quote className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-4 mt-4">
                    {renderStars(testimonial.rating)}
                  </div>

                  {/* Message */}
                  <p className="text-gray-700 mb-6 italic leading-relaxed">
                    "{testimonial.message}"
                  </p>

                  {/* Person Info */}
                  <div className="flex items-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {testimonial.position}
                      </p>
                      <p className="text-xs text-blue-600 font-medium">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-blue-50 rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Let's Work Together
              </h3>
              <p className="text-gray-600 mb-6">
                Interested in collaborating? I'd love to hear about your project and 
                discuss how we can create something amazing together.
              </p>
              <div className="flex justify-center">
                <button
                  onClick={() => {
                    const contactSection = document.getElementById("contact");
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition-colors hover:shadow-lg"
                >
                  Get In Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;