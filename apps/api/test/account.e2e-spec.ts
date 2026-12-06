import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { AppModule } from '../src/app.module';
import { configureApp } from '../src/bootstrap';

describe('Account and profile (e2e)', () => {
  let app: INestApplication;
  let mayaWorkspaceId = '';

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('creates an account, updates a profile, changes the password, and signs out', async () => {
    const agent = request.agent(app.getHttpServer());

    const registration = await agent
      .post('/api/auth/register')
      .send({
        name: 'Maya Kim',
        email: 'maya@example.com',
        password: 'friendly-pass-phrase',
      })
      .expect(201);

    expect(registration.body.user.email).toBe('maya@example.com');
    expect(registration.body.user.avatarTone).toBe('acid');
    expect(registration.body.accessToken).toEqual(expect.any(String));
    expect(registration.headers['set-cookie']?.[0]).toContain('convox_session=');

    const me = await agent.get('/api/auth/me').expect(200);
    expect(me.body.name).toBe('Maya Kim');

    const spaces = await agent.get('/api/workspaces').expect(200);
    expect(spaces.body).toHaveLength(1);
    expect(spaces.body[0]).toMatchObject({
      name: "Maya's space",
      accessRole: 'owner',
      memberCount: 1,
    });
    mayaWorkspaceId = spaces.body[0].id;

    const members = await agent.get(`/api/workspaces/${mayaWorkspaceId}/members`).expect(200);
    expect(members.body).toHaveLength(1);
    expect(members.body[0]).toMatchObject({ name: 'Maya Kim', accessRole: 'owner' });

    const membership = await agent
      .patch(`/api/workspaces/${mayaWorkspaceId}/members/me`)
      .send({ jobTitle: 'Product designer' })
      .expect(200);
    expect(membership.body.jobTitle).toBe('Product designer');

    const updated = await agent
      .patch('/api/users/me')
      .send({
        headline: 'Product designer',
        bio: 'I help teams turn big ideas into simple, friendly products.',
        location: 'Lisbon, Portugal',
        website: 'https://example.com',
        avatarTone: 'lilac',
      })
      .expect(200);

    expect(updated.body.headline).toBe('Product designer');
    expect(updated.body.avatarTone).toBe('lilac');

    await agent
      .patch('/api/users/me/password')
      .send({
        currentPassword: 'friendly-pass-phrase',
        newPassword: 'a-new-friendly-pass-phrase',
      })
      .expect(200);

    await agent.post('/api/auth/logout').expect(200);
    await agent.get('/api/auth/me').expect(401);

    await agent
      .post('/api/auth/login')
      .send({ email: 'maya@example.com', password: 'a-new-friendly-pass-phrase' })
      .expect(200);
  });

  it('keeps each person’s space private and rejects duplicate or wrong details', async () => {
    const theoAgent = request.agent(app.getHttpServer());

    await theoAgent
      .post('/api/auth/register')
      .send({ name: 'Theo Hart', email: 'theo@example.com', password: 'friendly-pass-phrase' })
      .expect(201);

    await request(app.getHttpServer())
      .post('/api/auth/register')
      .send({ name: 'Theo Again', email: 'theo@example.com', password: 'friendly-pass-phrase' })
      .expect(409);

    await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email: 'theo@example.com', password: 'not-the-right-one' })
      .expect(401);

    const ownSpaces = await theoAgent.get('/api/workspaces').expect(200);
    expect(ownSpaces.body).toHaveLength(1);
    expect(ownSpaces.body[0].id).not.toBe(mayaWorkspaceId);

    await theoAgent.get(`/api/workspaces/${mayaWorkspaceId}`).expect(404);
    await theoAgent.get(`/api/workspaces/${mayaWorkspaceId}/members`).expect(404);
  });
});
