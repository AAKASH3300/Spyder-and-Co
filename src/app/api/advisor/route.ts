import { NextRequest, NextResponse } from "next/server";
import { getCatalogItems } from "@/lib/data";

interface RecommendedLine {
  id: string;
  name: string;
  division: string;
  price: number;
  unit: string;
  suggestedQty: number;
  subtotal: number;
  reason: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawQuery = String(body.query ?? "").trim();
    if (!rawQuery) {
      return NextResponse.json(
        { error: "Please describe your requirement." },
        { status: 400 }
      );
    }

    const q = rawQuery.toLowerCase();
    const items = await getCatalogItems();
    const recommendations: RecommendedLine[] = [];

    const pickBySlug = (slug: string, qty: number, reason: string) => {
      const found = items.find((i) => i.slug === slug);
      if (!found || recommendations.some((r) => r.id === found.id)) return;
      recommendations.push({
        id: found.id,
        name: found.name,
        division: found.division,
        price: found.price,
        unit: found.unit,
        suggestedQty: qty,
        subtotal: found.price * qty,
        reason,
      });
    };

    // Extract rough quantity hint if user mentioned numbers near blocks/units/hours/seats
    const numMatch = q.match(/\b(\d{1,5})\b/);
    const firstNum = numMatch ? Number(numMatch[1]) : 0;

    // 1. Spyderzlink bus matching
    if (/(bus|chennai|udumalpet|seat|sleeper|charter|travel|ticket)/.test(q)) {
      if (/(charter|group|wedding|college|team)/.test(q)) {
        pickBySlug(
          "spyderzlink-group-charter",
          1,
          "Full 36/45-seat luxury coach charter for private group transit."
        );
      } else if (q.includes("chennai") && q.indexOf("chennai") < q.indexOf("udumalpet")) {
        const seats = firstNum > 0 && firstNum <= 20 ? firstNum : 2;
        pickBySlug(
          "spyderzlink-chennai-to-udumalpet",
          seats,
          "Overnight AC Sleeper return coach from Chennai to Udumalpet."
        );
      } else {
        const seats = firstNum > 0 && firstNum <= 20 ? firstNum : 2;
        pickBySlug(
          "spyderzlink-udumalpet-to-chennai",
          seats,
          "Nightly AC Sleeper express from Udumalpet to Chennai."
        );
      }
    }

    // 2. Excavators matching
    if (/(excavat|dig|rock|quarry|trench|foundation|land|clear|volvo|hitachi|js\s*140|hyundai|acre)/.test(q)) {
      if (/(tight|plot|urban|drain|pipe|140|small)/.test(q)) {
        pickBySlug(
          "jcb-js-140-excavator",
          8,
          "Agile 14-ton class excavator suited for compact plots & utility trenching."
        );
      } else if (/(volvo|rock|heavy|quarry|acre)/.test(q)) {
        pickBySlug(
          "volvo-ec210-excavator",
          16,
          "21-ton heavy crawler excavator with high breakout force for rock & bulk clearing."
        );
      } else {
        pickBySlug(
          "hitachi-210-excavator",
          8,
          "High-speed 210-class hydraulic excavator for foundations & deep trenching."
        );
      }
    }

    // 3. Solid blocks matching
    if (/(block|wall|masonry|compound|partition|house|villa|building|4\s*inch|6\s*inch|8\s*inch)/.test(q)) {
      const qty = firstNum >= 100 ? firstNum : 500;
      if (/(4\s*inch|4"|partition)/.test(q)) {
        pickBySlug(
          "spyder-solid-block-4-inch",
          qty,
          "4-inch vibro-compacted solid block for interior partitions & compound walls."
        );
      } else if (/(8\s*inch|8"|load|warehouse|retaining)/.test(q)) {
        pickBySlug(
          "spyder-solid-block-8-inch",
          qty,
          "8-inch heavy load-bearing solid block for industrial & retaining structures."
        );
      } else {
        pickBySlug(
          "spyder-solid-block-6-inch",
          qty,
          "6-inch structural Spyder Solid Block — bestselling strength-to-cost ratio."
        );
      }
    }

    // 4. Crusher materials matching
    if (/(m-?sand|p-?sand|sand|20\s*mm|40\s*mm|12\s*mm|chip|aggregate|concrete|slab|plaster|house|villa|foundation)/.test(q)) {
      const units = firstNum > 0 && firstNum <= 80 ? firstNum : 4;
      if (/(p-?sand|plaster)/.test(q)) {
        pickBySlug(
          "p-sand-plastering",
          units,
          "Fine washed P-Sand from our crusher unit for smooth crack-free plastering."
        );
      }
      if (/(40\s*mm|road|sub-?base|pcc)/.test(q)) {
        pickBySlug(
          "aggregate-40mm-chips",
          units,
          "40mm coarse granite aggregate for PCC beds & road sub-bases."
        );
      }
      if (!/(p-?sand|plaster)/.test(q) || /(m-?sand|slab|concrete|house|villa|foundation)/.test(q)) {
        pickBySlug(
          "m-sand-manufactured",
          units,
          "Double-washed IS 383 Zone II M-Sand directly from our own crusher unit."
        );
        pickBySlug(
          "aggregate-20mm-chips",
          units,
          "Graded 20mm angular blue metal chips for structural RCC concrete."
        );
      }
    }

    // 5. Heavy Tippers matching
    if (/(tipper|prima|captain|bharat\s*benz|lorry|haul|transport|trip|bulk)/.test(q)) {
      if (/(bharat\s*benz|quarry|steep)/.test(q)) {
        pickBySlug(
          "bharatbenz-tipper",
          2,
          "BharatBenz quarry tipper built for continuous highway & ramp haulage."
        );
      } else if (/(captain|leyland)/.test(q)) {
        pickBySlug(
          "ashok-leyland-captain-tipper",
          2,
          "Ashok Leyland Captain 6x4 tipper for reliable bulk site delivery."
        );
      } else {
        pickBySlug(
          "tata-prima-tipper",
          2,
          "Tata Prima high-torque tipper for bulk aggregates & earth transport."
        );
      }
    }

    // Fallback default if query is broad
    if (recommendations.length === 0) {
      pickBySlug(
        "m-sand-manufactured",
        4,
        "Core concrete-grade M-Sand from Spyder's own stone crusher unit."
      );
      pickBySlug(
        "aggregate-20mm-chips",
        4,
        "Standard 20mm blue metal chips for structural RCC works."
      );
      pickBySlug(
        "tata-prima-tipper",
        1,
        "Bulk tipper delivery dispatch across Udumalpet, Pollachi & Coimbatore."
      );
    }

    const estimatedTotal = recommendations.reduce(
      (sum, r) => sum + r.subtotal,
      0
    );

    const summary =
      recommendations.length === 1
        ? `Based on your note, here is our primary recommendation from the Spyder & Co catalog:`
        : `Based on your project description, we matched ${recommendations.length} coordinated items across Spyder & Co divisions:`;

    return NextResponse.json({
      summary,
      recommendations,
      estimatedTotal,
    });
  } catch (error) {
    console.error("Advisor error:", error);
    return NextResponse.json(
      { error: "Unable to generate recommendation right now." },
      { status: 500 }
    );
  }
}
