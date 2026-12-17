import type { NextFunction, Response } from 'express';
import { supabaseAdmin } from '../config/supabase.js';
import type { AuthenticatedRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';

export async function requireAuth(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      throw new AppError('Missing or invalid Authorization header', 401, 'UNAUTHORIZED');
    }

    const token = header.slice(7).trim();
    if (!token) {
      throw new AppError('Empty bearer token', 401, 'UNAUTHORIZED');
    }

    if (!supabaseAdmin) {
      throw new AppError(
        'Supabase is not configured on the server. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.',
        503,
        'SUPABASE_NOT_CONFIGURED'
      );
    }

    const { data, error } = await supabaseAdmin.auth.getUser(token);
    if (error || !data.user) {
      throw new AppError('Invalid or expired JWT token', 401, 'INVALID_TOKEN');
    }

    req.user = {
      id: data.user.id,
      email: data.user.email ?? '',
      role: data.user.role,
    };
    next();
  } catch (err) {
    next(err);
  }
}
