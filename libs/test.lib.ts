import ITest, { ITestResult } from "@/interfaces/test.interface";
import { z } from "zod";

const THAI_CHAR_REGEX = /[\u0E00-\u0E7F]/;

export function decodeBase64Utf8(base64: string): string {
  const cleaned = base64
    .trim()
    .replace(/\s+/g, "")
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const binaryString = atob(cleaned);
  const bytes = Uint8Array.from(binaryString, (char) => char.charCodeAt(0));
  return new TextDecoder("utf-8").decode(bytes);
}

export const TestSchema: z.ZodType<ITest> = z
  .object({
    question: z.string().min(1, "Question cannot be empty"),
    choices: z
      .array(z.string().min(1, "Choice cannot be empty"))
      .min(3, "Each question must have at least 3 choices"),
    answer: z
      .number()
      .int("Answer must be an integer")
      .min(0, "Answer index must be at least 0"),
    explainations: z
      .array(
        z
          .string()
          .min(1, "Explaination cannot be empty")
          .refine((text) => THAI_CHAR_REGEX.test(text), {
            message: "Explaination must be written in Thai language",
          }),
      )
      .min(3, "Must have at least 3 explainations"),
  })
  .refine((data) => data.answer < data.choices.length, {
    message: "Answer index must be within the choices array",
    path: ["answer"],
  })
  .refine(
    (data) => {
      const lengths = data.choices.map((c) => c.trim().length);
      const minLen = Math.min(...lengths);
      const maxLen = Math.max(...lengths);
      return maxLen <= Math.max(minLen * 2.5, minLen + 15);
    },
    {
      message: "Each choice should be of similar length",
      path: ["choices"],
    },
  )
  .refine((data) => data.explainations.length === data.choices.length, {
    message:
      "explainations array length must exactly match choices array length",
    path: ["explainations"],
  });

export const TestListSchema: z.ZodType<ITest[]> = z
  .array(TestSchema)
  .min(1, "Must have at least 1 question");

export function verifyTestJson(testCode: string): ITestResult {
  if (!testCode || !testCode.trim())
    return {
      success: false,
      test: [],
    };

  try {
    const testJsonText = decodeBase64Utf8(testCode);
    const testJson: unknown = JSON.parse(testJsonText);

    const result = TestListSchema.safeParse(testJson);

    if (!result.success) {
      console.warn("Validation errors:", result.error.issues);
      return {
        success: false,
        test: [],
      };
    }

    return { success: true, test: testJson as ITest[] };
  } catch {
    return {
      success: false,
      test: [],
    };
  }
}
