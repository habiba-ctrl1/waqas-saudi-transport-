import { describe, expect, it } from "vitest";
import { apexRedirect } from "@/lib/apex";

describe("apex host → www", () => {
  it("redirects the bare domain with path and query", () => {
    expect(apexRedirect("ridesaudi.com", "/en/services/", "?a=1")).toBe("https://www.ridesaudi.com/en/services/?a=1");
    expect(apexRedirect("RideSaudi.com:443", "/", "")).toBe("https://www.ridesaudi.com/");
    expect(apexRedirect("ridesaudi.com, proxy.internal", "/ar/", "")).toBe("https://www.ridesaudi.com/ar/");
  });
  it("leaves www, localhost and missing hosts alone", () => {
    for (const h of ["www.ridesaudi.com", "localhost:3000", "127.0.0.1", "", null]) expect(apexRedirect(h, "/en/", "")).toBeNull();
  });
});
