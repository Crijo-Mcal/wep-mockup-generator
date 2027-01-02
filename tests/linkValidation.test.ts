import { expect, test } from "vitest";
import { isInternalip, linkValidation } from "../lib/linkValidation";



const internalIps = [
    "127.0.0.1",      // loopback
    "10.0.0.1",       // private 10.x
    "192.168.1.1",    // private 192.168.x
    "172.16.0.1",     // batas bawah 172.16–172.31
    "172.31.255.255", // batas atas 172.16–172.31
    "169.254.169.254",// link-local, metadata cloud
    "100.64.0.1",     // CGNAT
    "::1",            // loopback IPv6
    "fe80::1"         // local-ip IPv6
];

const ipPublick = ["8.8.8.8", "1.1.1.1", "172.15.0.1", "172.32.0.1"]

/* internal validation */
test.each(internalIps)("%s internal ip", (ip) => {
    expect(isInternalip(ip)).toBe(true);
});


//ip publick
test.each(ipPublick)("%s public ip", (ip) => {
    expect(isInternalip(ip)).toBe(false);
});



/* empty input */
test("empty input", async () => {
    const result = await linkValidation("");
    expect(result?.status).toBe("initial")
});

/*https*/
test("missing protocol", async () => {
    const result = await linkValidation("8.8.8.8");
    expect(result?.status).toBe("invalid_url")
});
test("valide protocol https", async () => {
    const result = await linkValidation("https://8.8.8.8");
    expect(result?.status).toBe("success")
});
test("valide protocol http", async () => {
    const result = await linkValidation("http://8.8.8.8");
    expect(result?.status).toBe("success")
});
test("invalid  protocol", async () => {
    const result = await linkValidation("htps://8.8.8.8");
    expect(result?.status).toBe("invalid_url")
})


/* ip input */
test.each(internalIps)("%s input ip internal", async (ip) => {

    let result = null;

    if (ip === "fe80::1" || ip === "::1") {
        result = await linkValidation(`https://[${ip}]`);
    } else {
        result = await linkValidation(`https://${ip}`);
    }

    expect(result?.status).toBe("invalid_url")
});

test.each(ipPublick)("%s input ip public", async (ip) => {

    let result = null;

    if (ip === "fe80::1" || ip === "::1") {
        result = await linkValidation(`https://[${ip}]`);
    } else {
        result = await linkValidation(`https://${ip}`);
    }

    expect(result?.status).toBe("success")
});


/* https and domine */
test("invalide domine", async () => {
    const result = await linkValidation("https://contoh.invalid");
    expect(result?.status).toBe("invalid_url")
});
test("valide domine", async () => {
    const result = await linkValidation("https://google.com");
    expect(result?.status).toBe("success")
});