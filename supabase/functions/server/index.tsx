import { Hono } from 'npm:hono@4';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', logger(console.log));
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Artworks Routes
app.get('/make-server-8d422836/artworks', async (c) => {
  try {
    const artworks = await kv.getByPrefix('artwork:');
    return c.json({ success: true, data: artworks });
  } catch (error) {
    console.log('Error fetching artworks:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post('/make-server-8d422836/artworks', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken ?? '');
    
    if (!user?.id || authError) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const artwork = await c.req.json();
    const artworkId = `artwork:${Date.now()}`;
    
    await kv.set(artworkId, {
      ...artwork,
      id: artworkId,
      artistId: user.id,
      createdAt: new Date().toISOString(),
    });

    return c.json({ success: true, data: { id: artworkId } });
  } catch (error) {
    console.log('Error creating artwork:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.get('/make-server-8d422836/artworks/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const artwork = await kv.get(`artwork:${id}`);
    
    if (!artwork) {
      return c.json({ success: false, error: 'Artwork not found' }, 404);
    }

    return c.json({ success: true, data: artwork });
  } catch (error) {
    console.log('Error fetching artwork:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Exhibitions Routes
app.get('/make-server-8d422836/exhibitions', async (c) => {
  try {
    const exhibitions = await kv.getByPrefix('exhibition:');
    return c.json({ success: true, data: exhibitions });
  } catch (error) {
    console.log('Error fetching exhibitions:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post('/make-server-8d422836/exhibitions', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken ?? '');
    
    if (!user?.id || authError) {
      return c.json({ success: false, error: 'Unauthorized - Curator access required' }, 401);
    }

    const exhibition = await c.req.json();
    const exhibitionId = `exhibition:${Date.now()}`;
    
    await kv.set(exhibitionId, {
      ...exhibition,
      id: exhibitionId,
      curatorId: user.id,
      createdAt: new Date().toISOString(),
    });

    return c.json({ success: true, data: { id: exhibitionId } });
  } catch (error) {
    console.log('Error creating exhibition:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Sales Routes
app.get('/make-server-8d422836/sales', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken ?? '');
    
    if (!user?.id || authError) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const sales = await kv.getByPrefix('sale:');
    // Filter sales by user (artist or buyer)
    const userSales = sales.filter((sale: any) => 
      sale.artistId === user.id || sale.buyerId === user.id
    );

    return c.json({ success: true, data: userSales });
  } catch (error) {
    console.log('Error fetching sales:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post('/make-server-8d422836/sales', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken ?? '');
    
    if (!user?.id || authError) {
      return c.json({ success: false, error: 'Unauthorized' }, 401);
    }

    const { artworkId, amount, buyerName } = await c.req.json();
    const saleId = `sale:${Date.now()}`;
    
    // Get artwork to update status
    const artwork = await kv.get(artworkId);
    if (!artwork) {
      return c.json({ success: false, error: 'Artwork not found' }, 404);
    }

    // Create sale record
    await kv.set(saleId, {
      id: saleId,
      artworkId,
      buyerId: user.id,
      buyerName,
      artistId: artwork.artistId,
      amount,
      date: new Date().toISOString(),
      status: 'pending',
    });

    // Update artwork status
    await kv.set(artworkId, {
      ...artwork,
      status: 'sold',
    });

    return c.json({ success: true, data: { id: saleId } });
  } catch (error) {
    console.log('Error creating sale:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// User Signup
app.post('/make-server-8d422836/signup', async (c) => {
  try {
    const { email, password, name, role } = await c.req.json();
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true,
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ success: false, error: error.message }, 400);
    }

    return c.json({ success: true, data: { userId: data.user.id } });
  } catch (error) {
    console.log('Error during signup:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Health check
app.get('/make-server-8d422836/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);
