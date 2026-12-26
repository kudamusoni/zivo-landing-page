import { brand } from './brand.js'

export const industries = [
  {
    name: 'Auction houses',
    slug: 'auction-houses',
    image: 'auction',
    alt: 'Woodland scene painted in warm earth tones',
    title: 'Auction valuation enquiry software',
    heading: 'Valuation enquiry software for auction houses',
    problem: 'Separate consignments from general questions',
    context:
      'A probate query and an offer to consign can arrive from the same family. Check what they need before asking a specialist to review each item.',
    features: [
      [
        'routing',
        'Send enquiries to the right saleroom',
        'Use the customer’s postcode to route enquiries. Check the assigned saleroom and transfer an appraisal if another branch is better placed to help.',
      ],
      [
        'queue',
        'Review lots at different stages',
        'Filter appraisals by status. A painting can go for review while you wait for a photograph of a clock.',
      ],
    ],
    questions: [
      [
        'Can we handle probate enquiries?',
        'Record what the executor needs and arrange a specialist appointment. A preliminary estimate is not a formal probate valuation.',
      ],
      [
        'What if the customer prefers another saleroom?',
        'Staff with access to the appraisal can transfer it to another location within your business.',
      ],
    ],

    description: 'Collect photos for each lot and direct valuation enquiries to the right saleroom.',
    example: 'An estate with several lots',
    scenario:
      'A family wants to sell three paintings and a clock. They have photos of the paintings, but the clock is still in storage.',
    steps: [
      'Keep each painting with its own photos and notes.',
      'Check the signatures and request a photo of the back of the frame.',
      'Invite the family to bring the paintings in while the clock awaits review.',
    ],
  },
  {
    name: 'Jewellers',
    slug: 'jewellers',
    image: 'ring',
    alt: 'Stone-set ring on a dark display pad',
    title: 'Jewellery appraisal and purchase enquiries',
    heading: 'Jewellery appraisal and buying enquiry software',
    problem: 'Avoid a second trip for missing details',
    context:
      'A single photo rarely shows both a stone and the marks inside a ring. Find out what the owner wants to sell before arranging a visit.',
    features: [
      [
        'customer',
        'Ask for useful photos',
        'Collect item details and photos through your website. Check which views are missing before the customer visits.',
      ],
      [
        'review',
        'Decide when to inspect',
        'Use the review options to ask for a hallmark photo or invite the owner in to check the setting.',
      ],
    ],
    questions: [
      [
        'Can a photo confirm the metal or stone?',
        'No. Use the photos to plan tests and decide what the customer should bring.',
      ],
      [
        'Can we handle jewellery purchase enquiries?',
        'Yes. Review the item, record your interest and prepare a reply explaining what you need before making an offer.',
      ],
    ],

    description:
      'Gather photos, hallmarks and condition details for jewellery appraisals and buying enquiries.',
    example: 'An inherited ring',
    scenario:
      'A customer wants to sell an inherited ring. They can see a stamp inside the band but cannot read it.',
    steps: [
      'Ask for a close-up of the hallmark and a side view of the setting.',
      'Record any damage and whether the owner has paperwork.',
      'Arrange an inspection to check the metal and stones before making an offer.',
    ],
  },
  {
    name: 'Watch dealers',
    slug: 'watch-dealers',
    image: 'watch',
    alt: 'Cartier watch with a leather strap',
    title: 'Watch buying enquiry software',
    heading: 'Watch buying enquiry software for dealers',
    problem: 'Tell similar references apart',
    context:
      'Two watches can look alike in a front-on photo. A wrong reference or replacement dial can change what you are willing to pay.',
    features: [
      [
        'appraisal',
        'Check the model and condition',
        'Compare the suggested identity with the submitted photos. Check the owner’s description before confirming the model.',
      ],
      [
        'response',
        'Prepare for a part-exchange visit',
        'Use the inspection invitation to request the box, papers and service receipts. Edit the message before sending it from your email app.',
      ],
    ],
    questions: [
      [
        'Can we start without a reference number?',
        'Yes. Start with the photos and ask for the reference if several models look similar.',
      ],
      [
        'Does an AI estimate set our buying price?',
        'No. Your buyer assesses condition, originality and demand before deciding what to offer.',
      ],
    ],

    description:
      'Review watch photos, model references and service history before arranging an inspection.',
    example: 'A part-exchange request',
    scenario:
      'An owner sends a photo of a Cartier Tank and asks for a part-exchange price. The exact model is unclear.',
    steps: [
      'Compare the dial and case with the model the owner describes.',
      'Ask for the reference, service records and details of the box and papers.',
      'Decide whether to invite the owner in to check condition and authenticity.',
    ],
  },
  {
    name: 'Antique dealers',
    slug: 'antique-dealers',
    image: 'clock',
    alt: 'Brass mantel clock with Roman numerals',
    title: 'Antique valuation enquiry management',
    heading: 'Antique valuation enquiry software for dealers',
    problem: 'Keep the history with the object',
    context:
      'A maker’s mark may be on the back, while a repair is visible only underneath. Keep the owner’s account alongside the photos as you assess the piece.',
    features: [
      [
        'review',
        'Follow up on repairs',
        'Request the missing view or measurements before deciding whether a large piece warrants a visit.',
      ],
      [
        'queue',
        'Work through a mixed estate',
        'Separate items that need expert review from those waiting for details. Follow up on the pieces you can assess today.',
      ],
    ],
    questions: [
      [
        'Can we review an unsigned piece?',
        'Yes. Start with photographs, dimensions and the owner’s account of where it came from. Your specialist can ask for more evidence.',
      ],
      [
        'What if the owner cannot bring the item in?',
        'Prepare a reply asking for scale photos and the item’s location so your team can decide whether to arrange a visit.',
      ],
    ],

    description: 'Collect dimensions, maker’s marks and provenance alongside photos of antiques.',
    example: 'A replacement movement',
    scenario:
      'A seller has a mantel clock with a replacement movement. They know when it came into the family but little about its maker.',
    steps: [
      'Keep the family history with the photographs.',
      'Request measurements and clear images of the dial and movement.',
      'Review the replacement parts before deciding whether to view the clock.',
    ],
  },
  {
    name: 'Designer vintage',
    slug: 'designer-vintage',
    image: 'bag',
    alt: 'Structured red handbag with a top handle',
    title: 'Seller enquiry software for designer resale',
    heading: 'Seller enquiry software for designer vintage buyers',
    problem: 'Spot condition issues before collection',
    context:
      'A front view can hide worn corners or a replaced zip. Ask for the details that affect resale before arranging collection.',
    features: [
      [
        'customer',
        'Collect the label and measurements',
        'Use website enquiries to gather photos and descriptions. Check sizing, labels and accessories against what you buy.',
      ],
      [
        'assignment',
        'Give one buyer the follow-up',
        'Assign the seller’s conversation to a member of your team. Mark it as waiting while they request extra photos.',
      ],
    ],
    questions: [
      [
        'Can we ask for proof of purchase?',
        'Yes. Prepare a personal reply asking what receipts or original packaging the seller has.',
      ],
      [
        'Does the software authenticate a bag?',
        'No. Your buyer checks the item and decides whether to arrange further authentication.',
      ],
    ],

    description:
      'Review labels, measurements and condition photos for designer vintage buying enquiries.',
    example: 'A handbag with signs of wear',
    scenario: 'A seller offers a handbag with a worn handle. Their first photo only shows the front.',
    steps: [
      'Ask for photos of the corners, lining and label.',
      'Check the measurements and note repairs or missing accessories.',
      'Decide whether to inspect the bag in person before agreeing a price.',
    ],
  },
  {
    name: 'Collectibles dealers',
    slug: 'collectibles-dealers',
    image: 'stamps',
    alt: 'Illustrated first day cover with postmarked stamps',
    title: 'Collection purchase enquiries for collectibles dealers',
    heading: 'Enquiry software for collectibles dealers',
    problem: 'Find the items worth inspecting',
    context:
      'A few album pages may hide gaps in a run or show duplicates. Decide what to examine closely before asking for a full inventory.',
    features: [
      [
        'inbox',
        'Review buying enquiries together',
        'Open the customer’s enquiries in the inbox to see which questions still need a reply.',
      ],
      [
        'review',
        'Request a closer look',
        'Ask for a clearer postmark or an image of the reverse. Invite the collector to bring selected albums in when you need to inspect condition.',
      ],
    ],
    questions: [
      [
        'Do we need a photo of every item?',
        'Start with sample pages and an outline of the collection. Request individual photos for pieces that need a closer look.',
      ],
      [
        'Can we decline part of a collection?',
        'Review individual appraisals separately. Use your reply to explain which pieces interest you and which you would pass on.',
      ],
    ],

    description: 'Review mixed collections and follow up on individual items of interest.',
    example: 'A collection of first day covers',
    scenario:
      'A collector offers several albums of stamps and first day covers. They have only sent a few sample pages.',
    steps: [
      'Ask for the date range and an overview of the albums.',
      'Pick out covers that need clearer photos of the stamps and postmarks.',
      'Explain which pieces you would like to see and arrange a viewing.',
    ],
  },
].map((item) => ({ ...item, path: '/solutions/' + item.slug }))

