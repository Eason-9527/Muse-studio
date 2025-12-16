export interface StyleDefinition {
  id: string;
  title: string;
  description: string;
  prompt: string;
}

export interface GeneratedImageResult {
  styleId: string;
  status: 'idle' | 'loading' | 'success' | 'error';
  imageUrl?: string;
  error?: string;
}

export type GenerationStatus = 'idle' | 'generating' | 'completed';