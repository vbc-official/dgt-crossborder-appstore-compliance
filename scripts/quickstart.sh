#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="097"
SKILL_SLUG="dgt-crossborder-appstore-compliance"
REPO_URL="https://github.com/vbc-official/dgt-crossborder-appstore-compliance.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin ứng dụng & Bundle ID" "Tên app, Bundle ID / Package Name, danh mục (Category) trên App Store Connect và Google Play Console."
  printf '  - %s: %s\n' "Tính năng cốt lõi của App" "Có giỏ hàng/thanh toán, cho vay/tài chính, trò chơi điện tử, mạng xã hội, đặt khám y tế hay AI tạo sinh không."
  printf '  - %s: %s\n' "Giấy phép pháp lý hiện có" "Mã hồ sơ online.gov.vn (nếu TMĐT), Quyết định game G1/G2-G4, giấy phép mạng xã hội hoặc giấy phép hoạt động ngành nghề."
  printf '  - %s: %s\n' "Danh sách SDK tích hợp" "Các SDK phân tích, quảng cáo, thanh toán, đăng nhập bên thứ ba nhúng trong mã nguồn app."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Ma trận kiểm tra giấy phép pháp lý Việt Nam tương ứng với từng nhóm tính năng của App."
  printf '%s\n' "2. [ ] Bảng đối chiếu khai báo App Privacy / Data Safety khớp 100% với SDK trong mã nguồn."
  printf '%s\n' "3. [ ] Checklist tính năng bắt buộc trong App (Xóa tài khoản, Consent tách bạch, Thông tin chân trang pháp nhân)."
  printf '%s\n' "4. [ ] Mẫu thư giải trình kèm tài liệu pháp lý gửi đội ngũ App Review của Apple/Google."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