export const pages = [
  {
    path: '/',
    title: 'Enquiry and appraisal management software',
    description:
      'Manage valuation enquiries for auction houses, jewellers and specialist dealers. Collect photos, review items and reply faster.',
    image: 'watch',
  },
  {
    path: '/product',
    title: 'Enquiry management and AI-assisted appraisal software',
    description:
      'See how to collect item details, automate acknowledgements and prepare replies for specialist review.',
    image: 'appraisal',
  },
  {
    path: '/tools/enquiry-cost-calculator',
    title: 'Enquiry administration cost calculator',
    description:
      'Estimate monthly staff time and costs for customer enquiries. See how changing your handling time could affect your workload.',
    image: 'inbox',
  },
  {
    path: '/pricing',
    name: 'Pricing',
    title: 'Pricing, setup and support',
    description:
      'Explore account setup, website installation and staff training. Ask for monthly pricing by email or book a personal demo.',
    image: 'inbox',
  },
  {
    path: '/demo',
    name: 'Demo',
    title: 'Book a 20-minute demo',
    noindex: true,
    description:
      'Choose a time for a personal demonstration of how your team can manage enquiries and appraisals.',
    image: 'appraisal',
  },
  ...industries,
].map((page) => ({ ...page, title: page.title + ' | ' + brand }))
