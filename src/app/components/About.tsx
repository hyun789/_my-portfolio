export default function About() {
  return (
    <section id="about" className="py-16 section-padding">
      <div className="container-max">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h3 className="text-xl font-semibold mb-4">개발자 소개</h3>
            <p className="text-gray-600 mb-4">
              안녕하세요! 저는 사용자 중심의 웹 개발을 추구하는 개발자입니다.
              새로운 기술을 학습하고 적용하는 것을 좋아하며, 
              팀과의 협업을 통해 더 나은 결과물을 만들어내는 것에 열정을 가지고 있습니다.
            </p>
            <p className="text-gray-600">
              현재는 React, Next.js, Node.js를 주로 사용하여 
              풀스택 웹 개발을 하고 있으며, 지속적으로 성장하는 개발자가 되기 위해 노력하고 있습니다.
            </p>
          </div>
          
          <div className="animate-slide-up">
            <h3 className="text-xl font-semibold mb-4">기술 스택</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Frontend</h4>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Next.js', 'TypeScript', 'Tailwind CSS'].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Backend</h4>
                <div className="flex flex-wrap gap-2">
                  {['Node.js', 'Express', 'MongoDB', 'PostgreSQL'].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}