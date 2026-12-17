import { NextResponse } from "next/server";
import { Pool } from "pg";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { conectado: false, detalle: "Falta DATABASE_URL" },
      { status: 503 }
    );
  }

  const pool = new Pool({ connectionString: process.env.DATABASE_URL });

  try {
    const result = await pool.query(
      "SELECT id, texto FROM messages ORDER BY id DESC LIMIT 10"
    );
    return NextResponse.json({ conectado: true, mensajes: result.rows });
  } catch (error) {
    return NextResponse.json(
      { conectado: false, detalle: "BD no configurada o inaccesible" },
      { status: 503 }
    );
  } finally {
    await pool.end();
  }
}