export default function Hero() {
  return (
    <section className="pt-24 pb-16 section-padding bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container-max">
        <div className="text-center animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            안녕하세요,
            <br />
            <span className="text-blue-600">개발자 이름</span>입니다
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            사용자 경험을 중시하는 풀스택 개발자로, 
            혁신적인 웹 서비스를 만들어나가고 있습니다.
          </p>
          <div className="space-x-4">
            <a
              href="#projects"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              프로젝트 보기
            </a>
            <a
              href="#contact"
              className="inline-block border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              연락하기
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}