async function main() {
const origin = "http://127.0.0.1:3000";
const headers = { origin, "content-type": "application/json" };
const credentials = { email: "integration-test@bncc.local", password: "LocalTestPassword!2026" };

let response = await fetch(`${origin}/api/auth/register`, { method: "POST", headers, body: JSON.stringify({ ...credentials, firstName: "Integration", lastName: "Tester" }) });
if (response.status === 409) response = await fetch(`${origin}/api/auth/login`, { method: "POST", headers, body: JSON.stringify(credentials) });
if (!response.ok) throw new Error(`Authentication failed: ${response.status} ${await response.text()}`);

const cookie = response.headers.get("set-cookie")?.split(";")[0];
if (!cookie) throw new Error("Session cookie missing");
const authenticatedHeaders = { ...headers, cookie };
const me = await fetch(`${origin}/api/auth/me`, { headers: { cookie } });
const upload = await fetch(`${origin}/api/files/presign`, { method: "POST", headers: authenticatedHeaders, body: JSON.stringify({ filename: "verification.pdf", contentType: "application/pdf", size: 1024 }) });
const status = await fetch(`${origin}/api/integrations/status`);
if (!me.ok || !upload.ok || !status.ok) throw new Error(`Route smoke test failed: me=${me.status}, upload=${upload.status}, status=${status.status}`);

const mePayload = await me.json() as { user: { email: string; role: string } };
const uploadPayload = await upload.json() as { key: string; url: string; expiresIn: number };
const storageWrite = await fetch(uploadPayload.url, { method: "PUT", headers: { "content-type": "application/pdf" }, body: new Blob([new Uint8Array(1024)], { type: "application/pdf" }) });
if (!storageWrite.ok) throw new Error(`Object storage write failed: ${storageWrite.status}`);
const statusPayload = await status.json() as { integrations: Record<string, { configured: boolean }> };
console.log(JSON.stringify({ authenticated: mePayload.user.email, role: mePayload.user.role, uploadKey: uploadPayload.key, uploadExpiresIn: uploadPayload.expiresIn, storageWrite: storageWrite.status, database: statusPayload.integrations.database.configured, storage: statusPayload.integrations.storage.configured, payments: statusPayload.integrations.payments.configured, bnpl: statusPayload.integrations.bnpl.configured }, null, 2));
}

void main();
