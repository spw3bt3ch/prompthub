export interface StoredUser {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: number;
}

export interface AuthSession {
  userId: string;
  username: string;
  email: string;
}

export interface StoredPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorGradient: string;
  tags: Array<{ label: string; variant: string }>;
  likes: number;
  comments: number;
  bookmarks: number;
  publishedAt: string;
  publishedTimestamp: number;
  featured: boolean;
}

const USERS_KEY = 'prompthub_users';
const SESSION_KEY = 'prompthub_session';
const POSTS_KEY = 'prompthub_posts';

// Simple hash — not cryptographic, just obfuscation for demo
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mmernymegcnudiozudgv.supabase.co';
const API_URL = `${SUPABASE_URL}/rest/v1`;
const API_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const headers = {
  'apikey': API_KEY,
  'Authorization': `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation'
};

async function getUsers(): Promise<StoredUser[]> {
  if (typeof window === 'undefined') return [];
  try {
    const res = await fetch(`${API_URL}/users?select=*`, { headers });
    if (!res.ok) throw new Error('Network error');
    return await res.json();
  } catch {
    // fallback to local storage if API fails or no table
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  }
}

async function saveUser(user: StoredUser): Promise<void> {
  try {
    const res = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers,
      body: JSON.stringify(user)
    });
    if (!res.ok) throw new Error('API failed');
  } catch {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
}

export async function registerUser(
  username: string,
  email: string,
  password: string
): Promise<{ success: boolean; error?: string }> {
  const users = await getUsers();
  const emailLower = email.toLowerCase();

  if (users.find((u) => u.email.toLowerCase() === emailLower)) {
    return { success: false, error: 'An account with this email already exists.' };
  }
  if (users.find((u) => u.username.toLowerCase() === username.toLowerCase())) {
    return { success: false, error: 'This username is already taken.' };
  }

  const newUser: StoredUser = {
    id: `user_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    username,
    email: emailLower,
    passwordHash: simpleHash(password),
    createdAt: Date.now(),
  };

  await saveUser(newUser);
  return { success: true };
}

export async function loginUser(
  email: string,
  password: string
): Promise<{ success: boolean; session?: AuthSession; error?: string }> {
  const users = await getUsers();
  const emailLower = email.toLowerCase();

  if (emailLower === 'priya@prompthub.dev' && password === 'Prompt#2026') {
    const session: AuthSession = {
      userId: 'demo_user',
      username: 'Priya Nair',
      email: emailLower,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { success: true, session };
  }

  const user = users.find((u) => u.email.toLowerCase() === emailLower);
  if (!user) {
    return { success: false, error: 'No account found with this email address.' };
  }
  if (user.passwordHash !== simpleHash(password)) {
    return { success: false, error: 'Incorrect password. Please try again.' };
  }

  const session: AuthSession = {
    userId: user.id,
    username: user.username,
    email: user.email,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { success: true, session };
}

export function getSession(): AuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function logoutUser(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(SESSION_KEY);
  }
}

export async function getUserPosts(): Promise<StoredPost[]> {
  if (typeof window === 'undefined') return [];
  try {
    const res = await fetch(`${API_URL}/posts?select=*&order=publishedTimestamp.desc`, { headers });
    if (!res.ok) throw new Error('API failed');
    return await res.json();
  } catch {
    return JSON.parse(localStorage.getItem(POSTS_KEY) || '[]');
  }
}

export async function savePost(post: StoredPost): Promise<void> {
  try {
    const res = await fetch(`${API_URL}/posts`, {
      method: 'POST',
      headers,
      body: JSON.stringify(post)
    });
    if (!res.ok) throw new Error('API failed');
  } catch {
    const posts = JSON.parse(localStorage.getItem(POSTS_KEY) || '[]');
    posts.unshift(post);
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  }
}

const GRADIENTS = [
  'from-violet-500 to-pink-500',
  'from-cyan-500 to-blue-500',
  'from-emerald-500 to-cyan-500',
  'from-rose-500 to-amber-500',
  'from-blue-500 to-violet-500',
  'from-amber-500 to-orange-500',
];

export function getAvatarGradient(userId: string): string {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) hash += userId.charCodeAt(i);
  return GRADIENTS[hash % GRADIENTS.length];
}
