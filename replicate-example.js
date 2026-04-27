// services/replicate-example.js
// This file is a production stub. Do NOT expose API keys in frontend JS.
// Use this logic inside a Next.js API route or serverless function.

export async function generateHairstyle({ imageUrl, hairstyle, apiKey }) {
  const prompt = `
same person, preserve facial identity, realistic selfie,
modern ${hairstyle}, clean sides, natural texture,
same camera angle, high quality, realistic hair,
no beauty filter, no change to facial features
  `;

  const negativePrompt = `
different person, distorted face, changed ethnicity,
changed facial structure, cartoon, plastic skin,
bad anatomy, extra eyes, unrealistic hair
  `;

  const response = await fetch("https://api.replicate.com/v1/predictions", {
    method: "POST",
    headers: {
      "Authorization": `Token ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      version: "MODEL_VERSION_ID_HERE",
      input: {
        image: imageUrl,
        prompt,
        negative_prompt: negativePrompt
      }
    })
  });

  return await response.json();
}
