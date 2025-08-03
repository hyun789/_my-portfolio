export default function Projects() {
  const projects = [
    {
      title: "프로젝트 준비 중",
      description: "곧 멋진 프로젝트들을 보여드릴 예정입니다.",
      status: "준비중"
    },
    {
      title: "포트폴리오 업데이트",
      description: "더 많은 프로젝트와 상세한 내용을 준비하고 있습니다.",
      status: "진행중"
    }
  ]

  return (
    <section id="projects" className="py-16 section-padding bg-gray-50">
      <div className="container-max">
        <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                  {project.status}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="text-sm text-blue-600">
                업데이트 예정...
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            더 많은 프로젝트들을 준비하고 있습니다.
          </p>
          <p className="text-sm text-gray-500">
            GitHub에서 더 많은 코드를 확인해보세요!
          </p>
        </div>
      </div>
    </section>
  )
}