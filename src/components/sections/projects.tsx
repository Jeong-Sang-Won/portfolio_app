"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollAnimation } from "@/components/scroll-animation";

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  role: string;
  technologies: string[];
  imageUrl?: string;
  link?: string;
}

const projects: Project[] = [
  {
    id: "fintech-app",
    title: "핀테크 앱 리디자인",
    description: "사용자 경험 개선을 통한 전환율 30% 증가. 복잡한 금융 기능을 직관적인 UI로 단순화하고, 사용자 온보딩 프로세스를 최적화했습니다.",
    tags: ["UX리서치", "UI디자인", "프로토타이핑"],
    role: "UX/UI 디자이너",
    technologies: ["Figma", "Hotjar", "Google Analytics"],
  },
  {
    id: "ecommerce-platform",
    title: "이커머스 플랫폼 UX 개선",
    description: "장바구니 이탈률 25% 감소 및 결제 완료율 개선. 사용자 테스트를 통해 식별된 문제점을 해결하고 구매 여정을 최적화했습니다.",
    tags: ["UX컨설팅", "정보설계", "A/B테스트"],
    role: "UX 컨설턴트",
    technologies: ["Adobe XD", "Optimizely", "UserTesting"],
  },
  {
    id: "edu-platform",
    title: "교육 플랫폼 서비스 기획",
    description: "맞춤형 학습 경험을 제공하는 온라인 교육 플랫폼 기획. 학습자와 교육자의 니즈를 모두 충족시키는 인터페이스 설계.",
    tags: ["서비스기획", "UX리서치", "프로토타이핑"],
    role: "서비스 기획자",
    technologies: ["Figma", "Miro", "Maze"],
  },
  {
    id: "healthcare-app",
    title: "헬스케어 앱 UX 디자인",
    description: "사용자 건강 데이터 시각화 및 직관적인 건강 관리 기능 설계. 복잡한 의료 정보를 이해하기 쉽게 전달하는 UX 디자인.",
    tags: ["UX디자인", "데이터시각화", "접근성"],
    role: "UX 디자이너",
    technologies: ["Sketch", "InVision", "Zeplin"],
  },
  {
    id: "dashboard",
    title: "기업용 대시보드 리디자인",
    description: "복잡한 데이터 시각화 및 분석 도구를 직관적인 인터페이스로 재설계. 사용자 효율성 40% 향상.",
    tags: ["UI디자인", "데이터시각화", "사용성테스트"],
    role: "UX/UI 디자이너",
    technologies: ["Figma", "D3.js", "UserZoom"],
  },
  {
    id: "mobile-banking",
    title: "모바일 뱅킹 앱 UX 컨설팅",
    description: "사용자 중심 금융 서비스 경험 설계. 보안과 사용 편의성의 균형을 맞춘 인터페이스 디자인.",
    tags: ["UX컨설팅", "정보설계", "프로토타이핑"],
    role: "UX 컨설턴트",
    technologies: ["Adobe XD", "Axure RP", "Lookback"],
  }
];

export function ProjectsSection() {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // 모든 태그 추출 (중복 제거)
  const allTags = Array.from(new Set(projects.flatMap(project => project.tags)));
  
  // 태그 필터링
  const filteredProjects = activeTag 
    ? projects.filter(project => project.tags.includes(activeTag))
    : projects;

  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container">
        <ScrollAnimation>
          <h2 className="text-3xl font-bold mb-10 inline-block relative">
            <span className="relative z-10">프로젝트</span>
            <span className="absolute bottom-1 left-0 w-full h-3 bg-primary/20 -z-10"></span>
          </h2>
        </ScrollAnimation>
        
        {/* 태그 필터 */}
        <ScrollAnimation delay={200}>
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              onClick={() => setActiveTag(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTag === null 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              전체
            </button>
            
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTag === tag 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </ScrollAnimation>
        
        {/* 프로젝트 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ScrollAnimation key={project.id} delay={300 + (index * 100)}>
              <div 
                className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-all cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* 프로젝트 썸네일 (이미지 대신 그라데이션 배경) */}
                <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <h3 className="text-xl font-semibold px-4 text-center">{project.title}</h3>
                </div>
                
                <div className="p-6">
                  <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="px-2 py-1 bg-secondary text-xs rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="text-sm text-muted-foreground">
                    <p><strong>역할:</strong> {project.role}</p>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
        
        {/* 프로젝트 상세 모달 */}
        {selectedProject && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-fadeIn">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold">{selectedProject.title}</h3>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-full hover:bg-secondary"
                  >
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
                
                {/* 프로젝트 상세 내용 */}
                <div className="space-y-6">
                  {selectedProject.imageUrl && (
                    <div className="rounded-lg overflow-hidden h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <h3 className="text-xl font-semibold px-4 text-center">{selectedProject.title}</h3>
                    </div>
                  )}
                  
                  <div>
                    <h4 className="text-lg font-semibold mb-2">프로젝트 개요</h4>
                    <p className="text-foreground/80">{selectedProject.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-semibold mb-2">담당 역할</h4>
                      <p className="text-foreground/80">{selectedProject.role}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold mb-2">사용 기술</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.technologies.map(tech => (
                          <span 
                            key={tech} 
                            className="px-3 py-1 bg-secondary rounded-full text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  {selectedProject.link && (
                    <div className="pt-4">
                      <a 
                        href={selectedProject.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="px-6 py-2 rounded-full bg-primary text-primary-foreground text-center font-medium transition-colors hover:bg-primary/90 inline-block"
                      >
                        프로젝트 보기
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}