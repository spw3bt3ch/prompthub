export type TagVariant = 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'zinc' | 'blue' | 'pink';

export interface PostTag {
  label: string;
  variant: TagVariant;
}

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  author: {
    name: string;
    handle: string;
    avatar: string;
    gradient: string;
    followers: string;
  };
  tags: PostTag[];
  readTime: string;
  likes: number;
  comments: number;
  bookmarks: number;
  publishedAt: string;
  publishedTimestamp: number;
  featured: boolean;
}

export const allPosts: Post[] = [
  {
    id: 'feed-post-001',
    title: 'The Chain-of-Thought Prompting Playbook: 12 Patterns That Actually Work',
    excerpt: 'After testing over 400 variations across GPT-4o and Claude 3.5 Sonnet, I\'ve identified the exact structural patterns that consistently produce better reasoning. The key insight: it\'s not about asking the model to "think step by step" — it\'s about scaffolding the problem space before the model engages with it.',
    author: { name: 'Priya Nair', handle: '@priya_prompts', avatar: 'PN', gradient: 'from-violet-500 to-pink-500', followers: '3,841' },
    tags: [{ label: 'GPT-4o', variant: 'violet' }, { label: 'Chain-of-Thought', variant: 'cyan' }, { label: 'Reasoning', variant: 'blue' }],
    readTime: '9 min read',
    likes: 847,
    comments: 63,
    bookmarks: 214,
    publishedAt: '2 hours ago',
    publishedTimestamp: Date.now() - 7200000,
    featured: true,
  },
  {
    id: 'feed-post-002',
    title: 'Midjourney v7 Style Reference Parameters: A Complete Field Guide',
    excerpt: 'The new --sref parameter changes everything about how we approach style consistency in Midjourney. Here\'s the complete breakdown of every parameter combination I\'ve tested, with side-by-side comparisons across 200+ generations. The consistency improvements over v6 are dramatic once you understand the interaction between --sref and --stylize.',
    author: { name: 'Marcus Webb', handle: '@marcuswebb_ai', avatar: 'MW', gradient: 'from-cyan-500 to-blue-500', followers: '2,190' },
    tags: [{ label: 'Midjourney', variant: 'pink' }, { label: 'Image Gen', variant: 'zinc' }, { label: 'Style', variant: 'amber' }],
    readTime: '14 min read',
    likes: 612,
    comments: 41,
    bookmarks: 189,
    publishedAt: '5 hours ago',
    publishedTimestamp: Date.now() - 18000000,
    featured: false,
  },
  {
    id: 'feed-post-003',
    title: 'Why Your RAG Prompts Are Failing (And the 3-Part Fix)',
    excerpt: 'Most RAG implementations underperform not because of the retrieval layer — but because the synthesis prompt doesn\'t account for context window position bias. The model pays disproportionate attention to content at the beginning and end of the context window. Here\'s how to restructure your synthesis prompt to counteract this.',
    author: { name: 'Takeshi Yamamoto', handle: '@takeshi_ml', avatar: 'TY', gradient: 'from-emerald-500 to-cyan-500', followers: '1,944' },
    tags: [{ label: 'RAG', variant: 'emerald' }, { label: 'Claude 3.5', variant: 'amber' }, { label: 'LLM Ops', variant: 'zinc' }],
    readTime: '11 min read',
    likes: 534,
    comments: 88,
    bookmarks: 301,
    publishedAt: '1 day ago',
    publishedTimestamp: Date.now() - 86400000,
    featured: false,
  },
  {
    id: 'feed-post-004',
    title: 'Prompt Injection Defense: How I Built an LLM Firewall in 200 Lines',
    excerpt: 'After my production chatbot got jailbroken three times in one week, I built a layered defense system using meta-prompting and output validation. Here\'s the architecture, the code, and the 6 attack vectors it blocks. The key is treating every user input as untrusted and using a separate validation model call before the main generation.',
    author: { name: 'Amara Osei', handle: '@amara_llmops', avatar: 'AO', gradient: 'from-rose-500 to-amber-500', followers: '4,612' },
    tags: [{ label: 'Security', variant: 'rose' }, { label: 'LLM Ops', variant: 'zinc' }, { label: 'GPT-4o', variant: 'violet' }],
    readTime: '18 min read',
    likes: 1203,
    comments: 142,
    bookmarks: 487,
    publishedAt: '2 days ago',
    publishedTimestamp: Date.now() - 172800000,
    featured: true,
  },
  {
    id: 'feed-post-005',
    title: 'Structured Output Prompting: Getting JSON Every Time Without Hallucination',
    excerpt: 'The failure mode everyone hits with structured output: the model returns valid JSON structure but hallucinates field values. After 200+ tests, the solution is schema anchoring — providing the model with 2-3 examples of the exact output schema before the task, not just the schema definition. Here\'s the template.',
    author: { name: 'Sofia Lindqvist', handle: '@sofia_prompts', avatar: 'SL', gradient: 'from-blue-500 to-violet-500', followers: '987' },
    tags: [{ label: 'Structured Output', variant: 'blue' }, { label: 'GPT-4o', variant: 'violet' }, { label: 'JSON', variant: 'cyan' }],
    readTime: '7 min read',
    likes: 389,
    comments: 27,
    bookmarks: 156,
    publishedAt: '3 days ago',
    publishedTimestamp: Date.now() - 259200000,
    featured: false,
  },
  {
    id: 'feed-post-006',
    title: 'Stable Diffusion 3.5 Negative Prompts: What Still Works, What Doesn\'t',
    excerpt: 'SD3.5\'s new architecture handles negative prompts fundamentally differently from SDXL. Half of my go-to negative prompt library stopped working. Here\'s what I discovered after 6 weeks of systematic testing: the model\'s new conditioning approach means classic quality-boosting negative prompts are now actively counterproductive.',
    author: { name: 'Kenji Watanabe', handle: '@kenji_diffusion', avatar: 'KW', gradient: 'from-amber-500 to-orange-500', followers: '2,341' },
    tags: [{ label: 'Stable Diffusion', variant: 'amber' }, { label: 'Image Gen', variant: 'zinc' }, { label: 'Negative Prompts', variant: 'rose' }],
    readTime: '12 min read',
    likes: 276,
    comments: 19,
    bookmarks: 98,
    publishedAt: '4 days ago',
    publishedTimestamp: Date.now() - 345600000,
    featured: false,
  },
  {
    id: 'feed-post-007',
    title: 'Claude\'s Extended Thinking Mode: When to Use It and When It Hurts Performance',
    excerpt: 'Extended thinking mode in Claude 3.7 is not a universal upgrade — there are specific task types where it actively reduces output quality and increases cost with no benefit. I ran 180 side-by-side comparisons and found the exact boundary conditions. Short answer: creative tasks and factual retrieval do NOT benefit from extended thinking.',
    author: { name: 'Priya Nair', handle: '@priya_prompts', avatar: 'PN', gradient: 'from-violet-500 to-pink-500', followers: '3,841' },
    tags: [{ label: 'Claude 3.5', variant: 'amber' }, { label: 'Reasoning', variant: 'blue' }, { label: 'Benchmarks', variant: 'zinc' }],
    readTime: '16 min read',
    likes: 723,
    comments: 94,
    bookmarks: 267,
    publishedAt: '5 days ago',
    publishedTimestamp: Date.now() - 432000000,
    featured: false,
  },
  {
    id: 'feed-post-008',
    title: 'Building a Multi-Agent Prompt Pipeline That Actually Ships to Production',
    excerpt: 'Most multi-agent tutorials show you a happy path with no error handling, no retry logic, and no cost controls. Here\'s the architecture I use in production: a coordinator agent, specialized sub-agents with strict output schemas, a validation layer, and a fallback chain when an agent fails. Total token cost per run: under $0.04.',
    author: { name: 'Amara Osei', handle: '@amara_llmops', avatar: 'AO', gradient: 'from-rose-500 to-amber-500', followers: '4,612' },
    tags: [{ label: 'AI Agents', variant: 'violet' }, { label: 'LLM Ops', variant: 'zinc' }, { label: 'GPT-4o', variant: 'violet' }],
    readTime: '22 min read',
    likes: 1089,
    comments: 176,
    bookmarks: 542,
    publishedAt: '6 days ago',
    publishedTimestamp: Date.now() - 518400000,
    featured: true,
  },
  {
    id: 'feed-post-009',
    title: 'Gemini 2.0 Flash vs GPT-4o Mini: A Head-to-Head for Production Use Cases',
    excerpt: 'I ran both models through 12 production-representative tasks — code generation, data extraction, summarization, classification, and reasoning — and tracked cost, latency, and quality scores. The results were surprising in a few categories where the conventional wisdom is completely wrong.',
    author: { name: 'Takeshi Yamamoto', handle: '@takeshi_ml', avatar: 'TY', gradient: 'from-emerald-500 to-cyan-500', followers: '1,944' },
    tags: [{ label: 'Gemini 2.0', variant: 'blue' }, { label: 'GPT-4o', variant: 'violet' }, { label: 'Benchmarks', variant: 'zinc' }],
    readTime: '19 min read',
    likes: 892,
    comments: 113,
    bookmarks: 334,
    publishedAt: '1 week ago',
    publishedTimestamp: Date.now() - 604800000,
    featured: false,
  },
  {
    id: 'feed-post-010',
    title: 'The Persona Injection Pattern: Making LLMs Consistently Stay in Character',
    excerpt: 'Character drift is the most common failure mode in persona-based LLM applications. After 3 months of building customer service bots, I\'ve developed a reliable pattern that keeps the model in character across 50+ turn conversations without system prompt repetition. The trick involves a lightweight self-correction loop embedded in the prompt.',
    author: { name: 'Sofia Lindqvist', handle: '@sofia_prompts', avatar: 'SL', gradient: 'from-blue-500 to-violet-500', followers: '987' },
    tags: [{ label: 'Persona', variant: 'pink' }, { label: 'Claude 3.5', variant: 'amber' }, { label: 'Chain-of-Thought', variant: 'cyan' }],
    readTime: '10 min read',
    likes: 447,
    comments: 38,
    bookmarks: 178,
    publishedAt: '1 week ago',
    publishedTimestamp: Date.now() - 691200000,
    featured: false,
  },
  {
    id: 'feed-post-011',
    title: 'Fine-tuning vs Few-Shot Prompting: A Cost Analysis for 2026',
    excerpt: 'The economics of fine-tuning have shifted dramatically in the past year. For tasks where you previously needed a fine-tuned model to hit acceptable quality thresholds, a well-designed few-shot prompt with GPT-4o Mini now achieves comparable results at 20x lower operational cost. Here\'s the decision framework I use.',
    author: { name: 'Marcus Webb', handle: '@marcuswebb_ai', avatar: 'MW', gradient: 'from-cyan-500 to-blue-500', followers: '2,190' },
    tags: [{ label: 'Fine-tuning', variant: 'rose' }, { label: 'GPT-4o', variant: 'violet' }, { label: 'Cost', variant: 'amber' }],
    readTime: '13 min read',
    likes: 334,
    comments: 29,
    bookmarks: 122,
    publishedAt: '10 days ago',
    publishedTimestamp: Date.now() - 864000000,
    featured: false,
  },
  {
    id: 'feed-post-012',
    title: 'Midjourney Consistent Characters: The Reference Sheet Method',
    excerpt: 'Maintaining character consistency across multiple Midjourney generations has been the hardest unsolved problem for commercial illustrators. The reference sheet method — generating a style guide image first and using it as an image reference — cuts character drift by about 70% in my testing. Here\'s the exact workflow.',
    author: { name: 'Kenji Watanabe', handle: '@kenji_diffusion', avatar: 'KW', gradient: 'from-amber-500 to-orange-500', followers: '2,341' },
    tags: [{ label: 'Midjourney', variant: 'pink' }, { label: 'Image Gen', variant: 'zinc' }, { label: 'Characters', variant: 'cyan' }],
    readTime: '8 min read',
    likes: 518,
    comments: 47,
    bookmarks: 203,
    publishedAt: '12 days ago',
    publishedTimestamp: Date.now() - 1036800000,
    featured: false,
  },
];

export const allTags: Array<{ label: string; variant: TagVariant; count: number }> = [
  { label: 'GPT-4o', variant: 'violet', count: 487 },
  { label: 'Claude 3.5', variant: 'amber', count: 362 },
  { label: 'Midjourney', variant: 'pink', count: 318 },
  { label: 'Stable Diffusion', variant: 'amber', count: 274 },
  { label: 'RAG', variant: 'emerald', count: 198 },
  { label: 'AI Agents', variant: 'violet', count: 241 },
  { label: 'Chain-of-Thought', variant: 'cyan', count: 156 },
  { label: 'Fine-tuning', variant: 'rose', count: 133 },
  { label: 'LLM Ops', variant: 'zinc', count: 112 },
  { label: 'Image Gen', variant: 'zinc', count: 89 },
  { label: 'Gemini 2.0', variant: 'blue', count: 76 },
  { label: 'Security', variant: 'rose', count: 64 },
  { label: 'Reasoning', variant: 'blue', count: 201 },
  { label: 'Structured Output', variant: 'blue', count: 88 },
];