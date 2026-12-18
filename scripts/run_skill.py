#!/usr/bin/env python3
"""Python runner and input validator for dgt-crossborder-appstore-compliance."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
