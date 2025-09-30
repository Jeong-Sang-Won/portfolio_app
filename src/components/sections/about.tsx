import Image from "next/image";
import { ScrollAnimation } from "@/components/scroll-animation";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <ScrollAnimation className="w-full md:w-1/3 flex justify-center" delay={100}>
            <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-primary/20">
              {/* 프로필 이미지 대신 그라데이션 배경 사용 */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-accent/40" />
              <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-primary-foreground">
                홍길동
              </div>
            </div>
          </ScrollAnimation>
          
          <div className="w-full md:w-2/3">
            <ScrollAnimation delay={200}>
              <h2 className="text-3xl font-bold mb-6 inline-block relative">
                <span className="relative z-10">소개</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-primary/20 -z-10"></span>
              </h2>
            </ScrollAnimation>
            
            <div className="space-y-4 text-foreground/80">
              <ScrollAnimation delay={300}>
                <p>
                  안녕하세요, 사용자 경험을 중심으로 디지털 서비스를 기획하고 설계하는 UX 컨설턴트입니다.
                  10년 이상의 경력 동안 다양한 산업 분야에서 사용자 중심 디자인 방법론을 적용하여 비즈니스 가치를 창출해왔습니다.
                </p>
              </ScrollAnimation>
              
              <ScrollAnimation delay={400}>
                <p>
                  제 업무 철학은 <strong className="text-primary font-medium">복잡한 문제를 단순하게 해결하는 것</strong>입니다.
                  사용자 리서치부터 프로토타이핑, 테스트까지 전체 UX 프로세스를 주도하며,
                  데이터 기반의 의사결정을 통해 사용자와 비즈니스 목표를 모두 달성하는 솔루션을 제공합니다.
                </p>
              </ScrollAnimation>
              
              <ScrollAnimation delay={500}>
                <p>
                  특히 핀테크, 이커머스, 교육 분야에서의 전문성을 갖추고 있으며,
                  복잡한 시스템을 직관적이고 사용하기 쉬운 인터페이스로 재구성하는 작업에 강점이 있습니다.
                </p>
              </ScrollAnimation>
              
              <ScrollAnimation delay={600}>
                <div className="pt-4">
                  <h3 className="text-xl font-semibold mb-3">업무 스타일</h3>
                  <ul className="list-disc list-inside space-y-2 pl-2">
                    <li>철저한 사용자 리서치 기반 의사결정</li>
                    <li>협업과 커뮤니케이션 중시</li>
                    <li>지속적인 학습과 트렌드 분석</li>
                    <li>데이터 기반의 객관적 접근</li>
                  </ul>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}