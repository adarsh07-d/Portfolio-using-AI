import React from "react";
import { Briefcase, Calendar, MapPin, Zap, Users } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { experience } from "../mock";

const Experience = ({ id }) => {
  return (
    <section id={id} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-lg">My professional journey</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
              Experience
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 transform md:-translate-x-0.5"></div>

            {experience.map((exp, index) => (
              <div key={exp.id} className="relative mb-12">
                {/* Timeline Dot */}
                <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-blue-600 rounded-full transform md:-translate-x-2 z-10">
                  {exp.current && (
                    <div className="absolute -inset-2 bg-blue-600 rounded-full animate-ping opacity-20"></div>
                  )}
                </div>

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-600">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="bg-blue-100 p-2 rounded-lg">
                            <Briefcase className="w-5 h-5 text-blue-600" />
                          </div>
                          {exp.current && (
                            <Badge className="bg-green-100 text-green-800 border-green-200">
                              <Zap className="w-3 h-3 mr-1" />
                              Current
                            </Badge>
                          )}
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {exp.title}
                      </h3>
                      
                      <h4 className="text-lg font-semibold text-blue-600 mb-4">
                        {exp.company}
                      </h4>

                      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {exp.duration}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {exp.location}
                        </div>
                      </div>

                      <p className="text-gray-700 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Future: Add key achievements or responsibilities */}
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center text-sm text-blue-600 font-medium">
                          <Zap className="w-4 h-4 mr-1" />
                          Key Focus: Frontend Development & UI/UX Implementation
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>

          {/* Career Highlights */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Professional Growth</h4>
              <p className="text-gray-600 text-sm">
                Continuously learning and adapting to new technologies in the fast-paced tech industry.
              </p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Innovation Focus</h4>
              <p className="text-gray-600 text-sm">
                Bringing fresh perspectives and modern solutions to development challenges.
              </p>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-indigo-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Team Collaboration</h4>
              <p className="text-gray-600 text-sm">
                Strong interpersonal skills enabling effective teamwork and project success.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;