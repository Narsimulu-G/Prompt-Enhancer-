
interface EnhancementRule {
  pattern: RegExp;
  categories: string[];
  enhance: (match: string) => string;
}

interface PromptAnalysis {
  category: 'writing' | 'explanation' | 'creative' | 'analysis' | 'instruction' | 'general';
  detectedIntent: string[];
  suggestedFormat: string;
  recommendedTone: string;
}

export function enhancePrompt(originalPrompt: string): string {
  if (!originalPrompt || originalPrompt.trim().length === 0) {
    throw new Error('Empty prompt provided');
  }

  const cleanPrompt = originalPrompt.trim();
  const analysis = analyzePrompt(cleanPrompt);
  
  // Build enhanced prompt sections
  const sections: string[] = [];
  
  // 1. Add enhanced instruction with context
  sections.push(buildEnhancedInstruction(cleanPrompt, analysis));
  
  // 2. Add format specification
  if (analysis.suggestedFormat) {
    sections.push(`Format: ${analysis.suggestedFormat}`);
  }
  
  // 3. Add tone and style guidance
  if (analysis.recommendedTone) {
    sections.push(`Tone and Style: ${analysis.recommendedTone}`);
  }
  
  // 4. Add specific requirements based on category
  const requirements = buildCategoryRequirements(analysis);
  if (requirements.length > 0) {
    sections.push(`Requirements:\n${requirements.map(req => `- ${req}`).join('\n')}`);
  }
  
  // 5. Add examples or context where appropriate
  const examples = buildExamples(analysis);
  if (examples) {
    sections.push(`Context/Examples: ${examples}`);
  }
  
  return sections.join('\n\n');
}

function analyzePrompt(prompt: string): PromptAnalysis {
  const lowerPrompt = prompt.toLowerCase();
  
  // Detect category
  let category: PromptAnalysis['category'] = 'general';
  const detectedIntent: string[] = [];
  
  // Writing patterns
  if (/write|story|essay|article|blog|letter|email|script/.test(lowerPrompt)) {
    category = 'writing';
    detectedIntent.push('creative writing');
  }
  
  // Explanation patterns
  if (/explain|describe|define|what is|how does|tell me about/.test(lowerPrompt)) {
    category = 'explanation';
    detectedIntent.push('educational content');
  }
  
  // Creative patterns
  if (/create|design|generate|make|build|invent/.test(lowerPrompt)) {
    category = 'creative';
    detectedIntent.push('creative generation');
  }
  
  // Analysis patterns
  if (/analyze|compare|evaluate|assess|review|critique/.test(lowerPrompt)) {
    category = 'analysis';
    detectedIntent.push('analytical thinking');
  }
  
  // Instruction patterns
  if (/help|teach|guide|show|instruct|learn/.test(lowerPrompt)) {
    category = 'instruction';
    detectedIntent.push('educational guidance');
  }
  
  // Determine format
  let suggestedFormat = '';
  if (category === 'writing') {
    if (/story|fiction/.test(lowerPrompt)) {
      suggestedFormat = 'Narrative structure with clear beginning, middle, and end';
    } else if (/essay|article/.test(lowerPrompt)) {
      suggestedFormat = 'Structured essay with introduction, body paragraphs, and conclusion';
    } else if (/list/.test(lowerPrompt)) {
      suggestedFormat = 'Organized bullet points or numbered list';
    } else {
      suggestedFormat = 'Well-structured prose with clear paragraphs';
    }
  } else if (category === 'explanation') {
    suggestedFormat = 'Clear explanation with examples and step-by-step breakdown where applicable';
  } else if (category === 'analysis') {
    suggestedFormat = 'Structured analysis with key points, evidence, and conclusions';
  } else if (category === 'instruction') {
    suggestedFormat = 'Step-by-step instructions with clear action items';
  } else {
    suggestedFormat = 'Clear, organized response addressing all aspects of the request';
  }
  
  // Determine tone
  let recommendedTone = '';
  if (category === 'writing') {
    if (/story|creative/.test(lowerPrompt)) {
      recommendedTone = 'Engaging and immersive, appropriate to the genre and audience';
    } else {
      recommendedTone = 'Clear and professional, accessible to the target audience';
    }
  } else if (category === 'explanation') {
    recommendedTone = 'Educational and informative, using accessible language with technical terms explained';
  } else if (category === 'instruction') {
    recommendedTone = 'Helpful and encouraging, with clear and actionable guidance';
  } else {
    recommendedTone = 'Professional and informative, tailored to the context and audience';
  }
  
  return {
    category,
    detectedIntent,
    suggestedFormat,
    recommendedTone
  };
}

