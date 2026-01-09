import { Controller, Post, Body, Request, UseGuards, UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../auth/auth.service';
import type { RegisterDto } from '../auth/dto/register.dto';
import type { LoginDto } from '../auth/dto/login.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // ⚠️ Si no tienes register en AuthService, debes comentar o eliminar esta ruta
  @Post('register')
  async register(@Body() dto: RegisterDto) {
    // Si AuthService no tiene register, puedes lanzar error temporal
    throw new UnauthorizedException('Registro no implementado'); 
    // return this.authService.register(dto); // <-- si implementas register en AuthService
  }

  @Post('login')
  async login(@Body() dto: LoginDto) {
    const user = await this.authService.validateUser(dto.username, dto.password); // corregido typo
    if (!user) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }
    return this.authService.login(user);
  }

  @UseGuards(JwtAuthGuard)
  @Post('profile')
  getProfile(@Request() req) {
    return req.user;
  }
}
