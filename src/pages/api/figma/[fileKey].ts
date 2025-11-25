import type { APIRoute } from 'astro';
import * as Figma from 'figma-api';

export const GET: APIRoute = async ({ params, request, locals }) => {
  // Get Figma access token from environment
  const token = locals?.runtime?.env?.FIGMA_ACCESS_TOKEN || import.meta.env.FIGMA_ACCESS_TOKEN;
  
  if (!token) {
    return new Response(JSON.stringify({ error: 'Figma access token not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const { fileKey } = params;
  const url = new URL(request.url);
  const nodeId = url.searchParams.get('nodeId');

  if (!fileKey) {
    return new Response(JSON.stringify({ error: 'File key is required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const api = new Figma.Api({ personalAccessToken: token });
    
    // Fetch the file
    const file = await api.getFile(fileKey as any);
    
    // If a specific node is requested, filter to that
    if (nodeId) {
      // Fetch specific node
      const nodeData = await api.getFileNodes(fileKey as any, [nodeId]);
      return new Response(JSON.stringify(nodeData), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify(file), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Figma API error:', error);
    return new Response(JSON.stringify({ 
      error: 'Failed to fetch Figma file',
      details: error.message 
    }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
