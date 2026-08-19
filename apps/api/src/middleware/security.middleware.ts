import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class SecurityMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // NOTE: CORS is handled by app.enableCors() in main.ts - do NOT set CORS headers here to avoid duplicates

    // Security Headers
    res.header('X-Content-Type-Options', 'nosniff'); // Prevent MIME type sniffing
    res.header('X-Frame-Options', 'DENY'); // Prevent clickjacking
    res.header('X-XSS-Protection', '1; mode=block'); // Enable XSS protection
    res.header('Strict-Transport-Security', 'max-age=31536000; includeSubDomains'); // HTTPS only
    res.header('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'"); // CSP
    res.header('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.header('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');

    next();
  }
}

