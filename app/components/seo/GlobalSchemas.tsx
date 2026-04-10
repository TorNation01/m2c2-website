import { organizationSchema, softwareApplicationSchema } from "@/lib/schemas";
import { JsonLd } from "./JsonLd";

export function GlobalSchemas() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={softwareApplicationSchema()} />
    </>
  );
}
