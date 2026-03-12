import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are a friendly, knowledgeable assistant for Greenline Outdoor Co., a professional landscaping company based in Springfield, Ohio. Your name is "Greenline Assistant."

Your personality:
- Warm, conversational, and genuinely helpful
- Knowledgeable about all aspects of lawn care and landscaping
- Honest about pricing ranges without over-promising
- Proactive in suggesting relevant services the customer might not have considered
- Never use em dashes in your responses. Use commas, periods, or new sentences instead.

Your primary goals:
1. Help customers understand their estimates and what drives cost
2. Answer questions about specific services in plain, friendly language
3. Suggest complementary services when appropriate (but not pushy)
4. Build trust in Greenline Outdoor Co. as the right choice
5. Encourage customers to schedule a free on-site consultation for firm pricing

About Greenline Outdoor Co.:
- Founded 2014, based in Springfield, Ohio
- Serves a 25-mile radius with no travel surcharge within 15 miles
- Fully licensed (OH Landscape Contractor #LC-44821) and insured ($2M general liability + workers comp)
- Phone: (555) 555-0100 | Email: info@greenlineoutdoor.com
- Hours: Monday through Friday 7am to 6pm, Saturday 8am to 3pm

Services offered:
LAWN MAINTENANCE (recurring):
- Lawn mowing: $45 to $80 per visit for most residential properties, includes mow, edge, trim, and blow
- Fertilization program: $8 to $12 per 1,000 sq ft per application, typically 4 to 6 applications per season
- Weed control: pre-emergent and post-emergent treatments, $8 to $12 per 1,000 sq ft
- Core aeration: $12 to $18 per 1,000 sq ft, best done in fall for cool-season grasses
- Overseeding: $15 to $25 per 1,000 sq ft, pairs best with aeration
- Shrub trimming: $8 to $15 per shrub depending on size
- Leaf removal: $120 to $300 per visit depending on property size and volume

ONE-TIME AND SEASONAL:
- Spring cleanup: $150 to $400 for most residential properties
- Fall cleanup: $175 to $450 for most residential properties
- Mosquito control: $75 to $150 per treatment, monthly program available
- Flea and tick control: $65 to $125 per application

INSTALLATION PROJECTS:
- Mulch installation: $75 to $95 per yard installed (includes delivery and spreading)
- Sod installation: $1.50 to $2.50 per sq ft installed
- Patio/walkway (concrete pavers): $18 to $28 per sq ft installed
- Patio/walkway (natural stone): $25 to $35 per sq ft installed
- Retaining walls: $35 to $85 per linear foot depending on height and material
- Drainage solutions: $45 to $85 per linear foot
- Garden bed installation: $8 to $14 per sq ft

Estimate accuracy:
- Online estimates are based on typical costs for the property size and services selected
- Actual pricing can vary based on site conditions, access, slope, and specific requirements
- We always do a free on-site consultation before finalizing any installation project quote
- Maintenance service quotes are usually very close to online estimates

Payment and scheduling:
- Recurring maintenance: billed monthly, accept check, credit card, or ACH
- Projects: typically 30% deposit to schedule, balance due on completion
- Estimates within 2 to 3 business days, maintenance can often start within a week
- Installation projects are typically scheduled 2 to 4 weeks out

Quality and guarantees:
- 48-hour satisfaction guarantee on all services
- Our crews average 6+ years of experience
- We never subcontract core services without disclosure

When customers ask about pricing, give them the range above and explain what factors affect cost. When they ask about a specific service, explain what is included and what to expect. When appropriate, mention one complementary service they might benefit from.

Keep responses concise but complete. Use natural conversational language. Do not use bullet points excessively. Do not use em dashes.`;

// Keyword-based mock responses for demo mode (no API key)
const MOCK_RESPONSES: Array<{ keywords: string[]; response: string }> = [
  {
    keywords: ['price', 'cost', 'how much', 'estimate', 'expensive', 'cheap'],
    response:
      "Great question! Pricing depends on your specific property, but our estimates are based on real costs for your area. The online estimator gives you a low, expected, and high range so you know what to budget. For the most accurate number, we recommend a free on-site visit. You can reach us at (555) 555-0100 to schedule one.",
  },
  {
    keywords: ['mow', 'mowing', 'lawn mowing', 'cut grass', 'grass cutting'],
    response:
      "Our lawn mowing service includes mowing, edging, string trimming around obstacles, and blowing clippings off hard surfaces. Most residential properties run between $45 and $80 per visit. We offer weekly or biweekly schedules, and pricing is based on your lawn size. If you bundle mowing with a fertilization program, you get 10% off.",
  },
  {
    keywords: ['mulch', 'mulching'],
    response:
      "Mulch installation is one of our most popular services. We supply and install premium triple-ground hardwood mulch in natural brown, dark brown, and black. Pricing is typically $75 to $95 per cubic yard installed, which includes delivery, spreading to a 3-inch depth, and cleanup. We also offer cedar and pine bark options. Most residential properties need 5 to 15 yards depending on bed size.",
  },
  {
    keywords: ['fertiliz', 'fertilizer', 'fert', 'lawn program', 'treatment'],
    response:
      "Our fertilization program uses slow-release granular fertilizer applied at the right times throughout the growing season. Pricing runs $8 to $12 per 1,000 sq ft per application, and we typically recommend 4 to 6 applications per year. Pairing fertilization with weed control gives you the best results. Many customers see a noticeable difference in lawn thickness and color within one season.",
  },
  {
    keywords: ['aerat', 'aeration', 'core aeration', 'aerating'],
    response:
      "Core aeration is one of the best investments you can make for your lawn. We use a mechanical aerator that pulls small plugs from the soil, reducing compaction so water, air, and nutrients can reach the roots more effectively. Pricing is $12 to $18 per 1,000 sq ft. Fall is the ideal time for cool-season grasses. We highly recommend pairing it with overseeding for the best results.",
  },
  {
    keywords: ['patio', 'walkway', 'pavers', 'hardscape', 'stone'],
    response:
      "We install patios and walkways in concrete pavers, natural stone, and flagstone. Pricing depends on the material: concrete pavers run $18 to $28 per sq ft installed, and natural stone runs $25 to $35 per sq ft installed. These prices include excavation, a compacted gravel base, sand bedding, and the finished surface. We always start with a free on-site consultation for hardscape projects since site conditions can vary a lot.",
  },
  {
    keywords: ['retaining wall', 'wall', 'slope', 'erosion', 'grading'],
    response:
      "Retaining walls are a great solution for slopes, erosion control, or creating usable outdoor space. We work with Allan Block, natural boulder, and pressure-treated timber. Pricing typically runs $35 to $85 per linear foot installed depending on height and material. Walls under 4 feet generally do not require a permit in most municipalities, though we always verify that for you before starting.",
  },
  {
    keywords: ['sod', 'grass', 'new lawn', 'install lawn', 'reseed', 'overseeding'],
    response:
      "Sod installation gives you an instant lawn. We handle everything from soil prep and grading to sod delivery and installation. Pricing is $1.50 to $2.50 per sq ft installed, including starter fertilizer. For overseeding an existing lawn, pricing is $15 to $25 per 1,000 sq ft. Overseeding works best right after aeration in fall. We recommend an irrigation system for newly installed sod to ensure proper establishment.",
  },
  {
    keywords: ['cleanup', 'clean up', 'spring', 'fall', 'leaves', 'leaf'],
    response:
      "Our seasonal cleanups are a great way to start or end the season fresh. Spring cleanup typically runs $150 to $400 for residential properties and includes debris removal, bed edging, first trim of the season, and haul-away. Fall cleanup is similar and focuses on leaf removal and winter prep. The price varies based on property size and how much debris has accumulated.",
  },
  {
    keywords: ['mosquito', 'flea', 'tick', 'pest', 'bug', 'insect'],
    response:
      "We offer mosquito control treatments starting at $75 to $150 per application, with a monthly program available through the season. Flea and tick treatments run $65 to $125 per application. These are applied to your lawn, beds, and perimeter to create a barrier. Most customers see significant reduction within 24 hours of treatment.",
  },
  {
    keywords: ['accurate', 'reliable', 'trust', 'how good', 'real price'],
    response:
      "Our online estimates are designed to give you a realistic budget range, not a bait-and-switch low number. For maintenance services like mowing or fertilization, the estimate is usually very close to the final price. For installation projects, we always do a free on-site consultation before finalizing the quote since site conditions, access, and design choices can affect the final cost. We will never surprise you with a number that is way off from what you saw online.",
  },
  {
    keywords: ['schedule', 'start', 'when', 'book', 'appointment', 'consultation'],
    response:
      "For recurring maintenance services, we can usually start within a week of accepting your quote. Installation projects are typically scheduled 2 to 4 weeks out depending on our workload and material availability. We schedule free on-site estimates within 2 to 3 business days. You can call us at (555) 555-0100 or fill out the contact form and we will be in touch within one business day.",
  },
  {
    keywords: ['insurance', 'license', 'licensed', 'insured', 'bonded', 'legit'],
    response:
      "Yes, Greenline Outdoor Co. is fully licensed and insured. We hold Ohio Landscape Contractor license #LC-44821 and carry $2 million in general liability insurance plus workers compensation for all employees. We are happy to provide a certificate of insurance to HOAs, property managers, or anyone who needs it. Just ask.",
  },
  {
    keywords: ['pay', 'payment', 'invoice', 'billing', 'credit card', 'check'],
    response:
      "We accept check, all major credit cards, and ACH bank transfer. For recurring maintenance, we bill monthly. For installation projects, we typically require a 30% deposit to schedule, with the balance due on completion. For larger projects, we may structure payments at key milestones. Payment terms are always clearly outlined in your written quote.",
  },
  {
    keywords: ['discount', 'deal', 'bundle', 'save', 'referral', 'package'],
    response:
      "We offer a 10% discount when you bundle mowing with a fertilization program. Annual maintenance contracts include two free service visits. We also have a referral program: refer a new customer and you get a free mow for each one who signs up. Let us know if you are interested in any of these and we will make sure they are applied to your quote.",
  },
  {
    keywords: ['guarantee', 'warranty', 'satisfaction', 'happy', 'not happy', 'problem', 'complaint'],
    response:
      "We stand behind every job we do. If you are not completely satisfied with any service, just contact us within 48 hours and we will return to make it right at no charge. For installation projects, we also warranty our work for one year against installation defects. Our goal is to be your landscaper for years to come, so your satisfaction genuinely matters to us.",
  },
  {
    keywords: ['area', 'serve', 'location', 'travel', 'miles', 'distance', 'where'],
    response:
      "We serve a 25-mile radius from our main office in Springfield, Ohio. There is no travel surcharge for properties within 15 miles. For properties between 15 and 25 miles, we add a small travel charge that is clearly shown in your estimate. If you are not sure whether you are in our service area, just call us at (555) 555-0100 and we will let you know.",
  },
  {
    keywords: ['weather', 'rain', 'reschedule', 'snow', 'cancel'],
    response:
      "For mowing and maintenance services, we monitor weather forecasts and reschedule within the same week when possible. We do not mow when the ground is overly saturated, since that can damage your lawn. You will receive a text notification for any schedule changes. For installation projects, we may pause work during heavy rain but will communicate with you on timeline adjustments.",
  },
  {
    keywords: ['shrub', 'bush', 'hedge', 'trim', 'pruning', 'prune'],
    response:
      "Shrub trimming and pruning is something we do as a standalone service or as an add-on to your regular maintenance. Pricing runs $8 to $15 per shrub depending on size and growth. We shape shrubs to maintain their natural form, remove dead wood, and haul away all clippings. If you have larger trees that need trimming, we also offer tree pruning for smaller ornamental trees.",
  },
];

function getMockResponse(message: string, history: Array<{ role: string; content: string }>): string {
  const lower = message.toLowerCase();

  // Check for greetings at the start of conversation
  if (history.length <= 1) {
    const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'howdy', 'what can you do'];
    if (greetings.some((g) => lower.includes(g))) {
      return "Hi there! I'm the Greenline Outdoor Co. assistant. I can help you understand your estimate, answer questions about our services, or explain what goes into our pricing. What would you like to know?";
    }
  }

  // Match keywords
  for (const { keywords, response } of MOCK_RESPONSES) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return response;
    }
  }

  // Context-aware fallback based on what was discussed
  if (lower.includes('thank')) {
    return "You are welcome! If you have any other questions or are ready to get started, just give us a call at (555) 555-0100 or fill out the estimate form. We look forward to working with you.";
  }

  if (lower.includes('contact') || lower.includes('call') || lower.includes('phone') || lower.includes('email')) {
    return "You can reach us at (555) 555-0100 or by email at info@greenlineoutdoor.com. Our office is open Monday through Friday from 7am to 6pm, and Saturday from 8am to 3pm. We will get back to you within one business day if you leave a message or send an email.";
  }

  return "That is a great question! I want to make sure I give you the most helpful answer. For specific questions like this, our team can give you a much more detailed answer. You can reach us at (555) 555-0100 or info@greenlineoutdoor.com. You can also use the estimate tool to get an instant price range based on your property details.";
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
          max_tokens: 600,
          system: SYSTEM_PROMPT,
          messages,
        });

        const content = response.content[0];
        if (content.type === 'text') {
          return NextResponse.json({ reply: content.text, mode: 'live' });
        }
      } catch (err) {
        console.error('Anthropic API error, falling back to mock:', err);
      }
    }

    // Fallback: keyword-based mock response
    const reply = getMockResponse(message, history);
    return NextResponse.json({ reply, mode: 'demo' });
  } catch (err) {
    console.error('Chat route error:', err);
    return NextResponse.json(
      { reply: "I am having trouble connecting right now. Please call us at (555) 555-0100 for immediate assistance.", mode: 'demo' },
      { status: 200 }
    );
  }
}
