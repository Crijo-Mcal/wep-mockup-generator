import dns from "node:dns/promises";
import { ActionResult } from "@/app/action";
import { type Invalide } from "@/app/action";

// IPv4: cek dengan startsWith
const privateIPv4Prefixes = [
  "0.",        // 0.0.0.0/8      "this network"
  "10.",       // 10.0.0.0/8     private
  "127.",      // 127.0.0.0/8    loopback
  "169.254.",  // 169.254.0.0/16 link-local, cloud metadata
  "172.16.", "172.17.", "172.18.", "172.19.",
  "172.20.", "172.21.", "172.22.", "172.23.",
  "172.24.", "172.25.", "172.26.", "172.27.",
  "172.28.", "172.29.", "172.30.", "172.31.", // 172.16.0.0/12 private
  "192.0.0.",  // 192.0.0.0/24   IETF reserved
  "192.168.",  // 192.168.0.0/16 private
  "198.18.", "198.19.", // 198.18.0.0/15 benchmarking
  // 100.64.0.0/10 (CGNAT): 100.64. s.d. 100.127.
  ...Array.from({ length: 64 }, (_, i) => `100.${64 + i}.`),
];

// IPv6: cek dengan startsWith
const privateIPv6Prefixes = [
  "::1", // loopback
  "::",  // unspecified, setara 0.0.0.0
  "fc", "fd",                 // fc00::/7  unique local (private)
  "fe8", "fe9", "fea", "feb", // fe80::/10 link-local
  "::ffff:",                  // IPv4-mapped, contoh ::ffff:127.0.0.1
];

//all ip internal
const internalIps = [...privateIPv4Prefixes, ...privateIPv6Prefixes];

async function DnsResolvable(hostname: string): Promise<string[]> {
  const ip = await dns.lookup(hostname, { all: true });
  return ip.map((addr) => addr.address);
}


export type IsValidUrlProp = {
  success: boolean
  errorType: Invalide
  errorMessage?: string
}

export async function isValidUrl(url: string): Promise<IsValidUrlProp> {

  const server_Error: IsValidUrlProp = { success: false, errorType: "server_error", errorMessage: "We couldn't check this link right now." };
  const invalide_url: IsValidUrlProp = { success: false, errorType: "invalid_url", errorMessage: 'Invalid link format.' };

  try {

    const urlObj = new URL(url);

    // Check if the protocol is either http or https
    if (urlObj.protocol !== "http:" && urlObj.protocol !== "https:") {
      return invalide_url
    }

    const hostName = urlObj.hostname;
    const dnsIP = await DnsResolvable(hostName);

    if (internalIps.some(ip => dnsIP.some(dnsIp => dnsIp.startsWith(ip)))) {
      return invalide_url
    }

    return { success: true, errorType: "success" };
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code

    if (code === "ERR_INVALID_URL" || code === "ENOTFOUND") {
      return invalide_url
    }
    return server_Error
  }
}



export async function linkValidation(input: string): Promise<ActionResult> {

  if (!input) {
    return {
      link: input,
      invalid: "initial",
      errorMessage: 'Please enter a URL.',
    };
  }


  const validation = await isValidUrl(input);

  if (validation.success == false) {
    return {
      link: input,
      invalid: validation.errorType,
      errorMessage: validation.errorMessage,
    };
  }

  return {
    invalid: "success",
  };
}

export function isInternalip(dnsIp: string): boolean {
  const dnsIpEdit = dnsIp.replace("[", "");
  return internalIps.some((ip) => dnsIpEdit.startsWith(ip));
}

