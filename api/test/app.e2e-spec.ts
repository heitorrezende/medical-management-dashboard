import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

describe('End to end tests for dashboard API', () => {
  let app: INestApplication<App>;
  let authToken: string;
  let patientId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          envFilePath: '../.env',
        }),
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          entities: [__dirname + '/../src/**/*.entity{.ts,.js}'],
          synchronize: true,
          dropSchema: true,
        }),
        AppModule,
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ transform: true, whitelist: true }),
    );
    app.enableCors({
      origin: 'http://localhost:5173',
      credentials: true,
    });
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Auth', () => {
    it('should register a new user', () => {
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({
          email: 'test@example.com',
          password: 'password123',
          role: 'therapist',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('access_token');
          expect(res.body).toHaveProperty('user');
          expect(res.body.user.email).toBe('test@example.com');
        });
    });

    it('should login with valid credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'test@example.com',
          password: 'password123',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('access_token');
          expect(res.body).toHaveProperty('user');
          authToken = res.body.access_token;
        });
    });

    it('should reject login with invalid credentials', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'test@example.com',
          password: 'wrongpassword',
        })
        .expect(401);
    });
  });

  describe('Patients', () => {
    it('should create a patient with valid auth', () => {
      return request(app.getHttpServer())
        .post('/patients')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          fullName: 'John Doe',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.fullName).toBe('John Doe');
          patientId = res.body.id;
        });
    });

    it('should reject patient creation without auth', () => {
      return request(app.getHttpServer())
        .post('/patients')
        .send({
          fullName: 'Jane Doe',
        })
        .expect(401);
    });

    it('should get all patients', () => {
      return request(app.getHttpServer())
        .get('/patients')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('data');
          expect(res.body).toHaveProperty('meta');
          expect(Array.isArray(res.body.data)).toBe(true);
          expect(res.body.data.length).toBeGreaterThan(0);
          expect(res.body.meta).toHaveProperty('total');
          expect(res.body.meta).toHaveProperty('page');
          expect(res.body.meta).toHaveProperty('limit');
          expect(res.body.meta).toHaveProperty('totalPages');
        });
    });
  });

  describe('Tasks', () => {
    it('should create a task with valid auth', () => {
      return request(app.getHttpServer())
        .post('/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          patientId: patientId,
          title: 'Complete therapy session',
          description: 'Do therapy session with the patient',
          status: 'pending',
          dueDate: '2025-11-25',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.title).toBe('Complete therapy session');
        });
    });

    it('should reject task creation without auth', () => {
      return request(app.getHttpServer())
        .post('/tasks')
        .send({
          patientId: patientId,
          title: 'Unauthorized task',
          description: 'This should fail',
          status: 'pending',
          dueDate: '2025-11-25',
        })
        .expect(401);
    });

    it('should get all tasks', () => {
      return request(app.getHttpServer())
        .get('/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);
        });
    });
  });

  describe('Validation Errors', () => {
    it('should reject patient creation with XSS content', () => {
      return request(app.getHttpServer())
        .post('/patients')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          fullName: '<script>alert("xss")</script>',
        })
        .expect(400);
    });

    it('should reject task creation with XSS content', () => {
      return request(app.getHttpServer())
        .post('/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          patientId: patientId,
          title: '<img src=x onerror=alert("xss")>',
          description: 'Valid description',
          status: 'pending',
          dueDate: '2025-11-25',
        })
        .expect(400);
    });

    it('should reject invalid email during registration', () => {
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({
          email: 'invalid-email',
          password: 'password123',
          role: 'therapist',
        })
        .expect(400);
    });

    it('should reject task creation with invalid status', () => {
      return request(app.getHttpServer())
        .post('/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          patientId: patientId,
          title: 'Valid title',
          description: 'Valid description',
          status: 'invalid_status',
          dueDate: '2025-11-25',
        })
        .expect(400);
    });

    it('should reject task creation with missing required fields', () => {
      return request(app.getHttpServer())
        .post('/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          patientId: patientId,
          description: 'Valid description',
          status: 'pending',
          dueDate: '2025-11-25',
        })
        .expect(400);
    });
  });
});
