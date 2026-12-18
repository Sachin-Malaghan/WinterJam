// Don't Wake the Snow | deterministic simulation. No OS, heap, or libc
// dependency. Float data at the JS boundary keeps the same ABI for WebAssembly
// and wasm2js.
using u32 = unsigned;
#define API extern "C" __attribute__((visibility("default")))
enum Index {
  X,
  Z,
  Yaw,
  Travel,
  Speed,
  Phase,
  Wake,
  Pack,
  Bank,
  Hearts,
  Dash,
  Jump,
  Strike,
  Time,
  Near,
  Active,
  GX,
  GZ,
  Threat,
  Chasing,
  Invincible,
  Find,
  Last,
  Mask,
  Count,
  Delay,
  Event,
  First,
  StageTime,
  Chill,
  Stamina,
  TargetX,
  TargetZ,
  Streak,
  Region,
  Grow,
  PX,
  PZ,
  PYaw,
  Timer,
  Seq,
  Carry,
  Slide,
  LastGold,
  Upgrade,
  Power,
  Attempts,
  Total
};
enum Mode { RESCUE, BELL, ESCAPE, ROAM, FINAL, WIN, LOST, OFFER, VAULT };
enum Item {
  PENGUIN,
  GOLD_BELL,
  CROWN,
  POTION,
  OPAL,
  KEY,
  CURSE,
  MITTEN,
  STAR,
  FROST,
  MIMIC
};
enum Cue {
  NONE,
  DIG,
  REVEAL,
  RUN,
  HURT,
  CAMP,
  CLEAR,
  LOSE,
  LEAP,
  DASH,
  LOCKED,
  SAFE,
  TOOFAR,
  STORM
};
struct V {
  float x, z;
};
struct Cache {
  float x, z, type, done, area;
};
struct Ball {
  float x, z, active;
};
static float f[Total];
static Cache piles[25];
static Ball balls[5];
static int n;
static float sq(float a) { return a * a; }
static float dist(float x, float z) { return __builtin_sqrtf(x * x + z * z); }
static float min(float a, float b) { return a < b ? a : b; }
static float max(float a, float b) { return a > b ? a : b; }
static float clamp(float a, float l, float h) { return max(l, min(a, h)); }
static float absf(float a) { return a < 0 ? -a : a; }
static unsigned seed;
static float rnd() {
  seed = seed * 1664525u + 1013904223u;
  return float(seed >> 9) / 8388608.f;
}
static float turn(float x, float z) {
  // atan2 approximation, maximum error 0.005 radians
  float a = absf(x), b = absf(z), r = min(a, b) / max(.0001f, max(a, b));
  float v = r * (.995f - .288f * r * r + .078f * r * r * r * r);
  if (a > b)
    v = 1.5707963f - v;
  if (z < 0)
    v = 3.141593f - v;
  return x < 0 ? -v : v;
}
static void yaw(float goal, float dt) {
  float a = goal - f[Yaw];
  if (a > 3.14159f)
    a -= 6.283185f;
  if (a < -3.14159f)
    a += 6.283185f;
  f[Yaw] += clamp(a, -dt * 13, dt * 13);
  if (f[Yaw] > 3.141593f)
    f[Yaw] -= 6.283185f;
  if (f[Yaw] < -3.141593f)
    f[Yaw] += 6.283185f;
}
static void emit(int id) {
  f[Event] = id;
  f[Seq]++;
}
static void cache(float x, float z, int what, int district) {
  piles[n++] = {x, z, (float)what, 0, (float)district};
}
static float vx, vz;
static V track[128];
static int tip;
static void initTrack() {
  for (auto &p : track)
    p = {f[X], f[Z]};
  tip = 0;
  f[PX] = f[X] - .78f;
  f[PZ] = f[Z] + .35f;
}
API float *data() { return f; }
API Cache *caches() { return piles; }
API Ball *hazards() { return balls; }
API int size() { return n; }
API void start(unsigned s, int checkpoint, int gold, int skin) {
  for (int i = 0; i < Total; i++)
    f[i] = 0;
  seed = s;
  n = 0;
  vx = vz = 0;
  f[X] = checkpoint ? 3.2f : -5.2f;
  f[Z] = checkpoint ? 15.6f : 1.27f;
  f[Yaw] = .68f;
  f[Near] = f[Active] = f[Last] = -1;
  f[Hearts] = 3;
  f[Phase] = checkpoint ? ROAM : RESCUE;
  f[Carry] = checkpoint;
  f[Bank] = checkpoint ? gold : 0;
  f[Upgrade] = skin;
  cache(-3.8f, 2.66f, PENGUIN, 0);
  cache(2.6f, 3.48f, GOLD_BELL, 0);
  if (checkpoint) {
    piles[0].done = piles[1].done = 1;
    f[Count] = 2;
  }
  // Each district grants its seal on the first discovery. Extras are optional.
  const V spots[] = {{-3.07f, 25.02f}, {4.32f, 23.44f},  {.25f, 28.06f},
                     {-5.51f, 31.22f}, {3.92f, 34.33f},  {-4.06f, 40.2f},
                     {2.05f, 42.34f},  {-.82f, 47.12f},  {5.35f, 48.67f},
                     {-4.48f, 50.16f}, {-1.48f, 57.64f}, {4.65f, 56.84f},
                     {-5.17f, 61.8f},  {.75f, 62.24f},   {-3.31f, 66.07f}};
  const int items[] = {CROWN, POTION, OPAL, MITTEN, FROST, STAR};
  for (int i = 0; i < 15; i++) {
    int zone = i / 5 + 1, kind = items[int(rnd() * 6)];
    if (i % 5 == 0)
      kind = zone == 1 ? CROWN : zone == 2 ? OPAL : KEY;
    if (i % 5 == 2)
      kind = POTION;
    cache(spots[i].x + (rnd() - .5f) * .89f, spots[i].z + (rnd() - .5f) * .77f,
          kind, zone);
  }
  // One unmarked sleeper per district, always away from its first pair of
  // caches.
  for (int j = 0; j < 3; j++)
    piles[5 * j + 4 + (int)(rnd() * 3)].type = MIMIC;
  cache(4.3f, 69.05f, CURSE, 4);
  for (auto &b : balls)
    b = {0, 0, 0};
  f[GX] = 4.63f;
  f[GZ] = 0;
  initTrack();
}
static bool blocked(float x, float z) {
  if (z < -2.3f || z > 84.56f || absf(x) > 8.05f)
    return true;
  if ((f[Phase] < ESCAPE && z > 6.27f) || (f[Phase] == ESCAPE && z > 17.15f))
    return true;
  if (f[Phase] == ROAM && (z < 12.36f || z > 71.63f))
    return true;
  if (z < 6.35f)
    return x < -7.35f || x > 7.53f;
  if (z < 12.06f)
    return absf(x - 1.8f) > 1.057f;
  if (z < 18.3f && ((x < -4.12f && z > 14.2f) || (x > 6.33f && z > 15.27f)))
    return true;
  if (z > 73.63f && z < 77.8f && absf(x) > 5.63f)
    return true;
  if (z > 19.57f && z < 21.36f && x > 4.94f)
    return true;
  if (sq(x) + sq(z - 76.3f) < 7.f)
    return true;
  return false;
}
static void danger(bool last) {
  f[Grow] = 0;
  f[Chasing] = 1;
  f[Threat] = last ? 50 : 10.2f;
  if (f[Phase] == ESCAPE) {
    f[GX] = 4.63f;
    f[GZ] = -.42f;
  } else {
    f[GX] = clamp(f[X] + (f[X] > 0 ? -3.77f : 3.77f), -7, 7);
    f[GZ] = f[Z] - 3.51f;
  }
  f[Invincible] = 2.1f;
  emit(RUN);
}
static void finish() {
  // Taking the time to uncover every surprise before opening the vault pays
  // off.
  if (f[Count] == n)
    f[Pack] += 1000;
  f[Bank] += f[Pack];
  f[Pack] = 0;
  f[Phase] = WIN;
  f[Chasing] = 0;
  f[Delay] = 0;
  emit(CLEAR);
}
API void choose(int yes) {
  if (f[Phase] == OFFER) {
    f[Phase] = ESCAPE;
    f[Delay] = 0;
    if (yes) {
      f[Pack] += 500;
      f[Wake] = 100;
      danger(true);
    } else {
      emit(SAFE);
    }
  } else if (f[Phase] == VAULT) {
    if (yes) {
      f[Pack] += 1000;
      f[Wake] = 100;
      f[Phase] = FINAL;
      danger(true);
    } else
      finish();
  }
}
static void reveal() {
  int i = (int)f[Active];
  Cache &p = piles[i];
  p.done = 1;
  f[Last] = i;
  f[Find] = 2.1f;
  f[Count]++;
  f[LastGold] = 0;
  int type = (int)p.type;
  if (p.area == 0)
    f[Wake] += 32;
  else
    f[Wake] = min(100, f[Wake] + (f[Chill] > 0 ? 6 : 16));
  if (f[Chill] > 0)
    f[Chill]--;
  int gold = 0;
  switch (type) {
  case PENGUIN:
    f[Phase] = BELL;
    f[Carry] = 1;
    gold = 100;
    break;
  case GOLD_BELL:
    f[Phase] = OFFER;
    break;
  case CROWN:
    gold = 250;
    break;
  case POTION:
    f[Wake] = max(0, f[Wake] - 44);
    gold = 65;
    break;
  case OPAL:
    gold = 300;
    break;
  case KEY:
    gold = 200;
    break;
  case MITTEN:
    gold = 125;
    f[Chill] = 2;
    f[Hearts] = min(3, f[Hearts] + 1);
    break;
  case STAR:
    gold = 400;
    break;
  case FROST:
    gold = 160;
    f[Wake] = min(100, f[Wake] + 17);
    break;
  case MIMIC:
    gold = 450;
    f[Wake] = 100;
    break;
  case CURSE:
    f[Phase] = VAULT;
    break;
  }
  if (p.area >= 1 && p.area <= 3)
    f[Mask] = (int)f[Mask] | (1 << ((int)p.area - 1));
  f[Pack] += gold;
  f[LastGold] = gold;
  emit(REVEAL);
  if (f[Phase] == ROAM && f[Wake] >= 100 && !f[Chasing])
    danger(false);
}
static void hurt(float ax, float az) {
  if (f[Invincible] > 0 || f[Jump] > .095f || f[Dash] > 0)
    return;
  f[Hearts]--;
  f[Invincible] = 1.84f;
  f[GX] -= ax * 2.31f;
  f[GZ] -= az * 2.31f;
  if (f[Hearts] <= 0) {
    f[Phase] = LOST;
    emit(LOSE);
  } else
    emit(HURT);
}
static void scan() {
  f[Near] = -1;
  float d = 2.37f;
  for (int i = 0; i < n; i++) {
    Cache p = piles[i];
    if (p.done)
      continue;
    if (f[Phase] == RESCUE && i != 0)
      continue;
    if (f[Phase] == BELL && i != 1)
      continue;
    if (f[Phase] != ROAM && i > 1)
      continue;
    float a = dist(f[X] - p.x, f[Z] - p.z);
    if (a < d) {
      f[Near] = i;
      d = a;
    }
  }
}
API void step(float dt, float ix, float iz, int buttons) {
  int mode = (int)f[Phase];
  if (mode >= WIN)
    return;
  dt = clamp(dt, 0, .035f);
  f[Time] += dt;
  f[StageTime] += dt;

  f[Jump] = max(0, f[Jump] - dt);
  f[Dash] = max(0, f[Dash] - dt);
  f[Stamina] = max(0, f[Stamina] - dt);
  f[Invincible] = max(0, f[Invincible] - dt);
  f[Find] = max(0, f[Find] - dt);
  f[Delay] = max(0, f[Delay] - dt);
  scan();
  float l = dist(ix, iz);
  if (l > 1) {
    ix /= l;
    iz /= l;
  }
  if ((buttons & 2) && !f[Stamina] && !f[Strike]) {
    f[Dash] = .255f;
    f[Stamina] = 2.17f;
    emit(DASH);
  }
  if ((buttons & 4) && !f[Jump] && !f[Strike]) {
    f[Jump] = .689f;
    emit(LEAP);
  }
  if ((buttons & 1) && !f[Strike] && !f[Jump]) {
    int i = (int)f[Near];
    if (i < 0) {
      emit(TOOFAR);
    } else if (piles[i].type == CURSE && (int)f[Mask] != 7) {
      emit(LOCKED);
    } else {
      f[Strike] = .64f;
      f[Active] = i;
      f[Speed] = 0;
      emit(DIG);
    }
  }
  if (f[Strike] > 0) {
    Cache &p = piles[(int)f[Active]];
    // Step to the side when a dig starts right on top of the find.
    // Leave the item and the explorer's face visible during the reveal.
    float gap = p.x - f[X], side = (gap >= 0 ? 1.f : -1.f);
    if (absf(gap) < 1.53f && absf(p.z - f[Z]) < 1.58f) {
      float adjusted = f[X] - side * min(1.53f - absf(gap), dt * 5.6f);
      if (!blocked(adjusted, f[Z]))
        f[X] = adjusted;
    }
    yaw(turn(p.x - f[X], p.z - f[Z]), dt);
    f[Strike] = max(0, f[Strike] - dt);
    if (f[Strike] <= .319f && !p.done)
      reveal();
    vx = vz = 0;
    if (f[Phase] >= WIN)
      return;
  } else {
    bool ice = sq(f[X] * .896f) + sq((f[Z] - 45) * 1.17f) < 67;
    float k = min(1, dt * (ice ? 5.3f : 19));
    float speed = f[Dash] > 0 ? 11.55f : 5.25f;
    vx += (ix * speed - vx) * k;
    vz += (iz * speed - vz) * k;
    float x = f[X], z = f[Z], nx = x + vx * dt, nz = z + vz * dt;
    // Let the edge of the bridge guide a slightly off-centre approach.
    if (mode == ESCAPE && z > 5.63f && z < 7 && iz > .3f && absf(ix) < .4f &&
        absf(x - 1.8f) < 2.1f)
      nx += (1.8f - nx) * min(1, dt * 7);
    if (!blocked(nx, z))
      f[X] = nx;
    if (!blocked(f[X], nz))
      f[Z] = nz;
    float moved = dist(f[X] - x, f[Z] - z);
    f[Travel] += moved;
    f[Speed] = moved / max(dt, .0001f);
    if (l > .12f)
      yaw(turn(ix, iz), dt);
    if (dist(f[X] - track[tip].x, f[Z] - track[tip].z) > .128f) {
      tip = (tip + 1) & 127;
      track[tip] = {f[X], f[Z]};
    }
  }
  auto pip = track[(tip + 119) & 127];
  float dx = pip.x - f[PX], dz = pip.z - f[PZ];
  float sep = dist(f[X] - f[PX], f[Z] - f[PZ]);
  if (f[Speed] < .1f && (f[Z] < 6.25f || f[Z] > 12.1f)) {
    float side = f[X] < 0 ? 1 : -1;
    if (f[Phase] == BELL)
      side = -1;
    dx = f[X] + side * 1.25f - f[PX];
    dz = f[Z] + .46f - f[PZ];
    f[PX] += dx * min(1, dt * 5);
    f[PZ] += dz * min(1, dt * 5);
    f[PYaw] *= 1 - dt * 6;
  } else if (dist(dx, dz) > .04f && sep > .89f) {
    f[PX] += dx * min(1, dt * 13);
    f[PZ] += dz * min(1, dt * 13);
    f[PYaw] = turn(dx, dz) * .78f;
  }
  if (f[Chasing]) {
    f[Grow] = min(1, f[Grow] + dt * .823f);
    f[Threat] -= dt;
    if (f[Grow] >= 1) {
      float x = f[X] - f[GX], z = f[Z] - f[GZ], d = max(.01f, dist(x, z));
      float speed = mode == FINAL ? 4.38f : mode == ROAM ? 3.68f : 3.65f;
      f[GX] += x / d * dt * speed;
      f[GZ] += z / d * dt * speed;
      if (d < 1.595f)
        hurt(x / d, z / d);
    }
    if (f[Threat] <= 0 && mode == ROAM) {
      f[Chasing] = 0;
      f[Wake] = 31;
      emit(SAFE);
    }
  }
  if (f[Phase] == LOST)
    return;
  const float rows[] = {28.3f, 41.52f, 48.63f, 60.8f, 73.2f};
  for (int j = 0; j < 5; j++) {
    float q = f[Time] + j * 2.5f;
    float duration = 5.8f - .325f * j;
    float u = q / duration - (int)(q / duration);
    float x = (j % 2 ? -1 : 1) * (u * 24 - 12);
    balls[j] = {x, rows[j], 1};
    if (dist(f[X] - x, f[Z] - rows[j]) < .925f)
      hurt(0, 0);
  }
  if (f[Phase] == LOST)
    return;
  if (mode == ESCAPE && f[Z] > 14.44f &&
      dist(f[X] - 4.29f, f[Z] - 15.5f) < 2.09f) {
    f[Phase] = ROAM;
    f[Chasing] = 0;
    f[Wake] = 0;
    f[Bank] += f[Pack];
    f[Pack] = 0;
    f[Hearts] = 3;
    f[StageTime] = 0;
    emit(CAMP);
  }
  if (mode == FINAL && f[Z] > 78.41f && absf(f[X]) < 4.41f)
    finish();
  f[Region] = f[Z] < 12 ? 0 : f[Z] < 37 ? 1 : f[Z] < 53 ? 2 : f[Z] < 72 ? 3 : 4;
  scan();
}
