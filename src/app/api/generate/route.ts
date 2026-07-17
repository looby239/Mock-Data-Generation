import { NextResponse } from "next/server";
import { zodTextFormat } from "openai/helpers/zod";
import { generateMockData } from "@/lib/mock-generator";
import { getOpenAIClient, OPENAI_MODEL } from "@/lib/openai";
import { createUserPrompt, SYSTEM_PROMPT } from "@/lib/prompts";
import { GenerateRequestSchema, outputSchemaFor } from "@/lib/schemas";

export const runtime = "nodejs";

const errorResponse = (error: string, status: number) =>
  NextResponse.json({ success: false, error }, { status });

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("Nội dung JSON không hợp lệ.", 400);
  }

  const parsed = GenerateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse("Dữ liệu đầu vào không hợp lệ.", 400);
  }

  try {
    const input = parsed.data;
    const outputSchema = outputSchemaFor(input);
    const data = process.env.AI_MOCK_MODE === "true"
      ? await generateMockData(input)
      : (await getOpenAIClient().responses.parse({
          model: OPENAI_MODEL,
          instructions: SYSTEM_PROMPT,
          input: createUserPrompt(input),
          text: { format: zodTextFormat(outputSchema, `${input.type}_records`) },
        })).output_parsed?.data;

    const validated = outputSchema.safeParse({ data });
    if (!validated.success) {
      return errorResponse(`AI trả về dữ liệu sai schema hoặc không đủ ${input.count} bản ghi.`, 502);
    }

    return NextResponse.json({
      success: true,
      type: input.type,
      count: validated.data.data.length,
      ...(input.country ? { country: input.country } : {}),
      data: validated.data.data,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Lỗi không xác định.";
    console.error("Generate API error:", message);
    return errorResponse("Không thể sinh dữ liệu. Vui lòng kiểm tra cấu hình và thử lại.", 500);
  }
}
