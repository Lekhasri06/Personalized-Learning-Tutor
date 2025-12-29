import { Message, Source, SubjectId } from './types';

const MOCK_KNOWLEDGE_BASE: Record<SubjectId, Source[]> = {
    math: [
        { id: 'm1', title: 'Calculus: Derivatives', snippet: ' The derivative of a function at a chosen input value describes the rate of change of the function near that input value.', relevance: 0.95 },
        { id: 'm2', title: 'Chain Rule Basics', snippet: 'The chain rule is a formula to compute the derivative of a composite function. d/dx[f(g(x))] = f\'(g(x)) * g\'(x).', relevance: 0.92 },
        { id: 'm3', title: 'Limits and Continuity', snippet: 'A limit is the value that a function (or sequence) approaches as the input (or index) approaches some value.', relevance: 0.85 },
    ],
    physics: [
        { id: 'p1', title: 'Newton\'s Second Law', snippet: 'F = ma: The force acting on an object is equal to the mass of that object times its acceleration.', relevance: 0.98 },
    ],
    history: [],
    cs: []
};

// Simulate API Latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function generateResponse(
    subjectId: SubjectId,
    query: string,
    history: Message[]
): Promise<Message> {
    await delay(1500); // Simulate RAG latency logic

    // 1. "Retrieve"
    const sources = MOCK_KNOWLEDGE_BASE[subjectId] || [];
    const relevantSources = sources.filter(s => Math.random() > 0.3).slice(0, 2); // Randomly pick some

    // 2. "Generate" (Mock logic via simple heuristics or baked responses)
    let content = "I'm not sure about that. Let me look it up.";
    let thinking = "Analyzing query...";

    if (subjectId === 'math' && (query.toLowerCase().includes('derivative') || query.toLowerCase().includes('chain rule'))) {
        content = "The **Chain Rule** is essential here. Think of it as peeling an onion: you differentiate the *outer* layer first, leaving the inside alone, and then multiply by the derivative of the *inside*.\n\nFormally:\n$$ \\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x) $$\n\nDo you want to try an example like $\\sin(x^2)$?";
        thinking = "Identified concept: Chain Rule. Retrieving 'Chain Rule Basics'. User profile indicates preference for analogies. Constructing response with 'onion' analogy.";
    } else if (subjectId === 'physics') {
        content = "According to Newton's Second Law, Force equals mass times acceleration ($F=ma$). If you double the force on the same mass, the acceleration doubles.";
        thinking = "Identified concept: Newton's Laws. Checking math usage... Simple linear relationship.";
    } else {
        content = `I found some resources on **${subjectId}** regarding your question about "${query}". Based on the documents, the key concept involves understanding the fundamental principles first.`;
        thinking = "General query detected. Retrieving top matches. Synthesizing generic summary.";
    }

    return {
        id: Date.now().toString(),
        role: 'assistant',
        content,
        timestamp: new Date(),
        sources: relevantSources,
        thinking
    };
}
