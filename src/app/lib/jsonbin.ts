// ========================================
// JSONBIN.IO SERVICE
// ========================================

const JSONBIN_API_URL = "https://api.jsonbin.io/v3";

interface JsonBinConfig {
  binId: string;
  apiKey: string;
}

interface JsonBinResponse {
  record: any;
  metadata: {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
}

// Create a new bin with the config
export async function createJsonBin(config: any, apiKey: string): Promise<string> {
  const response = await fetch(`${JSONBIN_API_URL}/b`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Master-Key": apiKey,
      "X-Bin-Name": "san-matias-config",
      "X-Bin-Private": "false",
    },
    body: JSON.stringify(config),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to create bin: ${error}`);
  }

  const data = await response.json();
  return data.metadata.id;
}

// Read config from JSONBin
export async function readJsonBin(binId: string, apiKey: string): Promise<any> {
  const response = await fetch(`${JSONBIN_API_URL}/b/${binId}/latest`, {
    method: "GET",
    headers: {
      "X-Master-Key": apiKey,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to read bin: ${error}`);
  }

  const data = await response.json();
  return data.record;
}

// Update config in JSONBin
export async function updateJsonBin(binId: string, config: any, apiKey: string): Promise<void> {
  const response = await fetch(`${JSONBIN_API_URL}/b/${binId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-Master-Key": apiKey,
    },
    body: JSON.stringify(config),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to update bin: ${error}`);
  }
}

// Validate JSONBin credentials
export async function validateJsonBin(binId: string, apiKey: string): Promise<boolean> {
  try {
    await readJsonBin(binId, apiKey);
    return true;
  } catch {
    return false;
  }
}
