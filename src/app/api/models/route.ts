import models from "@/data/models.json";

export async function GET() {
  return Response.json(models);
}
