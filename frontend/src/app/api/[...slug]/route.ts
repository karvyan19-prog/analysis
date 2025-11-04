import { NextRequest, NextResponse } from 'next/server';

const LARAVEL_API_BASE = process.env.LARAVEL_API_BASE || 'http://localhost:8000/api';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const resolvedParams = await params;
  return handleRequest(req, resolvedParams, 'GET');
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const resolvedParams = await params;
  return handleRequest(req, resolvedParams, 'POST');
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const resolvedParams = await params;
  return handleRequest(req, resolvedParams, 'PUT');
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const resolvedParams = await params;
  return handleRequest(req, resolvedParams, 'DELETE');
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const resolvedParams = await params;
  return handleRequest(req, resolvedParams, 'PATCH');
}

async function handleRequest(
  req: NextRequest,
  params: { slug: string[] },
  method: string
) {
  try {
    const path = params.slug.join('/');
    const laravelURL = `${LARAVEL_API_BASE}/${path}`;
    
    // Get the request body if it exists
    let body: string | undefined;
    if (['POST', 'PUT', 'PATCH'].includes(method)) {
      try {
        const requestBody = await req.json();
        body = JSON.stringify(requestBody);
      } catch {
        // Request has no body or body is not JSON
        body = undefined;
      }
    }

    // Forward search params
    const url = new URL(laravelURL);
    req.nextUrl.searchParams.forEach((value, key) => {
      url.searchParams.set(key, value);
    });

    // Prepare headers
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'User-Agent': 'PolitiSense-Frontend/1.0',
    };

    // Forward authorization header
    const authHeader = req.headers.get('Authorization');
    if (authHeader) {
      headers['Authorization'] = authHeader;
    }

    // Forward other important headers
    const xForwardedFor = req.headers.get('x-forwarded-for');
    if (xForwardedFor) {
      headers['X-Forwarded-For'] = xForwardedFor;
    }

    const userAgent = req.headers.get('user-agent');
    if (userAgent) {
      headers['X-Original-User-Agent'] = userAgent;
    }

    // Make the request to Laravel API
    const response = await fetch(url.toString(), {
      method,
      headers,
      body,
    });

    // Get response data
    const responseData = await response.text();
    let jsonData;
    
    try {
      jsonData = JSON.parse(responseData);
    } catch {
      // Response is not JSON
      jsonData = { message: responseData };
    }

    // Return response with proper status and headers
    return NextResponse.json(jsonData, {
      status: response.status,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS, PATCH',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      },
    });

  } catch (error) {
    console.error('API Proxy Error:', error);
    
    return NextResponse.json(
      { 
        error: 'Backend request failed',
        message: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      },
      { 
        status: 500,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS, PATCH',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      }
    );
  }
}

// Handle preflight requests
export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS, PATCH',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400',
    },
  });
}
