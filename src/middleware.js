import { NextResponse } from "next/server";

export const config = { matcher: ["/admin", "/admin/:path*"] };

function parseCredentials(header) {
  if (!header?.startsWith("Basic ")) {
    return null;
  }

  try {
    const bytes = Uint8Array.from(atob(header.slice(6)), (char) =>
      char.charCodeAt(0),
    );
    const decoded = new TextDecoder().decode(bytes);
    const separator = decoded.indexOf(":");
    return separator < 0
      ? null
      : [decoded.slice(0, separator), decoded.slice(separator + 1)];
  } catch {
    return null;
  }
}

// 後台登入（HTTP Basic）。只擋頁面；後端 API 上線時仍須自行驗證權限
export function middleware(request) {
  const user = process.env.ADMIN_USER;
  const password = process.env.ADMIN_PASSWORD;

  if (!user || !password) {
    // 正式環境沒設帳密時一律關閉，避免後台意外公開
    return process.env.NODE_ENV === "development"
      ? NextResponse.next()
      : new NextResponse("後台尚未設定登入帳密，暫不開放。", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
  }

  const credentials = parseCredentials(request.headers.get("authorization"));
  if (credentials?.[0] === user && credentials[1] === password) {
    return NextResponse.next();
  }

  return new NextResponse("請先登入。", {
    status: 401,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "WWW-Authenticate": 'Basic realm="admin", charset="UTF-8"',
    },
  });
}
