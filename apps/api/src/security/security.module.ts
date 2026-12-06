import { Module } from '@nestjs/common';

import { JwtAuthGuard } from './jwt-auth.guard';
import { SessionCookieService } from './session-cookie.service';
import { TokenService } from './token.service';

@Module({
  providers: [TokenService, SessionCookieService, JwtAuthGuard],
  exports: [TokenService, SessionCookieService, JwtAuthGuard],
})
export class SecurityModule {}
