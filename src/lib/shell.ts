import { stripLocaleFromPath } from "@/i18n/config";

export type ShellEnvironment = "marketing" | "product";

const productRoots = ["/app", "/auth", "/journal"];

export function getShellEnvironment(pathname: string): ShellEnvironment {
  const barePath = stripLocaleFromPath(pathname || "/");

  return productRoots.some((root) => barePath === root || barePath.startsWith(`${root}/`))
    ? "product"
    : "marketing";
}
