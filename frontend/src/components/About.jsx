import React from "react";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { personalInfo, education } from "../mock";

const About = ({ id }) => {
  return (
    <section id={id} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-lg">Get to know me</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
              About Me
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Personal Story */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                My Journey in Technology
              </h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  I'm a passionate B.Tech graduate in Computer Science Engineering with a specialization in Data Science from Galgotias College of Engineering & Technology. My journey in technology began with curiosity and has evolved into a deep passion for creating impactful digital solutions.
                </p>
                <p>
                  Currently working as a Frontend Developer Intern at CodVeda Technology, I focus on building responsive, user-centric web applications using modern technologies like React.js, HTML5, CSS3, and JavaScript. My approach combines technical expertise with strong problem-solving abilities.
                </p>
                <p>
                  What sets me apart is my commitment to continuous learning and my ability to translate complex problems into elegant, user-friendly solutions. I believe in the power of clean code, intuitive design, and collaborative development.
                </p>
              </div>

              {/* Key Highlights */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Focus Areas</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Frontend Development</li>
                    <li>• Responsive Design</li>
                    <li>• Problem Solving</li>
                  </ul>
                </div>
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-indigo-900 mb-2">Interests</h4>
                  <ul className="text-sm text-indigo-700 space-y-1">
                    <li>• Web Technologies</li>
                    <li>• Data Science</li>
                    <li>• UI/UX Design</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Side - Education */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Education
              </h3>
              <div className="space-y-6">
                {education.map((edu) => (
                  <Card key={edu.id} className="border-l-4 border-l-blue-600 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-blue-100 p-3 rounded-full">
                          <GraduationCap className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 text-lg mb-2">
                            {edu.degree}
                          </h4>
                          <h5 className="font-semibold text-blue-600 mb-2">
                            {edu.institution}
                          </h5>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              {edu.location}
                            </div>
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {edu.duration}
                            </div>
                            <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                              {edu.percentage}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;