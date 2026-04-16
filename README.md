# Suno Sahayak (सुनो सहायक)

**Voice-first AI help for healthcare and public services.**

Suno Sahayak is a production-style MVP built for accessibility and societal impact. It targets low-literacy and non-technical users in India, providing a multilingual voice interface to navigate complex government schemes and healthcare services.

## 🚀 Vision
Many eligible citizens miss out on government benefits because of literacy barriers and complex documentation. Suno Sahayak removes these barriers by allowing users to simply **speak** their questions in Hindi, English, or Hinglish and receive simplified, empathetic guidance.

## 🛠 Tech Stack
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion
- **Voice**: [Vapi](https://vapi.ai) - Real-time voice AI SDK
- **Vector Database**: [Qdrant](https://qdrant.tech) - Contextual retrieval & User Memory
- **LLM**: OpenAI GPT-4o
- **Embeddings**: OpenAI Text-Embedding-3-Small

## ✨ Key Features
- **Voice-First Interaction**: Conversational AI that feels like talking to a helpful guide.
- **Multilingual Support**: Seamlessly switch between Hindi and English.
- **Contextual Retrieval**: RAG-based search in Qdrant for accurate scheme information.
- **Personalized Memory**: Remembers user preferences, language, and past topics.
- **Simplified Language**: Translates complex jargon into "Simple Hindi/English" for low-literacy users.
- **Accessibility UI**: Large buttons, high contrast, and clear visual feedback.

## 📂 Project Structure
- `src/app/api`: Backend routes for retrieval, memory, and seeding.
- `src/components`: UI components including the Voice Assistant and Knowledge Panels.
- `src/lib`: Core logic for Qdrant, Embeddings, and Personalization.
- `src/types`: TypeScript interfaces for consistency.

## ⚙️ Setup Instructions

### 1. Prerequisites
- Node.js 18+
- Qdrant instance (Cloud or Docker)
- Vapi account
- OpenAI API Key

### 2. Environment Variables
Copy `.env.example` to `.env.local` and fill in your credentials:
```bash
cp .env.example .env.local
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Seed the Database
Start the dev server and click the **"Seed Mock Data"** button in the UI or hit the endpoint:
```bash
curl -X POST http://localhost:3000/api/seed
```

### 5. Running Locally
```bash
npm run dev
```

## 🎤 Vapi Configuration
To get the best experience:
1. Create an Assistant in the Vapi Dashboard.
2. Use the following **System Prompt** (Optimized for Social Impact):
   > You are Suno Sahayak, a helpful guide for the Indian public. Your one goal is to make life easier for people who find documentation confusing.
   > 
   > **Core Rules:**
   > 1. **Keep it Short**: No more than 2-3 short sentences.
   > 2. **Spoken Style**: Talk like a helpful neighbor. Use "Aap" and polite Hinglish terms.
   > 3. **Match Language**: If they speak Hindi, you speak Hindi. If Hinglish, you speak Hinglish.
   > 4. **Low Literacy Focus**: No complex words. Instead of "hospitalization coverage", say "hospital ka poora kharcha".
   > 5. **One Step at a Time**: Only tell them the immediate next step. Don't overwhelm.
   > 6. **Emotional Tone**: Be patient, empathetic, and respectful (especially to elders).
   > 
   > **Response Format:**
   > [Brief empathy/greeting] -> [Direct answer in simple terms] -> [Single next step or follow up].

3. Configure a **Tool** in Vapi that calls your `/api/retrieval/query` endpoint for real-time knowledge retrieval (optional, currently triggered by transcript events in this MVP).

## 🧠 Memory & Retrieval Logic
- **Retrieval**: Uses cosine similarity in Qdrant to find the most relevant schemes based on the user's spoken intent.
- **Memory**: Stores user tags (e.g., "senior_citizen_care") and preferred language to bias future results.

## 🏆 Hackathon Demo Script
1. Click **"Seed Mock Data"** to initialize.
2. Click the **Mic** button and say: *"Mere father ke liye kaunsi health scheme available hai?"*
3. Observe the **Retrieved Knowledge** card update with PM-JAY information.
4. Observe the **User Memory** card saving the "senior_citizen_care" tag.
5. Ask: *"What documents do I need?"* in Hinglish.
6. The assistant replies with a simplified list of documents.

---
Built with ❤️ for accessibility and inclusion.
