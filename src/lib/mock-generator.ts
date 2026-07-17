import type { Customer, Employee, MockRecord, Product } from "@/types/mock-data";
import type { GenerateRequest } from "./schemas";

const locations = {
  Vietnam: { cities: ["Hồ Chí Minh", "Hà Nội", "Đà Nẵng"], currency: "VND", names: ["Minh Anh", "Gia Hân", "Quang Huy"] },
  "United States": { cities: ["Austin", "Seattle", "Denver"], currency: "USD", names: ["Avery Parker", "Jordan Reed", "Morgan Hayes"] },
  Japan: { cities: ["Tokyo", "Osaka", "Fukuoka"], currency: "JPY", names: ["Haruto Sato", "Yui Tanaka", "Ren Kobayashi"] },
  Singapore: { cities: ["Singapore"], currency: "SGD", names: ["Wei Chen", "Amelia Lim", "Noah Tan"] },
  Germany: { cities: ["Berlin", "Hamburg", "Munich"], currency: "EUR", names: ["Lina Weber", "Jonas Fischer", "Mia Wagner"] },
} as const;

const products = ["Aurora Desk Lamp", "Nimbus Travel Bottle", "Cedar Notebook", "Orbit Wireless Mouse", "Lumen Backpack"];
const categories = ["Home", "Travel", "Stationery", "Electronics", "Accessories"];
const roles = ["Software Engineer", "QA Analyst", "Product Designer", "Data Analyst", "Project Coordinator"];
const departments = ["Engineering", "Quality Assurance", "Design", "Analytics", "Operations"];
const vietnameseProducts = ["Đèn bàn Ánh Dương", "Bình giữ nhiệt Mây", "Sổ tay Gỗ Tuyết Tùng", "Chuột không dây Quỹ Đạo", "Ba lô Ánh Sáng"];
const vietnameseCategories = ["Gia dụng", "Du lịch", "Văn phòng phẩm", "Điện tử", "Phụ kiện"];
const vietnameseRoles = ["Kỹ sư phần mềm", "Chuyên viên kiểm thử", "Nhà thiết kế sản phẩm", "Chuyên viên phân tích dữ liệu", "Điều phối viên dự án"];
const vietnameseDepartments = ["Kỹ thuật", "Đảm bảo chất lượng", "Thiết kế", "Phân tích dữ liệu", "Vận hành"];

function location(country?: string) {
  const fallback = { cities: ["Central City", "Riverside", "Westhaven"], currency: "USD", names: ["Alex Morgan", "Taylor Quinn", "Casey Rowan"] } as const;
  if (!country) return fallback;
  return locations[country as keyof typeof locations] ?? { cities: ["Central City"], currency: "USD", names: ["Alex Morgan", "Taylor Quinn", "Casey Rowan"] };
}

const id = (prefix: string, index: number) => `${prefix}-${String(index + 1).padStart(3, "0")}`;
const slug = (value: string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, "");

export async function generateMockData(request: GenerateRequest): Promise<MockRecord[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const locale = location(request.country);
  const isVietnam = request.country === "Vietnam";

  return Array.from({ length: request.count }, (_, index) => {
    const baseName = locale.names[index % locale.names.length];
    const name = index < locale.names.length ? baseName : `${baseName} ${index + 1}`;
    if (request.type === "customer") {
      const phone = isVietnam
        ? `+84 ${String(901000000 + index)}`
        : `+00-555-${String(1000 + index)}`;
      return { id: id("CUS", index), name, email: `${slug(name)}@example.com`, phone, city: locale.cities[index % locale.cities.length], ...(request.country ? { country: request.country } : {}) } satisfies Customer;
    }
    if (request.type === "product") {
      const productNames = isVietnam ? vietnameseProducts : products;
      const productCategories = isVietnam ? vietnameseCategories : categories;
      return { id: id("PRD", index), name: `${productNames[index % productNames.length]} ${index + 1}`, category: productCategories[index % productCategories.length], price: isVietnam ? (index + 1) * 199000 : (index + 1) * 19.95, currency: locale.currency, stock: (index * 17) % 251, description: isVietnam ? `Sản phẩm hư cấu số ${index + 1} dành cho dữ liệu kiểm thử.` : `Fictional product ${index + 1} for testing.` } satisfies Product;
    }
    const employeeRoles = isVietnam ? vietnameseRoles : roles;
    const employeeDepartments = isVietnam ? vietnameseDepartments : departments;
    const phone = isVietnam
      ? `+84 ${String(902000000 + index)}`
      : `+00-555-${String(2000 + index)}`;
    return { id: id("EMP", index), name, email: `${slug(name)}@example.com`, phone, jobTitle: employeeRoles[index % employeeRoles.length], department: employeeDepartments[index % employeeDepartments.length], salary: isVietnam ? (index + 4) * 12500000 : (index + 4) * 1250, ...(request.country ? { country: request.country } : {}) } satisfies Employee;
  });
}
