import { UserMemory, Message } from '@/types';

/**
 * Heuristic to detect language from text
 */
export function detectLanguage(text: string): 'Hindi' | 'English' | 'Hinglish' {
  const hindiRegex = /[\u0900-\u097F]/;
  if (hindiRegex.test(text)) return 'Hindi';
  
  const commonHindiWords = ['kya', 'kaise', 'kab', 'hai', 'hain', 'mein', 'se', 'ke', 'liye', 'mera', 'meri', 'mujhko', 'aap', 'tum'];
  const words = text.toLowerCase().split(/\s+/);
  const hindiWordCount = words.filter(word => commonHindiWords.includes(word)).length;
  
  if (hindiWordCount > 0) return 'Hinglish';
  return 'English';
}

/**
 * Updates user memory based on recent conversation
 */
export function updateMemoryFromConversation(
    currentMemory: UserMemory | null,
    messages: Message[],
    userId: string
): UserMemory {
    const lastUserMessage = messages.filter(m => m.role === 'user').pop();
    const lastAssistantMessage = messages.filter(m => m.role === 'assistant').pop();
    
    const detectedLang = lastUserMessage ? detectLanguage(lastUserMessage.content) : (currentMemory?.preferred_language || 'English');
    
    // Extract tags from content (simple heuristic)
    const tags = new Set(currentMemory?.user_tags || []);
    const content = lastUserMessage?.content.toLowerCase() || "";
    
    if (content.includes('father') || content.includes('pitaji') || content.includes('papa')) tags.add('senior_citizen_care');
    if (content.includes('scholarship') || content.includes('padhai')) tags.add('student');
    if (content.includes('pregnant') || content.includes('baccha')) tags.add('maternal_care');
    
    return {
        user_id: userId,
        preferred_language: detectedLang as string,
        last_topic: lastUserMessage?.content.substring(0, 100) || currentMemory?.last_topic || "",
        last_domain: currentMemory?.last_domain || "healthcare",
        state: currentMemory?.state || "National",
        user_tags: Array.from(tags),
        recent_questions: [
            ...(currentMemory?.recent_questions || []).slice(-4),
            lastUserMessage?.content || ""
        ].filter(Boolean),
        last_summary: lastAssistantMessage?.content.substring(0, 200) || currentMemory?.last_summary || "",
        updated_at: new Date().toISOString()
    };
}
