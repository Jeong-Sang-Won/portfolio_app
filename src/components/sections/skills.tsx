"use client";

import { useState } from "react";
import { ScrollAnimation } from "@/components/scroll-animation";

interface Skill {
  name: string;
  level: number;
  category: string;
  description: string;
}

const skills: Skill[] = [
  {
    name: "UX 리서치",
    level: 90,
    category: "UX",
    description: "사용자 인터뷰, 퍼소나 개발, 저니맵 작성, A/B 테스트 등 다양한 리서치 방법론 활용"
  },
  {
    name: "정보 설계",
    level: 85,
    category: "UX",
    description: "복잡한 정보를 체계적으로 구조화하고 사용자 중심의 네비게이션 설계"
  },
  {
    name: "프로토타이핑",
    level: 80,
    category: "UX",
    description: "로우-하이 피델리티 프로토타입 제작 및 사용성 테스트 진행"
  },
  {
    name: "Figma",
    level: 95,
    category: "Tool",
    description: "디자인 시스템 구축, 인터랙션 디자인, 협업 워크플로우 최적화"
  },
  {
    name: "Adobe XD",
    level: 85,
    category: "Tool",
    description: "UI 디자인, 프로토타이핑, 디자인 스펙 문서화"
  },
  {
    name: "Sketch",
    level: 75,
    category: "Tool",
    description: "UI 컴포넌트 디자인, 심볼 시스템 활용"
  },
  {
    name: "HTML/CSS",
    level: 70,
    category: "Development",
    description: "기본적인 웹 페이지 구현 및 스타일링, 반응형 디자인 적용"
  },
  {
    name: "Google Analytics",
    level: 80,
    category: "Analytics",
    description: "사용자 행동 분석, 전환율 최적화, 데이터 기반 의사결정"
  },
  {
    name: "Hotjar",
    level: 75,
    category: "Analytics",
    description: "히트맵, 세션 레코딩을 통한 사용자 행동 패턴 분석"
  }
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);

  const categories = Array.from(new Set(skills.map(skill => skill.category)));
  
  const filteredSkills = activeCategory 
    ? skills.filter(skill => skill.category === activeCategory)
    : skills;

  return (
    <section id="skills" className="py-20">
      <div className="container">
        <ScrollAnimation>
          <h2 className="text-3xl font-bold mb-10 inline-block relative">
            <span className="relative z-10">기술 스택</span>
            <span className="absolute bottom-1 left-0 w-full h-3 bg-primary/20 -z-10"></span>
          </h2>
        </ScrollAnimation>
        
        {/* 카테고리 필터 */}
        <ScrollAnimation delay={200}>
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === null 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              전체
            </button>
            
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </ScrollAnimation>
        
        {/* 스킬 목록 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <ScrollAnimation key={skill.name} delay={300 + (index * 100)}>
              <div 
                className="bg-card rounded-lg p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
                onMouseEnter={() => setActiveSkill(skill)}
                onMouseLeave={() => setActiveSkill(null)}
              >
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold">{skill.name}</h3>
                  <span className="text-sm text-muted-foreground">{skill.category}</span>
                </div>
                
                <div className="w-full h-2 bg-secondary rounded-full mb-2">
                  <div 
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                
                <div className="flex justify-between text-xs text-muted-foreground mb-4">
                  <span>초급</span>
                  <span>중급</span>
                  <span>고급</span>
                </div>
                
                {/* 툴팁 (hover 시 표시) */}
                {activeSkill === skill && (
                  <div className="mt-3 text-sm text-foreground/80">
                    {skill.description}
                  </div>
                )}
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}