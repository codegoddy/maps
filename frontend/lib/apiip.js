/**
 * Apiip.net API utility for geolocation services
 * 
 * Get your API key from: https://apiip.net/get-started
 * Free tier: 1,000 requests/month
 */

const APIIP_KEY = process.env.NEXT_PUBLIC_APIIP_KEY;

/**
 * Fetch geolocation data from apiip.net
 * @param {string} ip - Optional IP address to lookup (defaults to requester's IP)
 * @returns {Promise<Object>} Location and network information
 */
export async function getLocation(ip = null) {
  if (!APIIP_KEY) {
    throw new Error('NEXT_PUBLIC_APIIP_KEY environment variable is not set');
  }

  try {
    // Import the apiip.net package dynamically for client-side usage
    const Apiip = (await import('apiip.net')).default;
    const apiip = Apiip(APIIP_KEY);

    const options = {};
    if (ip) {
      options.ip = ip;
    }

    // Add 5s timeout to prevent hanging
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Location request timed out')), 5000)
    );

    const result = await Promise.race([
      apiip.getLocation(options),
      timeoutPromise
    ]);
    
    return result;
  } catch (error) {
    console.error('Apiip.net error:', error);
    throw error;
  }
}

/**
 * Check if API key is configured
 * @returns {boolean}
 */
export function isApiKeyConfigured() {
  return !!APIIP_KEY;
}
