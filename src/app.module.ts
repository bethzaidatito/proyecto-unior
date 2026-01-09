import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './config/typeorm.config';

// IMPORTA AQUÍ TUS MÓDULOS
import { AuthModule } from './auth/auth.module';
import { RolesModule } from './roles/roles.module';
import { UsersModule } from './users/users.module';
import { ClienteModule } from './cliente/cliente.module';
import { PersonaModule } from './persona/persona.module';
import { EmpleadoModule } from './empleado/empleado.module';
import { ProveedoresModule } from './proveedores/proveedores.module';
import { AsignacionModule } from './asignacion/asignacion.module';
import { MaquinariaModule } from './maquinaria/maquinaria.module';
import { EquiposModule } from './equipos/equipos.module';
import { MantenimientoModule } from './mantenimiento/mantenimiento.module';
import { TecnicoModule } from './tecnico/tecnico.module';
// (agregaremos movimientos, alquiler, consumo, etc. cuando lleguemos a ellos)

@Module({
  imports: [
    // Variables de entorno globales
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // DB con TypeORM
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: typeOrmConfig,
      inject: [ConfigService],
    }),

    // Módulos del sistema
    AuthModule,
    RolesModule,
    UsersModule,
    ClienteModule,
    PersonaModule,
    EmpleadoModule,
    ProveedoresModule,
    AsignacionModule,
    MaquinariaModule,
    EquiposModule,
    MantenimientoModule,
    TecnicoModule,
  ],
})
export class AppModule {}
