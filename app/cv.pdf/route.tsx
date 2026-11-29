import { renderToBuffer } from "@react-pdf/renderer";
import { CvDocument } from "@/components/cv/cv-document";
import { getCv } from "@/lib/content";

// Built once per deploy from /content, so every content edit regenerates the CV.
export const dynamic = "force-static";

export async function GET() {
  const data = await getCv();
  const pdf = await renderToBuffer(<CvDocument {...data} />);
  const filename = `${data.profile.name.replace(/\s+/g, "_")}_CV.pdf`;

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${filename}"`,
    },
  });
}
