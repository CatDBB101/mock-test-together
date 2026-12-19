import TLang from "@/types/lang.type";

export default function generatePrompt(
  testQuantity: number,
  choiceQuantity: number,
  lang: TLang,
): string {
  return `Build a mock test from selected sources.

- Quantity ${testQuantity} questions
- Each question choice number ${choiceQuantity}
- Each of the choices is of similar length.
- Question and choice write in ${lang} langauge.
- Every choice have explaination that tell why this choice's correct or incorrect. Explaination write in thai langauge.
- Explainations array length must exactly match 'choices' array length.
- Answer must be the index number of the correct choice, starting from 0 to ${
    !isNaN(Number(choiceQuantity)) ? Number(choiceQuantity) - 1 : "N"
  }.
- Send json as base64.

Output as base64 of json like this example template.
[
  {
    "question" : "",
    "choices" : ["choice 1", "choice 2", "choice 3"],
    "answer": 0,
    "explainations": [
      "เหตุผลที่ choice 1 ถูกหรือผิด",
      "เหตุผลที่ choice 2 ถูกหรือผิด",
      "เหตุผลที่ choice 3 ถูกหรือผิด"
    ]
  }, // ... other questions
]`;
}
