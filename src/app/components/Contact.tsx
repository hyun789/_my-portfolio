import { Mail, Github, Linkedin } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-16 section-padding">
      <div className="container-max">
        <h2 className="text-3xl font-bold text-center mb-12">Contact</h2>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-gray-600 mb-8">
            새로운 기회나 협업에 관심이 있으시면 언제든 연락주세요!
          </p>
          
          <div className="flex justify-center space-x-6">
            <a
              href="mailto:your.email@example.com"
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Mail size={20} />
              <span>Email</span>
            </a>
            
            <a
              href="https://github.com/yourusername"
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>
            
            <a
              href="https://linkedin.com/in/yourusername"
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <p className="text-blue-800 text-sm">
              📧 연락처: your.email@example.com<br />
              📱 포트폴리오 업데이트 중 - 더 많은 내용이 곧 추가됩니다!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}