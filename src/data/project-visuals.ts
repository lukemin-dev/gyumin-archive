export interface ProjectVisual {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  kind: "diagram" | "photo" | "screen";
}

// main으로 두면 같은 이름의 그림을 바꿨을 때 한동안 예전 그림이 나옵니다. 그래서 커밋을 정해 둡니다.
const warehouseAssets =
  "https://raw.githubusercontent.com/lukemin-dev/warehouse-fire-anomaly-monitor/2ccf4d708786d2aeca584e601207aa84632e3634/assets";

// 프로젝트 카드에 쓰는 이미지. 파일 이름은 프로젝트 slug와 같습니다.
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
  "semiconductor-manufacturing-ai": "/projects/covers/semiconductor-manufacturing-ai.svg",
  "harness-studio": "/projects/covers/harness-studio.svg",
};

export const projectVisuals: Record<string, ProjectVisual[]> = {
  "edms-postgresql-migration": [
    { src: "/projects/edms-result-check.svg", alt: "두 DB의 건수가 다를 때 쿼리 문제인지 데이터 차이인지 가려낸 순서", caption: "건수가 다르게 나왔을 때 원인을 가려낸 순서", width: 800, height: 440, kind: "diagram" },
    { src: "/projects/covers/edms-postgresql-migration.svg", alt: "MSSQL 문법을 PostgreSQL 문법으로 바꾼 예", caption: "자주 바꾼 문법. 실제 코드가 아니라 단순하게 다시 쓴 예입니다.", width: 800, height: 440, kind: "diagram" },
  ],
  "plm-account-recovery": [
    { src: "/projects/covers/plm-account-recovery.svg", alt: "인사 DB, 그룹웨어, PLM 정보가 같은 사람인지 확인한 뒤 권한을 회수하는 순서", caption: "세 곳의 정보가 같은 사람인지 확인한 뒤 처리합니다.", width: 800, height: 440, kind: "diagram" },
  ],
  "kitech-vision-plc-validation": [
    { src: "/projects/covers/kitech-vision-plc-validation.svg", alt: "컨베이어 위에서 센서, PLC, 카메라 순서로 신호를 확인한 그림", caption: "센서, PLC, 카메라 순서로 신호를 확인했습니다.", width: 800, height: 440, kind: "diagram" },
  ],
  "java-socket": [
    { src: "/projects/covers/java-socket.svg", alt: "두 번에 나뉘어 도착한 HELLO를 합쳐서 처리하는 과정", caption: "HELLO가 HE와 LLO로 나뉘어 도착해도 다섯 글자가 모일 때까지 기다립니다.", width: 800, height: 440, kind: "diagram" },
  ],
  "seo-automation": [
    { src: "/projects/seo-automation-pipeline.svg", alt: "데이터 수집부터 보고서까지 다섯 단계와 단계별 저장", caption: "단계가 끝날 때마다 결과를 저장합니다.", width: 800, height: 440, kind: "diagram" },
  ],
  "warehouse-fire-anomaly-monitor": [
    { src: `${warehouseAssets}/photos/sensors-1.jpg`, alt: "전선을 연결한 불꽃 센서와 가스 센서", caption: "불꽃 센서(왼쪽)와 가스 센서(오른쪽). 아날로그 출력을 연결하기 전 사진입니다.", width: 1920, height: 1080, kind: "photo" },
    { src: "/projects/warehouse-monitor-architecture.svg", alt: "센서 값이 라즈베리파이와 서버를 거쳐 앱에 표시되는 순서", caption: "센서 값이 앱에 보이기까지의 순서", width: 800, height: 440, kind: "diagram" },
    { src: `${warehouseAssets}/screenshots/mobile-dashboard.jpg`, alt: "센서 상태를 보여 주는 앱 첫 화면", caption: "앱 첫 화면", width: 1080, height: 2340, kind: "screen" },
    { src: `${warehouseAssets}/screenshots/mobile-graph.jpg`, alt: "가스와 불꽃 센서 값을 그린 실시간 그래프", caption: "실시간 그래프", width: 1080, height: 2340, kind: "screen" },
    { src: `${warehouseAssets}/screenshots/mobile-alerts.jpg`, alt: "화재와 가스 경고가 쌓인 경고 이력 화면", caption: "경고 이력", width: 1080, height: 2340, kind: "screen" },
  ],
  "semiconductor-manufacturing-ai": [
    { src: "/projects/covers/semiconductor-manufacturing-ai.svg", alt: "1,567건 중 불량 104건, 테스트에서는 26건 중 18건, 시간순으로 나누면 17건 중 7건을 찾은 결과", caption: "칸 하나가 불량 한 건이고, 색칠한 칸이 찾은 불량입니다.", width: 800, height: 440, kind: "diagram" },
    { src: "https://raw.githubusercontent.com/lukemin-dev/semiconductor-manufacturing-ai/main/docs/dashboard.png", alt: "테스트 점수가 위에 있고 샘플을 골라 예측하는 화면", caption: "샘플을 골라 예측하는 화면. 위의 점수는 테스트 데이터로 계산한 값입니다.", width: 1280, height: 720, kind: "photo" },
  ],
  "harness-studio": [
    { src: "/projects/covers/harness-studio.svg", alt: "경로 확인, 수정, 자동 검사, 독립 검수 순서와 걸리면 다시 수정하는 흐름", caption: "테스트나 검수에서 걸리면 수정부터 다시 합니다.", width: 800, height: 440, kind: "diagram" },
    { src: "https://raw.githubusercontent.com/lukemin-dev/harness-studio/main/docs/demo-run.png", alt: "네 단계가 끝난 데모의 실행 로그 화면", caption: "데모를 실행한 화면. 단계만 보여 주고 AI를 부르거나 코드를 고치지는 않습니다.", width: 1650, height: 1071, kind: "photo" },
  ],
  "backend-interview-tracker": [
    { src: "/projects/backend-tracker-architecture.svg", alt: "Controller, Service, Repository를 거쳐 질문을 조회하는 구조", caption: "요청이 처리되는 순서", width: 800, height: 440, kind: "diagram" },
  ],
  "file-organizer-agent": [
    { src: "/projects/file-organizer-flow.svg", alt: "계획을 먼저 보여 주고 --apply가 있을 때만 파일을 옮기는 순서", caption: "--apply를 붙이기 전에는 파일을 옮기지 않습니다.", width: 800, height: 440, kind: "diagram" },
  ],
};

// 앱 화면 아래에 붙이는 설명
const screenNotes: Record<string, string> = {
  "warehouse-fire-anomaly-monitor": "서버를 연결하기 전, 개발 초기에 예시 값으로 띄운 화면입니다.",
};

export function getScreenNote(slug: string): string | undefined {
  return screenNotes[slug];
}

export function getProjectCover(slug: string): string | undefined {
  return projectCovers[slug];
}

export function getProjectVisuals(slug: string): ProjectVisual[] {
  return projectVisuals[slug] ?? [];
}
