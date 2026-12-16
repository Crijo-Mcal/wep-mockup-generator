"use server";


export type validationProps = {
  link?: string;
  invalid: boolean;
  errorMessage?: string;
};


export async function linkValidation(prevState: validationProps, formData: FormData): Promise<validationProps> {
  const input = formData.get("url")?.toString() ?? "";
  const inputTrimmed = input.trim();


  if (!isValidUrl(inputTrimmed)) {
    return {
      link: inputTrimmed,
      invalid: true,
      errorMessage: 'Invalid link format. Use a full address that starts with https://, for example https://your-site.com.',
    };
  }


  return {
    invalid: false,
  };
}


function isValidUrl(url: string): boolean {
  const internalHostnames1 = ["10.", "192.168.", "169.254.", "127.",
    "172.16.", "172.17.", "172.18.", "172.19.", "172.20.", "172.21.", "172.22.", "172.23.", "172.24.",
    "172.25.", "172.26.", "172.27.", "172.28.", "172.29.", "172.30.", "172.31."];
  const internalHostnames2 = ["localhost", "[::1]", "0.0.0.0"];


  try {
    const urlObj = new URL(url);
    if (urlObj.protocol !== "http:" && urlObj.protocol !== "https:") {
      return false;
    }

    if (internalHostnames1.some(hostname => urlObj.hostname.startsWith(hostname))) {
      return false;
    }

    if (internalHostnames2.some(hostname => urlObj.hostname === hostname)) {
      return false;
    }
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}