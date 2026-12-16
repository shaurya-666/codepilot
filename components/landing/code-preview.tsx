import { codeToTokens } from "shiki";
import ReviewDemo from "./review-demo";

const sampleCode = `def calculate_total(items, discount):
    total = 0

    for item in items:
        total += item["price"] * item["quantity"]

    final_price = total - discount
    return final_price`;

const fixedCode = sampleCode.replace(
  "final_price = total - discount",
  "final_price = max(0, total - discount)",
);

export default async function CodePreview() {
  const [original, fixed] = await Promise.all([
    codeToTokens(sampleCode, {
      lang: "python",
      theme: "github-dark",
    }),
    codeToTokens(fixedCode, {
      lang: "python",
      theme: "github-dark",
    }),
  ]);

  return <ReviewDemo tokens={original.tokens} fixedTokens={fixed.tokens} />;
}