function buildEnhancedInstruction(originalPrompt: string, analysis: PromptAnalysis): string {
  const enhanced = originalPrompt;
  
  // Add context and specificity based on category
  switch (analysis.category) {
    case 'writing':
      if (/write.*story/i.test(originalPrompt)) {
        return `${enhanced} (approximately 500-800 words). Develop compelling characters, establish a clear setting, and include conflict resolution. Ensure the narrative has proper pacing and engaging dialogue where appropriate.`;
      } else if (/essay|article/i.test(originalPrompt)) {
        return `${enhanced} (approximately 600-1000 words). Include a strong thesis statement, supporting evidence, and clear argumentation. Structure with proper introduction, body paragraphs, and conclusion.`;
      }
      break;
      
    case 'explanation':
      return `${enhanced}. Provide a comprehensive explanation that assumes basic knowledge but explains technical terms. Include relevant examples and break down complex concepts into digestible parts.`;
      
    case 'creative':
      return `${enhanced}. Be innovative and original while considering practical constraints. Explain your creative choices and provide detailed specifications or descriptions.`;
      
    case 'analysis':
      return `${enhanced}. Provide thorough analysis with supporting evidence, consider multiple perspectives, and draw clear conclusions based on the available information.`;
      
    case 'instruction':
      return `${enhanced}. Provide step-by-step guidance that is easy to follow, include prerequisites and potential challenges, and offer troubleshooting tips where relevant.`;
  }
  
  return `${enhanced}. Please provide a comprehensive and detailed response that addresses all aspects of this request with clarity and specificity.`;
}

function buildCategoryRequirements(analysis: PromptAnalysis): string[] {
  const requirements: string[] = [];
  
  switch (analysis.category) {
    case 'writing':
      requirements.push('Use engaging and descriptive language');
      requirements.push('Maintain consistency in voice and style');
      requirements.push('Include sensory details where appropriate');
      break;
      
    case 'explanation':
      requirements.push('Define any technical or specialized terms');
      requirements.push('Use clear, logical progression of ideas');
      requirements.push('Include relevant examples or analogies');
      break;
      
    case 'creative':
      requirements.push('Demonstrate originality and innovation');
      requirements.push('Consider practical feasibility');
      requirements.push('Explain creative reasoning and choices');
      break;
      
    case 'analysis':
      requirements.push('Support conclusions with evidence or reasoning');
      requirements.push('Consider multiple perspectives or alternatives');
      requirements.push('Identify key insights and implications');
      break;
      
    case 'instruction':
      requirements.push('Break down complex tasks into manageable steps');
      requirements.push('Anticipate common questions or difficulties');
      requirements.push('Provide clear success criteria or expected outcomes');
      break;
      
    default:
      requirements.push('Address all aspects of the request thoroughly');
      requirements.push('Use clear and accessible language');
      requirements.push('Provide specific and actionable information');
  }
  
  return requirements;
}

function buildExamples(analysis: PromptAnalysis): string {
  switch (analysis.category) {
    case 'writing':
      if (analysis.detectedIntent.includes('creative writing')) {
        return 'Consider successful works in your chosen genre and what makes them effective. Think about character development, plot structure, and thematic elements.';
      }
      return 'Reference established writing techniques and consider your target audience\'s expectations and preferences.';
      
    case 'explanation':
      return 'Use analogies or real-world examples to illustrate complex concepts. Consider what background knowledge your audience likely has.';
      
    case 'creative':
      return 'Draw inspiration from existing solutions while innovating beyond current limitations. Consider user needs and practical constraints.';
      
    case 'analysis':
      return 'Reference relevant data, case studies, or expert opinions to support your analysis. Consider historical context where applicable.';
      
    case 'instruction':
      return 'Think about common mistakes learners make and address them proactively. Consider different learning styles and provide alternative approaches.';
      
    default:
      return 'Consider relevant context, background information, and practical applications of your response.';
  }
}
