import { Category, Prompt } from "./types";
import {
  Code, PenTool, Megaphone, GraduationCap, BarChart3, MessageSquare,
  BookOpen, ShieldCheck, Building2, ClipboardCheck, FolderKanban,
  Briefcase, Mail, CalendarDays, Share2, Languages, Globe, MoreHorizontal
} from "lucide-react";

export const categories: Category[] = [
  { id: "coding", name: "Coding", description: "Programming prompts for debugging, code generation, and optimization", icon: "Code", promptCount: 24 },
  { id: "content-writing", name: "Content Writing", description: "Creative writing, blog posts, articles, and copywriting prompts", icon: "PenTool", promptCount: 18 },
  { id: "marketing", name: "Marketing", description: "Campaign ideas, ad copy, SEO strategies, and brand messaging", icon: "Megaphone", promptCount: 15 },
  { id: "education", name: "Education", description: "Teaching materials, explanations, and educational content", icon: "GraduationCap", promptCount: 20 },
  { id: "data-analysis", name: "Data Analysis", description: "Data interpretation, visualization ideas, and analytical frameworks", icon: "BarChart3", promptCount: 12 },
  { id: "chatbots", name: "Chatbots / Roleplay", description: "Conversational AI, character creation, and roleplay scenarios", icon: "MessageSquare", promptCount: 16 },
  { id: "student", name: "Student", description: "Study aids, essay writing, research, and academic prompts", icon: "BookOpen", promptCount: 22 },
  { id: "administration", name: "Administration", description: "Administrative tasks, documentation, and organizational prompts", icon: "ShieldCheck", promptCount: 10 },
  { id: "college", name: "College", description: "College applications, coursework, and campus life prompts", icon: "Building2", promptCount: 14 },
  { id: "assessment", name: "Assessment", description: "Quiz generation, rubrics, and evaluation frameworks", icon: "ClipboardCheck", promptCount: 11 },
  { id: "project", name: "Project", description: "Project planning, management, and documentation prompts", icon: "FolderKanban", promptCount: 13 },
  { id: "professional-development", name: "Professional Development", description: "Career growth, skill building, and professional learning", icon: "Briefcase", promptCount: 9 },
  { id: "communication", name: "Communication", description: "Email drafting, presentations, and business communication", icon: "Mail", promptCount: 17 },
  { id: "lesson-planning", name: "Lesson Planning", description: "Curriculum design, lesson outlines, and teaching strategies", icon: "CalendarDays", promptCount: 19 },
  { id: "social-media", name: "Social Media Content", description: "Social media posts, captions, hashtags, and content calendars", icon: "Share2", promptCount: 21 },
  { id: "language-learning", name: "Language Learning", description: "Vocabulary, grammar, conversation practice, and exercises", icon: "Languages", promptCount: 16 },
  { id: "language-translator", name: "Language Translator", description: "Translation prompts, localization, and multilingual content", icon: "Globe", promptCount: 8 },
  { id: "others", name: "Others", description: "Miscellaneous prompts that don't fit other categories", icon: "MoreHorizontal", promptCount: 7 },
];

export const iconMap: Record<string, React.ComponentType<any>> = {
  Code, PenTool, Megaphone, GraduationCap, BarChart3, MessageSquare,
  BookOpen, ShieldCheck, Building2, ClipboardCheck, FolderKanban,
  Briefcase, Mail, CalendarDays, Share2, Languages, Globe, MoreHorizontal,
};

