import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { PatientsModule } from './patients/patients.module';
import { TasksModule } from './tasks/tasks.module';
import { UsersModule } from './users/users.module';

const imports = [
  ConfigModule.forRoot({
    isGlobal: true,
  }),
  TypeOrmModule.forRoot({
    type: 'sqlite',
    database: 'medical-dashboard.db',
    entities: [__dirname + '/**/*.entity{.ts,.js}'],
    synchronize: true,
  }),
  PatientsModule,
  TasksModule,
  UsersModule,
];

if (process.env.NODE_ENV !== 'production') {
  imports.push(
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', '..', 'frontend', 'dist'),
      exclude: ['/api/**'],
    }),
  );
}

@Module({
  imports,
})
export class AppModule {}
