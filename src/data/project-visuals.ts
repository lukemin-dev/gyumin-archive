export interface ProjectVisual {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  kind: "diagram" | "screen";
}

const warehouseVisualRoot =
  "https://raw.githubusercontent.com/lukemin-dev/warehouse-fire-anomaly-monitor/main/assets/screenshots";

// 프로젝트 카드에 쓰는 대표 이미지입니다. 파일 이름은 프로젝트 slug와 같습니다.
const projectCovers: Record<string, string> = {
  "edms-postgresql-migration": "/projects/covers/edms-postgresql-migration.svg",
  "plm-account-recovery": "/projects/covers/plm-account-recovery.svg",
  "kitech-vision-plc-validation": "/projects/covers/kitech-vision-plc-validation.svg",
  "kitech-ros2-lidar-validation": "/projects/covers/kitech-ros2-lidar-validation.svg",
  "seo-automation": "/projects/covers/seo-automation.svg",
  "warehouse-fire-anomaly-monitor": "/projects/covers/warehouse-fire-anomaly-monitor.webp",
  "backend-interview-tracker": "/projects/covers/backend-interview-tracker.svg",
  "file-organizer-agent": "/projects/covers/file-organizer-agent.svg",
  "crypto-entry-guard": "/projects/covers/crypto-entry-guard.svg",
  "java-socket": "/projects/covers/java-socket.svg",
};

export const projectVisuals: Record<string, ProjectVisual[]> = {
  "edms-postgresql-migration": [
    { src: "/projects/edms-result-check.svg", alt: "두 DB의 건수가 다를 때 SQL 오류와 데이터 차이를 나눈 순서", caption: "건수가 다를 때 고칠 SQL과 데이터 차이를 나눈 순서", width: 800, height: 440, kind: "diagram" },
    { src: "/projects/covers/edms-postgresql-migration.svg", alt: "MSSQL 문법을 PostgreSQL 문법으로 바꾼 예", caption: "전환하면서 자주 바꾼 문법 (공개용으로 단순하게 정리한 예)", width: 800, height: 440, kind: "diagram" },
  ],
  "plm-account-recovery": [{ src: "/projects/plm-account-recovery.svg", alt: "사용자 식별부터 권한 회수·결과 통보까지의 개념도", caption: "사용자 식별부터 권한 회수·결과 통보까지의 개념도 (공개 설명을 바탕으로 재구성)", width: 800, height: 440, kind: "diagram" }],
  "kitech-vision-plc-validation": [{ src: "/projects/kitech-vision-plc-validation.svg", alt: "센서·PLC·카메라 순서로 촬영 누락을 점검한 흐름", caption: "센서·PLC·카메라 순서로 촬영 누락을 점검한 흐름 (공개 설명을 바탕으로 재구성)", width: 800, height: 440, kind: "diagram" }],
  "java-socket": [{ src: "/projects/java-socket.svg", alt: "길이 헤더를 사용한 TCP 메시지 경계 처리 개념도", caption: "설명용 예시: HELLO가 HE와 LLO로 나뉘어 도착해도 수신 버퍼에서 합친 뒤 처리합니다.", width: 900, height: 510, kind: "diagram" }],

  "seo-automation": [
    {
      src: "/projects/seo-automation-pipeline.svg",
      alt: "AI 기반 SEO 자동화 파이프라인 구조도",
      caption: "수집·검증·우선순위 계산·AI 초안·보고서 생성과 장애 대응 흐름",
      width: 1600,
      height: 900,
      kind: "diagram",
    },
  ],
  "warehouse-fire-anomaly-monitor": [
    {
      src: "/projects/warehouse-monitor-architecture.svg",
      alt: "창고 화재 이상 징후 감지 시스템 전체 구조도",
      caption: "센서와 Raspberry Pi부터 AWS EC2, AI 판정, 모바일 앱까지 이어지는 데이터 흐름",
      width: 1600,
      height: 900,
      kind: "diagram",
    },
    {
      src: `${warehouseVisualRoot}/mobile-graph.jpg`,
      alt: "창고 화재 이상 징후 감지 시스템 모바일 대시보드",
      caption: "센서 상태와 AI 판정 결과를 확인하는 모바일 대시보드",
      width: 1080,
      height: 2340,
      kind: "screen",
    },
    {
      src: `${warehouseVisualRoot}/mobile-dashboard.jpg`,
      alt: "창고 화재 이상 징후 감지 시스템 실시간 센서 그래프",
      caption: "MQ-2와 불꽃 센서의 변화를 확인하는 실시간 그래프",
      width: 1080,
      height: 2340,
      kind: "screen",
    },
    {
      src: `${warehouseVisualRoot}/mobile-alerts.jpg`,
      alt: "창고 화재 이상 징후 감지 시스템 경고 이력 화면",
      caption: "규칙 기반 경고와 AI 이상 판정이 저장된 경고 이력",
      width: 1080,
      height: 2340,
      kind: "screen",
    },
  ],
  "backend-interview-tracker": [
    {
      src: "/projects/backend-tracker-architecture.svg",
      alt: "Backend Interview Tracker Spring Boot 계층 구조도",
      caption: "Controller·Service·Repository 계층과 전역 예외 처리, 테스트, CI 구조",
      width: 1600,
      height: 900,
      kind: "diagram",
    },
  ],
  "file-organizer-agent": [
    {
      src: "/projects/file-organizer-flow.svg",
      alt: "File Organizer Agent 안전한 파일 정리 실행 흐름",
      caption: "폴더 스캔부터 dry-run, 충돌 처리, 이동, 로그와 CI까지의 실행 흐름",
      width: 1600,
      height: 900,
      kind: "diagram",
    },
  ],
};

export function getProjectCover(slug: string): string | undefined {
  return projectCovers[slug];
}

export function getProjectVisuals(slug: string): ProjectVisual[] {
  return projectVisuals[slug] ?? [];
}
