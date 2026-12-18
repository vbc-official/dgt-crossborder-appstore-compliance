import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "097",
  "slug": "dgt-crossborder-appstore-compliance",
  "title": "Tuân thủ pháp lý khi phát hành ứng dụng trên App Store và Google Play tại VN",
  "description": "Rà soát các điều kiện pháp lý bắt buộc khi đưa ứng dụng di động lên Apple App Store và Google Play tại thị trường Việt Nam, bao gồm khai báo giấy phép ngành nghề đặc thù (Game, Fintech, Y tế, TMĐT), chính sách quyền riêng tư và thuế nhà thầu/lệ phí.",
  "category": "TMĐT, Nền tảng số & Bảo vệ Dữ liệu Cá nhân",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Thông tin ứng dụng & Bundle ID",
      "detail": "Tên app, Bundle ID / Package Name, danh mục (Category) trên App Store Connect và Google Play Console."
    },
    {
      "field": "Tính năng cốt lõi của App",
      "detail": "Có giỏ hàng/thanh toán, cho vay/tài chính, trò chơi điện tử, mạng xã hội, đặt khám y tế hay AI tạo sinh không."
    },
    {
      "field": "Giấy phép pháp lý hiện có",
      "detail": "Mã hồ sơ online.gov.vn (nếu TMĐT), Quyết định game G1/G2-G4, giấy phép mạng xã hội hoặc giấy phép hoạt động ngành nghề."
    },
    {
      "field": "Danh sách SDK tích hợp",
      "detail": "Các SDK phân tích, quảng cáo, thanh toán, đăng nhập bên thứ ba nhúng trong mã nguồn app."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra phân loại App và giấy phép con bắt buộc tại Việt Nam",
      "actions": [
        "Nếu app có chức năng đặt hàng/sàn TMĐT: Bắt buộc thực hiện thông báo/đăng ký App trên online.gov.vn (riêng hoặc bổ sung vào hồ sơ website).",
        "Nếu app là Game, Mạng xã hội, Fintech/Cho vay hoặc Khám chữa bệnh từ xa: Chuẩn bị giấy phép/xác nhận chuyên ngành tương ứng để nộp cho Apple/Google khi bị yêu cầu xác minh."
      ]
    },
    {
      "stepTitle": "Đối chiếu App Privacy (Apple) và Data Safety (Google) với SDK thực tế",
      "actions": [
        "Kiểm tra toàn bộ quyền truy cập thiết bị (Camera, Location, Contacts, IDFA/AAID) và dữ liệu mà SDK bên thứ ba thu thập.",
        "Khai báo trung thực trên Store và gắn đường link Chính sách bảo mật công khai (trùng khớp với nội dung trong app)."
      ]
    },
    {
      "stepTitle": "Đảm bảo tính năng Xóa tài khoản (Account Deletion) trong App",
      "actions": [
        "Theo quy định của cả Apple, Google và Luật Bảo vệ dữ liệu cá nhân: Mọi app cho phép tạo tài khoản PHẢI có tính năng xóa tài khoản và dữ liệu cá nhân ngay trong app.",
        "Không được chỉ điều hướng người dùng gọi hotline hoặc gửi email thủ công mà không có luồng xác nhận rõ ràng."
      ]
    },
    {
      "stepTitle": "Chuẩn hóa thanh toán In-App Purchase (IAP) và thuế",
      "actions": [
        "Phân biệt nội dung số tiêu dùng trong app (thường bắt buộc IAP của Apple/Google trừ ngoại lệ theo quy định) và hàng hóa/dịch vụ vật lý ngoài đời thực (được dùng cổng thanh toán nội địa VNPay, MoMo, thẻ...).",
        "Khai báo thông tin thuế (MST Việt Nam) trên App Store Connect / Google Play Console để xử lý đúng nghĩa vụ thuế nhà thầu/GTGT."
      ]
    },
    {
      "stepTitle": "Chuẩn bị bộ hồ sơ giải trình App Review và lưu trữ",
      "actions": [
        "Chuẩn bị tài khoản demo, video quay luồng hoạt động và bản scan giấy phép Việt Nam kèm bản tóm tắt tiếng Anh để phản hồi nhanh nếu bị App Review hỏi.",
        "Theo dõi email thông báo chính sách mới từ Apple/Google dành riêng cho thị trường Việt Nam."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc nhất quán 3 nơi: Quyền thu thập dữ liệu trong Code/SDK = Khai báo trên Data Safety/App Privacy = Nội dung Chính sách bảo mật.",
    "Quy tắc xóa tài khoản: Có nút Tạo tài khoản (Sign Up) -> Bắt buộc phải có nút Xóa tài khoản (Delete Account) dễ tìm trong phần Cài đặt.",
    "Quy tắc giấy phép VN trên Store: App game và app tài chính/TMĐT phát hành tại VN Store phải sẵn sàng xuất trình giấy phép hợp lệ của cơ quan nhà nước Việt Nam."
  ],
  "pitfalls": [
    "Xin giấy phép TMĐT cho website nhưng quên khai báo bổ sung phiên bản App di động trên online.gov.vn.",
    "Khai báo trên Google Play Data Safety là Không thu thập dữ liệu nhưng app lại nhúng Firebase Analytics, Facebook SDK hoặc AdMob.",
    "Không có nút xóa tài khoản trong app khiến bản cập nhật bị Apple/Google từ chối hàng loạt."
  ],
  "checklist": [
    "Ma trận kiểm tra giấy phép pháp lý Việt Nam tương ứng với từng nhóm tính năng của App.",
    "Bảng đối chiếu khai báo App Privacy / Data Safety khớp 100% với SDK trong mã nguồn.",
    "Checklist tính năng bắt buộc trong App (Xóa tài khoản, Consent tách bạch, Thông tin chân trang pháp nhân).",
    "Mẫu thư giải trình kèm tài liệu pháp lý gửi đội ngũ App Review của Apple/Google."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
