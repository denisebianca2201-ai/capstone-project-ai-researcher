import { VertexAIEmbeddings } from '@langchain/google-vertexai';

import { EMBEDDING_DIMENSIONS } from './db/schema.js';

// Criação do cliente real isolada numa função própria: o modo DEMO (aula futura) troca
// esta chamada por um fake, sem tocar no resto do seed.
export function criarEmbeddingsReal(): VertexAIEmbeddings {
  const projectId = process.env.GOOGLE_CLOUD_PROJECT_ID;
  if (!projectId) {
    throw new Error('GOOGLE_CLOUD_PROJECT_ID não configurada — necessária pra autenticar na Vertex AI.');
  }

  return new VertexAIEmbeddings({
    model: process.env.MODEL_EMBEDDING ?? 'gemini-embedding-001',
    location: process.env.GOOGLE_CLOUD_LOCATION ?? 'us-central1',
    dimensions: EMBEDDING_DIMENSIONS,
    // A Vertex AI só aceita OAuth2/ADC; string vazia força o fallback pra ADC mesmo que
    // GOOGLE_API_KEY exista no ambiente.
    apiKey: '',
    authOptions: { projectId },
  });
}
