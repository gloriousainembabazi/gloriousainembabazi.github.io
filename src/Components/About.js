import React from 'react';

const About = ({ data, isVisible }) => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
        <div className={`text-lg leading-relaxed space-y-6 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-center text-xl font-semibold text-blue-300">
            Hello, I'm Ainembabazi Glorious
          </p>
          <p>
            I'm a passionate and dedicated full-stack developer with expertise in modern web technologies. 
            I love creating innovative solutions and bringing ideas to life through clean, efficient code. 
            With a strong foundation in both frontend and backend development, I enjoy tackling complex 
            challenges and delivering exceptional user experiences.
          </p>
          <p>
            When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
            or continuously learning to stay at the forefront of web development trends.
          </p>
        </div>
        
        <div className="mt-12">
          <h3 className="text-2xl font-semibold mb-8 text-center">Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.skills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-blue-300">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full transition-all duration-1000"
                    style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;