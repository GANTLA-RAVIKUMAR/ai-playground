import templates from "@/data/templates.json";

export async function GET() {
  return Response.json(templates);
}
