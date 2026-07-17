import type { GenerateRequest } from "./schemas";

export const SYSTEM_PROMPT = `Bạn là hệ thống sinh dữ liệu giả phục vụ kiểm thử phần mềm.
Chỉ trả về dữ liệu JSON hợp lệ theo schema được cung cấp.
Không trả markdown, code block hoặc giải thích.
Dữ liệu phải hoàn toàn hư cấu và không đại diện cho người hoặc doanh nghiệp có thật.
Phải trả đúng số lượng bản ghi được yêu cầu và mỗi bản ghi phải đúng schema.
Các bản ghi phải đa dạng, không trùng lặp hoàn toàn.
Email phải hợp lệ và dùng domain example.com.
Không tạo thông tin nhạy cảm như mật khẩu, số thẻ, căn cước hoặc tài khoản thật.
Nếu có quốc gia, tên, thành phố, điện thoại, tiền tệ và cách trình bày phải phù hợp.
Giá, lương và tồn kho phải là số hợp lệ, không phải chuỗi.`;

const schemas = {
  customer: "{ id: CUS-001, name: string, email: name@example.com, phone: string, city: string, country: string }",
  product: "{ id: PRD-001, name: string, category: string, price: positive number, currency: string, stock: non-negative integer, description: string }",
  employee: "{ id: EMP-001, name: string, email: name@example.com, phone: string, jobTitle: string, department: string, salary: positive number, country: string }",
};

export function createUserPrompt(request: GenerateRequest): string {
  const schema = !request.country && request.type !== "product"
    ? schemas[request.type].replace(", country: string", "")
    : schemas[request.type];

  return [
    `Loại dữ liệu: ${request.type}`,
    `Số lượng: ${request.count}`,
    `Quốc gia: ${request.country ?? "đa quốc gia"}`,
    `Schema từng bản ghi: ${schema}`,
    ...(request.country === "Vietnam"
      ? ["Mọi giá trị văn bản có thể bản địa hóa phải viết bằng tiếng Việt có dấu, bao gồm tên sản phẩm, danh mục, mô tả, chức danh và phòng ban. Dùng tên người, thành phố, số điện thoại, tiền tệ và mức giá phù hợp với Việt Nam."]
      : []),
    "Trả về object có duy nhất thuộc tính data chứa mảng bản ghi.",
  ].join("\n");
}
