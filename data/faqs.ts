export interface FAQ {
  question: string;
  answer: string;
  category?: string;
}

export const FAQS: FAQ[] = [
  {
    question: 'How accurate is the online estimate?',
    answer:
      'Our online estimate gives you a realistic price range based on industry averages for your property size and services. Actual pricing may vary based on site conditions, access, and specific requirements. For a firm quote, we schedule a free on-site consultation where we can give you exact pricing.',
    category: 'estimates',
  },
  {
    question: 'How quickly can you start service?',
    answer:
      'For regular maintenance services, we can typically start within 1 week of accepting your quote. Larger installation projects are usually scheduled 2-4 weeks out depending on our current workload and material availability.',
    category: 'scheduling',
  },
  {
    question: 'Are you licensed and insured?',
    answer:
      "Yes! Greenline Outdoor Co. is fully licensed by the state and carries $2 million general liability insurance as well as workers' compensation for all employees. We're happy to provide insurance certificates upon request.",
    category: 'company',
  },
  {
    question: 'What areas do you serve?',
    answer:
      "We serve a 25-mile radius from our main office. There's no travel surcharge for properties within 15 miles. For properties 15-25 miles out, we add a small travel charge that will be clearly shown in your estimate.",
    category: 'service area',
  },
  {
    question: 'How do you handle rain or bad weather?',
    answer:
      "For mowing and maintenance services, we monitor forecasts closely and reschedule within the same week when possible. We don't mow when the ground is overly saturated to protect your lawn. You'll receive a text notification for any schedule changes.",
    category: 'scheduling',
  },
  {
    question: 'What types of mulch do you offer?',
    answer:
      'We offer premium triple-ground hardwood mulch in natural brown, dark brown, and black. We also offer cedar mulch, pine bark nuggets, and rubber mulch for playground areas. Dark brown hardwood is our most popular choice.',
    category: 'services',
  },
  {
    question: 'Do I need to be home for the service?',
    answer:
      "For most maintenance services, you don't need to be home. Just ensure we have access to the property (gate codes, etc.) and that pets are secured. For installation projects, we prefer someone to be available at the start so we can confirm the scope of work.",
    category: 'scheduling',
  },
  {
    question: 'What is your payment policy?',
    answer:
      'We accept check, all major credit cards, and ACH bank transfer. Recurring maintenance is billed monthly. For projects, we typically require a deposit to schedule with the balance due on completion. Payment terms are outlined in your quote.',
    category: 'billing',
  },
  {
    question: 'Do you offer any discounts or packages?',
    answer:
      "Yes! Customers who bundle mowing with a fertilization program receive a 10% discount. Annual contracts for maintenance services include two free service visits. Ask us about our referral program — you get a free mow for every customer you refer.",
    category: 'pricing',
  },
  {
    question: 'What is your satisfaction guarantee?',
    answer:
      "If you're not completely satisfied with any service, contact us within 48 hours and we'll return to make it right at no charge. We stand behind every job we do.",
    category: 'company',
  },
];