export const mockPrompts: Prompt[] = [
  {
    id: "1", title: "Debug Code Helper", description: "Systematically debug code with detailed analysis",
    content: "I need help debugging the following {language} code. The expected behavior is {expected_behavior}, but instead I'm getting {actual_behavior}. Here's the code:\n\n{code}\n\nPlease analyze the code step by step, identify the bug, and provide a corrected version with an explanation.",
    category: "coding", tags: ["debugging", "code-review", "analysis"], visibility: "public", isFavorite: false, createdAt: "2024-03-15", author: "System"
  },
  {
    id: "2", title: "Blog Post Generator", description: "Generate engaging blog posts on any topic",
    content: "Write a comprehensive blog post about {topic}. The tone should be {tone} and the target audience is {audience}. Include:\n- An attention-grabbing introduction\n- 3-5 main sections with subheadings\n- Practical examples or case studies\n- A compelling conclusion with a call to action\n\nLength: approximately {word_count} words.",
    category: "content-writing", tags: ["blog", "writing", "content"], visibility: "public", isFavorite: true, createdAt: "2024-03-14", author: "System"
  },
  {
    id: "3", title: "Marketing Campaign Brief", description: "Create a structured marketing campaign brief",
    content: "Create a marketing campaign brief for {product_name}. Target market: {target_market}. Budget: {budget}. Campaign duration: {duration}.\n\nInclude:\n1. Campaign objectives\n2. Key messaging and value proposition\n3. Channel strategy\n4. Content calendar outline\n5. KPIs and success metrics",
    category: "marketing", tags: ["campaign", "strategy", "brief"], visibility: "public", isFavorite: false, createdAt: "2024-03-13", author: "System"
  },
  {
    id: "4", title: "Lesson Plan Creator", description: "Design comprehensive lesson plans for any subject",
    content: "Create a detailed lesson plan for teaching {subject} to {grade_level} students. Topic: {topic}. Duration: {duration}.\n\nInclude:\n- Learning objectives (aligned with {standards})\n- Materials needed\n- Warm-up activity (5 min)\n- Main instruction (20 min)\n- Practice activity (15 min)\n- Assessment strategy\n- Differentiation for diverse learners",
    category: "lesson-planning", tags: ["education", "planning", "teaching"], visibility: "public", isFavorite: true, createdAt: "2024-03-12", author: "System"
  },
  {
    id: "5", title: "Social Media Post Pack", description: "Generate a week of social media content",
    content: "Generate a 7-day social media content calendar for {brand_name} on {platform}. Brand voice: {tone}. Industry: {industry}.\n\nFor each day, provide:\n- Post copy (within character limits)\n- Suggested visual description\n- Relevant hashtags (5-10)\n- Best posting time\n- Engagement question or CTA",
    category: "social-media", tags: ["social-media", "content-calendar", "engagement"], visibility: "public", isFavorite: false, createdAt: "2024-03-11", author: "System"
  },
  {
    id: "6", title: "Data Analysis Report", description: "Structure a comprehensive data analysis report",
    content: "Analyze the following dataset about {topic}: {data_description}.\n\nProvide:\n1. Executive summary\n2. Key findings (top 5)\n3. Trends and patterns\n4. Statistical insights\n5. Visualizations recommendations\n6. Actionable recommendations\n7. Limitations and caveats",
    category: "data-analysis", tags: ["analytics", "reporting", "insights"], visibility: "public", isFavorite: false, createdAt: "2024-03-10", author: "System"
  },
  {
    id: "7", title: "Email Draft Professional", description: "Draft professional emails for any business context",
    content: "Draft a professional email for the following context:\n- Purpose: {purpose}\n- Recipient: {recipient_role}\n- Tone: {tone}\n- Key points to cover: {key_points}\n\nEnsure the email is concise, clear, and includes an appropriate subject line, greeting, body, and sign-off.",
    category: "communication", tags: ["email", "professional", "business"], visibility: "public", isFavorite: true, createdAt: "2024-03-09", author: "System"
  },
  {
    id: "8", title: "Code Review Checklist", description: "Comprehensive code review with best practices",
    content: "Review the following {language} code for:\n\n{code}\n\nCheck for:\n1. Code correctness and logic errors\n2. Performance optimizations\n3. Security vulnerabilities\n4. Code style and naming conventions\n5. Error handling\n6. Test coverage suggestions\n7. Documentation needs\n\nProvide specific, actionable feedback for each area.",
    category: "coding", tags: ["code-review", "best-practices", "quality"], visibility: "public", isFavorite: false, createdAt: "2024-03-08", author: "System"
  },
  {
    id: "9", title: "Study Guide Generator", description: "Create comprehensive study guides for any subject",
    content: "Create a study guide for {subject}, covering {topics}. Level: {level}.\n\nInclude:\n- Key concepts and definitions\n- Important formulas or frameworks\n- Summary notes per topic\n- Practice questions (5-10)\n- Memory aids and mnemonics\n- Recommended study schedule for {timeframe}",
    category: "student", tags: ["study", "academics", "revision"], visibility: "public", isFavorite: false, createdAt: "2024-03-07", author: "System"
  },
  {
    id: "10", title: "Project Proposal Template", description: "Structure a professional project proposal",
    content: "Write a project proposal for {project_name}.\n\nContext: {context}\nObjective: {objective}\nTimeline: {timeline}\n\nSections:\n1. Executive Summary\n2. Problem Statement\n3. Proposed Solution\n4. Scope and Deliverables\n5. Timeline and Milestones\n6. Resource Requirements\n7. Risk Assessment\n8. Budget Estimate\n9. Success Criteria",
    category: "project", tags: ["proposal", "planning", "management"], visibility: "public", isFavorite: false, createdAt: "2024-03-06", author: "System"
  },
  {
    id: "11", title: "Language Practice Dialogue", description: "Create conversational practice in any language",
    content: "Create a realistic dialogue in {target_language} for a {scenario} situation. Difficulty level: {level}.\n\nInclude:\n- The dialogue (8-12 exchanges)\n- Vocabulary list with translations\n- Grammar notes\n- Cultural context tips\n- Practice exercises based on the dialogue",
    category: "language-learning", tags: ["conversation", "practice", "vocabulary"], visibility: "public", isFavorite: false, createdAt: "2024-03-05", author: "System"
  },
  {
    id: "12", title: "AI Chatbot Persona", description: "Design a detailed AI chatbot persona",
    content: "Create a detailed persona for an AI chatbot with the following characteristics:\n- Name: {name}\n- Role: {role}\n- Personality traits: {traits}\n- Communication style: {style}\n- Knowledge domain: {domain}\n\nProvide:\n1. Background story\n2. Sample greeting\n3. Response style guide\n4. 5 sample interactions\n5. Boundary rules (what the bot should/shouldn't do)",
    category: "chatbots", tags: ["persona", "AI", "character"], visibility: "public", isFavorite: true, createdAt: "2024-03-04", author: "System"
  },
];
