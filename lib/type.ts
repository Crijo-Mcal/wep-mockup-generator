export type Devices = "desktop" | "mobile" | "tablet";
export type Invalide = "initial" | "success" | "invalid_url" | "capture_failed" | "server_error";

export type ActionResult = {
    link?: string;
    invalid: Invalide;
    errorMessage?: string;
    devices?: Devices[];
    images?: {
        imageBase64: string;
        device: Devices;
    }[];
};