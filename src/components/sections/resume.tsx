import { ScrollAnimation } from "@/components/scroll-animation";

export function ResumeSection() {
  const experiences = [
    {
      period: "2020 - 현재",
      company: "ABC 디지털",
      position: "수석 UX 컨설턴트",
      description: "핀테크 및 이커머스 분야 주요 프로젝트 리드. 사용자 리서치 및 UX 전략 수립. 디자인 시스템 구축 및 팀 관리."
    },
    {
      period: "2017 - 2020",
      company: "XYZ 인터랙티브",
      position: "UX/UI 디자이너",
      description: "모바일 앱 및 웹 서비스 UX/UI 디자인. 프로토타이핑 및 사용성 테스트 진행. 다양한 산업 분야 프로젝트 참여."
    },
    {
      period: "2015 - 2017",
      company: "디지털 이노베이션",
      position: "UI 디자이너",
      description: "웹 서비스 UI 디자인 및 프론트엔드 개발 지원. 디자인 가이드라인 문서화."
    },
    {
      period: "2013 - 2015",
      company: "크리에이티브 솔루션즈",
      position: "주니어 디자이너",
      description: "웹사이트 및 모바일 앱 UI 디자인. 마케팅 자료 제작 지원."
    }
  ];

  const education = [
    {
      period: "2011 - 2013",
      institution: "서울디자인대학원",
      degree: "디지털 미디어 디자인 석사",
      description: "UX 디자인 및 사용자 중심 설계 전공. 우수 논문상 수상."
    },
    {
      period: "2007 - 2011",
      institution: "한국디지털대학교",
      degree: "시각디자인학과 학사",
      description: "UI/UX 디자인 전공. 학과 수석 졸업."
    }
  ];

  const awards = [
    {
      year: "2022",
      title: "디지털 이노베이션 어워드",
      description: "핀테크 앱 UX 디자인 부문 최우수상"
    },
    {
      year: "2019",
      title: "UX 디자인 어워드",
      description: "사용자 경험 혁신 부문 수상"
    }
  ];

  const certifications = [
    {
      year: "2021",
      title: "Google UX Design Professional Certificate",
      issuer: "Google"
    },
    {
      year: "2018",
      title: "Certified Usability Analyst (CUA)",
      issuer: "Human Factors International"
    }
  ];

  return (
    <section id="resume" className="py-20">
      <div className="container">
        <div className="flex justify-between items-center mb-10">
          <ScrollAnimation>
            <h2 className="text-3xl font-bold inline-block relative">
              <span className="relative z-10">이력</span>
              <span className="absolute bottom-1 left-0 w-full h-3 bg-primary/20 -z-10"></span>
            </h2>
          </ScrollAnimation>
          
          <ScrollAnimation delay={200}>
            <a 
              href="#" 
              className="px-4 py-2 rounded-full border border-border bg-secondary text-secondary-foreground text-sm font-medium transition-colors hover:bg-secondary/80 flex items-center gap-2"
              download
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              이력서 PDF 다운로드
            </a>
          </ScrollAnimation>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* 경력 섹션 */}
          <ScrollAnimation delay={300}>
            <div>
              <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-border">경력</h3>
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <ScrollAnimation key={index} delay={400 + (index * 100)}>
                    <div className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-border">
                      <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-primary transform -translate-x-[7px]"></div>
                      <div className="mb-1 text-sm text-muted-foreground">{exp.period}</div>
                      <h4 className="text-lg font-medium">{exp.position}</h4>
                      <div className="text-primary font-medium mb-2">{exp.company}</div>
                      <p className="text-foreground/70">{exp.description}</p>
                    </div>
                  </ScrollAnimation>
                ))}
              </div>
            </div>
          </ScrollAnimation>
          
          {/* 교육, 수상 및 자격증 섹션 */}
          <div className="space-y-10">
            {/* 교육 */}
            <ScrollAnimation delay={300}>
              <div>
                <h3 className="text-xl font-semibold mb-6 pb-2 border-b border-border">교육</h3>
                <div className="space-y-8">
                  {education.map((edu, index) => (
                    <ScrollAnimation key={index} delay={400 + (index * 100)}>
                      <div className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2px] before:bg-border">
                        <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-accent transform -translate-x-[7px]"></div>
                        <div className="mb-1 text-sm text-muted-foreground">{edu.period}</div>
                        <h4 className="text-lg font-medium">{edu.degree}</h4>
                        <div className="text-primary font-medium mb-2">{edu.institution}</div>
                        <p className="text-foreground/70">{edu.description}</p>
                      </div>
                    </ScrollAnimation>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
            
            {/* 수상 및 자격증 */}
            <ScrollAnimation delay={500}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 수상 */}
                <div>
                  <h3 className="text-xl font-semibold mb-4 pb-2 border-b border-border">수상</h3>
                  <div className="space-y-4">
                    {awards.map((award, index) => (
                      <ScrollAnimation key={index} delay={600 + (index * 100)}>
                        <div className="p-4 bg-card rounded-lg border border-border">
                          <div className="text-sm text-muted-foreground mb-1">{award.year}</div>
                          <h4 className="font-medium mb-1">{award.title}</h4>
                          <p className="text-sm text-foreground/70">{award.description}</p>
                        </div>
                      </ScrollAnimation>
                    ))}
                  </div>
                </div>
                
                {/* 자격증 */}
                <div>
                  <h3 className="text-xl font-semibold mb-4 pb-2 border-b border-border">자격증</h3>
                  <div className="space-y-4">
                    {certifications.map((cert, index) => (
                      <ScrollAnimation key={index} delay={600 + (index * 100)}>
                        <div className="p-4 bg-card rounded-lg border border-border">
                          <div className="text-sm text-muted-foreground mb-1">{cert.year}</div>
                          <h4 className="font-medium mb-1">{cert.title}</h4>
                          <p className="text-sm text-foreground/70">{cert.issuer}</p>
                        </div>
                      </ScrollAnimation>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </div>
    </section>
  );
}