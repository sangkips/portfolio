import { notFound } from "next/navigation";
import config from "../../keystatic.config";
import KeystaticApp from "./keystatic";

export const metadata = { title: "Edit portfolio" };

export default function Layout() {
  if (config.storage.kind === "local" && process.env.NODE_ENV !== "development") {
    notFound();
  }
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}
