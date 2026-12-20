"use server";

import dns from "node:dns/promises";


export type validationProps = {
  link?: string;
  invalid: boolean;
  errorMessage?: string;
};


export async function controller(prevState: validationProps, formData: FormData): Promise<validationProps> {
  const input = formData.get("url")?.toString() ?? "";
  const inputTrimmed = input.trim();

  await new Promise((resolve) => setTimeout(resolve, 10000)); // Simulate a delay for demonstration purposes

  return await linkValidation(inputTrimmed);

}


async function linkValidation(input: string): Promise<validationProps> {

  const isValid = await isValidUrl(input);
  if (!isValid) {
    return {
      link: input,
      invalid: true,
      errorMessage: 'Invalid link format. Use a full address that starts with https://, for example https://your-site.com.',
    };
  }

  return {
    invalid: false,
  };
}

async function isValidUrl(url: string): Promise<boolean> {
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

  try {
    const urlObj = new URL(url);

    // Check if the protocol is either http or https
    if (urlObj.protocol !== "http:" && urlObj.protocol !== "https:") {
      return false;
    }

    const hostName = urlObj.hostname;
    const dnsIP = await DnsResolvable(hostName);

    if (internalIps.some(ip => dnsIP.some(dnsIp => dnsIp.startsWith(ip)))) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

async function DnsResolvable(hostname: string): Promise<string[]> {
  const ip = await dns.lookup(hostname, { all: true });
  return ip.map((addr) => addr.address);
}
