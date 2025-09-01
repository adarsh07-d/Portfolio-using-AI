import React from "react";
import { Code, Database, Globe, Users } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { technicalSkills, interpersonalSkills } from "../mock";

const Skills = ({ id }) => {
  const skillIcons = {
    Programming: Code,
    Frontend: Globe,
    Backend: Database,
    Database: Database
  };

  const getSkillColor = (level) => {
    switch (level) {
      case "Expert":
        return "bg-green-100 text-green-800 border-green-200";
      case "Advanced":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getProgressWidth = (level) => {
    switch (level) {
      case "Expert":
        return "90%";
      case "Advanced":
        return "75%";
      default:
        return "60%";
    }
  };

  const skillsByCategory = technicalSkills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <section id={id} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-lg">What I can do</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
              My Skills
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Technical Skills */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Technical Expertise
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.entries(skillsByCategory).map(([category, skills]) => {
                const IconComponent = skillIcons[category] || Code;
                return (
                  <Card key={category} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div className="bg-blue-100 p-3 rounded-full mr-3">
                          <IconComponent className="w-6 h-6 text-blue-600" />
                        </div>
                        <h4 className="font-bold text-gray-900">{category}</h4>
                      </div>
                      <div className="space-y-3">
                        {skills.map((skill) => (
                          <div key={skill.name}>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-sm font-medium text-gray-700">
                                {skill.name}
                              </span>
                              <Badge className={getSkillColor(skill.level)}>
                                {skill.level}
                              </Badge>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                                style={{ width: getProgressWidth(skill.level) }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Interpersonal Skills */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Interpersonal Skills
            </h3>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="bg-indigo-100 p-4 rounded-full">
                    <Users className="w-8 h-8 text-indigo-600" />
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {interpersonalSkills.map((skill) => (
                    <div key={skill.name} className="text-center">
                      <div className="mb-2">
                        <span className="text-lg font-semibold text-gray-900">
                          {skill.name}
                        </span>
                      </div>
                      <Badge className={getSkillColor(skill.level)}>
                        {skill.level}
                      </Badge>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-indigo-600 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: getProgressWidth(skill.level) }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;