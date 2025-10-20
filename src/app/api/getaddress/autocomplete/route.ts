import { NextResponse } from "next/server";

export async function GET(req: Request) {
	try {
		const url = new URL(req.url);
		const query = url.searchParams.get("query")?.trim() || "";
		if (query.length < 3) {
			return NextResponse.json({ suggestions: [] });
		}

		const apiKey = process.env.GETADDRESS_API_KEY;
		if (!apiKey) {
			return NextResponse.json({ error: "Server not configured" }, { status: 500 });
		}

		const upstreamUrl = `https://api.getAddress.io/autocomplete/${encodeURIComponent(query)}?api-key=${apiKey}&top=6`;
		const upstreamRes = await fetch(upstreamUrl, { method: "GET" });

		if (!upstreamRes.ok) {
			const text = await upstreamRes.text();
			return NextResponse.json({ error: text || "Upstream error" }, { status: upstreamRes.status });
		}

		const data = await upstreamRes.json();
		return NextResponse.json(data);
	} catch (err: any) {
		return NextResponse.json({ error: err?.message || "Unexpected error" }, { status: 500 });
	}
}
