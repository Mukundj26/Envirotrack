'use server';
import {
  precautionAdvisor,
  type PrecautionAdvisorInput,
} from '@/ai/flows/precaution-advisor';

export async function getPrecautions(input: PrecautionAdvisorInput) {
  try {
    const result = await precautionAdvisor({
      ...input,
      additionalFactors: 'Consider a residential urban area.',
      timeOfDay: new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening',
    });
    return { summary: result.summary, advice: result.advice };
  } catch (error) {
    console.error('Error in getPrecautions action:', error);
    return { error: 'Failed to get AI recommendations. Please try again later.' };
  }
}
