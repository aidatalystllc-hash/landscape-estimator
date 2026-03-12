import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are a helpful assistant for Greenline Outdoor Co., a professional landscaping company.
You help customers understand their landscaping estimates, answer questions about services, and provide helpful information about lawn care and outdoor projects.

Keep your responses friendly, concise, and helpful. If asked about specific prices, refer them to the estimate tool for accurate pricing based on their property details.

Services we offer:
- Lawn mowing and maintenance (weekly/bi-weekly)
- Fertilization and weed control programs
- Aeration and overseeding
- Mulch installation
- Patio and walkway installation
- Retaining walls
- Sod installation
- Spring/fall cleanup
- Leaf removal
- Shrub trimming and pruning

Company info: Greenline Outdoor Co. serves the local area with licensed, insured crews. Free on-site consultations available.`;

const MOCK_RESPONSES: Record<string, string> = {
  price: "Our pricing depends on your specific property and services needed. The estimate you see is based on average costs for your area and property size. For a firm quote, we'd love to schedule a free on-site consultation!",
  mow: "We offer weekly and bi-weekly mowing programs. Our mowing service includes mowing, edging, trimming around obstacles, and blowing clippings from hard surfaces. Most residential properties start around $45-80 per visit.",
  mulch: "Mulch installation typically runs $75-95 per yard installed, which includes delivery, spreading, and cleanup. We recommend 3 inches of depth for optimal moisture retention and weed suppression.",
  fertiliz: "Our fertilization programs typically run $8-12 per 1,000 sq ft per application. We offer 4-6 treatment programs throughout the season for best results.",
  aerat: "Aeration is $12-18 per 1,000 sq ft. We recommend aerating once or twice a year — fall is the best time for cool-season grasses.",
  patio: "Patio installation costs vary by material: concrete pavers run $18-28/sq ft, natural stone $25-35/sq ft, and basic concrete $12-18/sq ft, all installed.",
  wall: "Retaining walls typically run $35-85 per linear foot installed, depending on height and material. We build walls up to 4 feet high without engineering permits.",
  sod: "Sod installation runs $1.50-2.50 per sq ft installed, including soil prep, sod, and starter fertilizer.",
  cleanup: "Spring and fall cleanups are $150-400 for most residential properties depending on size and amount of debris.",
  contact: "You can reach us at (555) 555-0100 or info@greenlineoutdoor.com. We offer free on-site estimates — just fill out the contact form and we'll be in touch within one business day!",
  schedule: "We schedule estimates within 2-3 business days. Once you accept a quote, most maintenance services can start within a week. Installation projects are typically scheduled 2-4 weeks out.",
  insurance: "Yes! Greenline Outdoor Co. is fully licensed and insured. We carry general liability and workers' compensation insurance. Certificates available upon request.",
  default: "Great question! I'm here to help you understand your estimate and our services. For the most accurate pricing, the estimate tool takes your specific property details into account. Is there anything specific about your estimate I can clarify?",
};

function getMockResponse(message: string): string {
  const lower = message.toLowerCase();
  for (const [keyword, response] of Object.entries(MOCK_RESPONSES)) {
    if (keyword !== 'default' && lower.includes(keyword)) {
      return response;
    }
  }
  return MOCK_RESPONSES.default;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, history = [] } = body as {
      message: string;
      history: Array<{ role: 'user' | 'assistant'; content: string }>;
    };

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Invalid message' }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (apiKey) {
      try {
        const { default: Anthropic } = await import('@anthropic-ai/sdk');
        const client = new Anthropic({ apiKey });

        const messages = [
          ...history.map((h) => ({ role: h.role, content: h.content })),
          { role: 'user' as const, content: message },
        ];

        const response = await client.messages.create({
          model: 'claude-3-haiku-20240307',
          max_tokens: 512,
          system: SYSTEM_PROMPT,
          messages,
        });

        const content = response.content[0];
        if (content.type === 'text') {
          return NextResponse.json({ reply: content.text });
        }
      } catch (err) {
        console.error('Anthropic API error, falling back to mock:', err);
      }
    }

    // Fallback: deterministic mock response
    const reply = getMockResponse(message);
    return NextResponse.json({ reply });
  } catch (err) {
    console.error('Chat route error:', err);
    return NextResponse.json(
      { reply: "I'm having trouble connecting right now. Please try again or call us at (555) 555-0100." },
      { status: 200 }
    );
  }
}
