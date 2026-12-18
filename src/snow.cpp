// Don't Wake the Snow • Lantern Square. All streets exist on one continuous,
// wrapping map. Only scenery has a collision footprint. The ghost ignores it.
#define API extern "C" __attribute__((visibility("default")))
enum Index {
  X,
  Z,
  Yaw,
  Travel,
  Speed,
  Escapes,
  Pack,
  Bank,
  Dash,
  Jump,
  Strike,
  Time,
  Near,
  Active,
  GX,
  GZ,
  Chasing,
  Invincible,
  Find,
  Last,
  Count,
  Event,
  Stamina,
  Grow,
  PX,
  PZ,
  PYaw,
  Seq,
  LastGold,
  Shield,
  Power,
  Cheer,
  Collections,
  Home,
  Distance,
  Hits,
  Bonus,
  Total
};
enum Item {
  BELL = 1,
  CROWN,
  POTION,
  OPAL,
  KEY,
  CHEST,
  MITTEN,
  STAR,
  FROST,
  GHOST
};
enum Cue {
  NONE,
  DIG,
  REVEAL,
  WAKE,
  HIT,
  SAFE,
  FESTIVAL,
  DECOY,
  LEAP,
  DASH,
  WARD,
  DEPOSIT,
  TOOFAR
};
struct Cache {
  float x, z, type, cooldown;
};
struct Lot {
  float x, z, style, radius, angle, scale;
};
static constexpr float City = 120, Radius = 4.15f;
static constexpr int N = 144;
static Cache piles[N];
static Lot lots[N];
static int n, nlots;
static float f[Total], vx, vz;
static int quiet;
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
static float wrap(float v) {
  return v - City * __builtin_floorf(v / City + .5f);
}
static void lot(float x, float z, int kind, float radius, float angle,
                float scale) {
  lots[nlots++] = {x, z, (float)kind, radius * scale, angle, scale};
}
static void blocks() {
  nlots = 0;
  unsigned saved = seed;
  seed = 89314;
  // Four open lots around the square and a skating pond to the northeast.
  for (int j = -6; j < 6; j++)
    for (int i = -6; i < 6; i++) {
      float x = i * 10 + 5, z = j * 10 + 5;
      if (absf(x) < 6 && absf(z) < 6)
        continue;
      if (dist(x - 25, z + 25) < 10.1f)
        continue;
      int kind = int(rnd() * 10);
      if (x < -20 && z > 0 && kind < 5)
        kind = 7;
      if (x > 16 && z > 10 && kind < 5)
        kind = 5;
      if (kind == 9)
        kind = 0;
      if (z == -5 && x == 15)
        kind = 8;
      if (z == -5 && x == -15)
        kind = 1;
      if (z == 5 && x == 15)
        kind = 5;
      float radius = kind < 5    ? 1.99f
                     : kind == 5 ? 1.55f
                     : kind == 6 ? .93f
                     : kind == 7 ? 1.2f
                                 : 1.65f;
      lot(x, z, kind, radius, (rnd() - .5f) * 1.4f, .92f + rnd() * .26f);
    }
  lot(0, -5.85f, 9, 1.38f, 0, 1);
  seed = saved;
}
static int roll() {
  const int table[] = {BELL,   CROWN, POTION, OPAL, KEY,   CHEST,
                       MITTEN, STAR,  FROST,  OPAL, CROWN, KEY};
  return rnd() < .208f ? GHOST : table[(int)(rnd() * 12)];
}
static void scatter() {
  n = 0;
  for (int j = -6; j < 6; j++)
    for (int i = -6; i < 6; i++) {
      if (!i && !j)
        continue;
      float x = 10 * i + (rnd() - .5f) * 3.45f,
            z = 10 * j + (rnd() - .5f) * 3.45f;
      if (!i && absf(z) < 12) {
        x = j > 0 ? 1.5f : -2.6f;
        z = j > 0 ? 8.4f : -10.6f;
      }
      if (!j && absf(x) < 12)
        x = i > 0 ? 8.6f : -8.6f;
      piles[n++] = {x, z, (float)roll(), 0};
    }
  // One haunted mound somewhere around the square, reshuffled on each return.
  int ring[4], idx = 0;
  for (int i = 0; i < n; i++) {
    auto &p = piles[i];
    if (dist(p.x, p.z) < 11.5f) {
      ring[idx++] = i;
      if (p.type == GHOST)
        p.type = STAR;
    }
  }
  if (idx)
    piles[ring[(int)(rnd() * idx)]].type = GHOST;
  quiet = 0;
}
API float *data() { return f; }
API int size() { return n; }
API Cache *caches() { return piles; }
API Lot *buildings() { return lots; }
API int buildingCount() { return nlots; }
API float span() { return City; }
API float radius() { return Radius; }
API void start(unsigned s, int gold, int rescued, int book) {
  for (int i = 0; i < Total; i++)
    f[i] = 0;
  seed = s;
  blocks();
  scatter();
  vx = vz = 0;
  f[Bank] = gold;
  f[Escapes] = rescued;
  f[Collections] = book;
  f[Home] = 1;
  f[Yaw] = .24f;
  f[PX] = -1.24f;
  f[PZ] = .56f;
  f[Near] = f[Active] = f[Last] = -1;
}
static void scan() {
  f[Near] = -1;
  float d = 2.49f;
  for (int i = 0; i < n; i++) {
    auto &p = piles[i];
    if (p.cooldown > 0)
      continue;
    float dx = wrap(p.x - f[X]), dz = wrap(p.z - f[Z]);
    if (absf(dx) > d || absf(dz) > d)
      continue;
    float len = dist(dx, dz);
    if (len < d) {
      d = len;
      f[Near] = i;
    }
  }
}
static void wake(int i) {
  auto &p = piles[i];
  p.cooldown = 22;
  f[Last] = i;
  f[LastGold] = f[Find] = 0;
  f[GX] = f[X] + wrap(p.x - f[X]);
  f[GZ] = f[Z] + wrap(p.z - f[Z]);
  f[Chasing] = 1;
  f[Grow] = 0;
  f[Invincible] = 1.64f;
  f[Hits] = 0;
  emit(WAKE);
}
static void reveal(int i) {
  auto &p = piles[i];
  // Bad-luck protection: a long streak of loot always leads to a ghost.
  if (!f[Chasing] && (p.type == GHOST || quiet >= 5)) {
    p.type = GHOST;
    wake(i);
    return;
  }
  if (p.type == GHOST)
    p.type = CHEST;
  quiet++;
  const int values[] = {0, 90, 250, 70, 160, 120, 300, 100, 450, 140};
  int type = (int)p.type;
  f[Last] = i;
  f[Find] = 2.1f;
  f[Count]++;
  p.cooldown = 23 + 12 * rnd();
  f[LastGold] = values[type] * (f[Chasing] ? 2 : 1);
  f[Pack] += f[LastGold];
  f[Collections] = (int)f[Collections] | (1 << (type - 1));
  if (type == POTION)
    f[Power] = 9;
  if (type == MITTEN)
    f[Shield] = 1;
  if (type == FROST)
    f[Stamina] = 0;
  emit(REVEAL);
}
static void enterSquare() {
  bool chase = f[Chasing];
  f[Bonus] = 0;
  if (chase) {
    f[Escapes]++;
    f[Cheer] = 1.85f;
    f[Chasing] = f[Grow] = 0;
    f[Bonus] = f[Hits] == 0 ? 350 : 150;
    f[Find] = 0;
    f[Last] = f[Active] = -1;
    f[Strike] = 0;
    scatter();
    emit((int)f[Escapes] % 3 == 0 ? FESTIVAL : SAFE);
  } else if (f[Pack] > 0)
    emit(DEPOSIT);
  f[Bank] += f[Pack] + f[Bonus];
  f[Pack] = 0;
}
static void pursue(float dt) {
  f[Grow] = min(1, f[Grow] + dt * 2.12f);
  if (f[Grow] < 1)
    return;
  float dx = wrap(f[X] - f[GX]), dz = wrap(f[Z] - f[GZ]);
  float d = max(.001f, dist(dx, dz)), x = dx / d, z = dz / d;
  // Keep the explorer visible while the ghost materializes or recoils.
  if (f[Invincible] > .26f && d < 2.7f) {
    if (d < .01f) {
      x = 1;
      z = 0;
    }
    float drift = min(2.7f - d, dt * 6);
    f[GX] -= x * drift;
    f[GZ] -= z * drift;
    return;
  }
  // The ghost can pass through walls, sprint when far behind and lunge in
  // bursts.
  float pace = 5.54f + min(.92f, f[Escapes] * .085f);
  if (d > 9)
    pace += min(5, (d - 9) * .7f);
  if (f[Time] - 4 * (int)(f[Time] / 4) > 3.38f)
    pace += 1.65f;
  float advance = min(dt * pace, max(0, d - (f[Invincible] > .26f ? 2.7f : 0)));
  f[GX] += x * advance;
  f[GZ] += z * advance;
  if (d > 1.34f || f[Invincible] > 0 || f[Jump] > .075f || f[Dash] > 0)
    return;
  f[Invincible] = 2.42f;
  if (d < .01f)
    x = 1;
  f[GX] -= x * 5.66f;
  f[GZ] -= z * 5.66f;
  if (f[Shield]) {
    f[Shield] = 0;
    emit(WARD);
    return;
  }
  f[Hits]++;
  int stolen = (int)(f[Pack] * .2f);
  f[Pack] -= stolen;
  f[LastGold] = stolen;
  f[Stamina] = 0;
  emit(HIT);
}
static void move(float dt, float ix, float iz) {
  float dx = wrap(f[X] - 25), dz = wrap(f[Z] + 25);
  bool ice = sq(dx) + sq(1.12f * dz) < 90;
  float k = min(1, dt * (ice ? 5.62f : 20));
  float speed = f[Dash] > 0 ? 15.6f : f[Power] > 0 ? 8.6f : 6.68f;
  vx += (ix * speed - vx) * k;
  vz += (iz * speed - vz) * k;
  float x = f[X] + dt * vx, z = f[Z] + dt * vz;
  // Slide around a cottage or a tree. Streets continue through the map seam.
  for (int j = 0; j < nlots; j++) {
    const auto &l = lots[j];
    float a = wrap(x - l.x), b = wrap(z - l.z);
    if (absf(a) > l.radius || absf(b) > l.radius)
      continue;
    float d = dist(a, b);
    if (d < l.radius && d > .001f) {
      // A head-on approach follows the rounded edge instead of getting stuck.
      float tangent = (-b * vx + a * vz) / d;
      float pace = dist(vx, vz);
      if (absf(tangent) < .6f * pace) {
        float slide =
            (tangent < 0 ? -1.f : 1.f) * (.6f * pace - absf(tangent)) * dt / d;
        x -= b * slide;
        z += a * slide;
      }
      float push = (l.radius - d) / d;
      x += a * push;
      z += b * push;
    }
  }
  float moved = dist(x - f[X], z - f[Z]);
  f[Travel] += moved;
  f[Speed] = moved / dt;
  f[X] = x;
  f[Z] = z;
  if (absf(ix) + absf(iz) > .075f)
    yaw(turn(ix, iz), dt);
}
API void step(float dt, float ix, float iz, int buttons) {
  dt = clamp(dt, .00001f, .035f);
  f[Time] += dt;
  const int timers[] = {Jump, Dash, Stamina, Invincible, Power, Cheer, Find};
  for (int id : timers)
    f[id] = max(0, f[id] - dt);
  for (int i = 0; i < n; i++) {
    auto &p = piles[i];
    if (p.cooldown <= 0)
      continue;
    p.cooldown -= dt;
    if (p.cooldown <= 0) {
      p.cooldown = 0;
      p.type = (float)roll();
    }
  }
  float l = dist(ix, iz);
  if (l > 1) {
    ix /= l;
    iz /= l;
  }
  if (buttons & 2 && !f[Stamina] && !f[Strike]) {
    f[Dash] = .257f;
    f[Stamina] = 1.82f;
    emit(DASH);
  }
  if (buttons & 4 && !f[Jump] && !f[Strike]) {
    f[Jump] = .689f;
    emit(LEAP);
  }
  if (buttons & 1 && !f[Strike] && !f[Jump]) {
    scan();
    if (f[Near] < 0)
      emit(TOOFAR);
    else {
      f[Strike] = .64f;
      f[Active] = f[Near];
      emit(DIG);
    }
  }
  if (f[Strike]) {
    int i = (int)f[Active];
    auto &p = piles[i];
    yaw(turn(wrap(p.x - f[X]), wrap(p.z - f[Z])), dt);
    f[Strike] = max(0, f[Strike] - dt);
    if (f[Strike] <= .319f && !p.cooldown)
      reveal(i);
    vx = vz = f[Speed] = 0;
  } else
    move(dt, ix, iz);
  // Pip follows at a small lateral offset so the explorer never hides him for
  // long.
  float tx = f[X] + (vx > .1f ? -1.1f : 1.1f) - vx * .105f,
        tz = f[Z] + .31f - vz * .185f;
  f[PX] += (tx - f[PX]) * min(1, dt * 9);
  f[PZ] += (tz - f[PZ]) * min(1, dt * 9);
  f[PYaw] = f[Speed] > .36f ? f[Yaw] : -.3f;
  float d = dist(wrap(f[X]), wrap(f[Z]));
  f[Distance] = max(0, d - Radius);
  if (d <= Radius && !f[Home])
    enterSquare();
  f[Home] = d <= Radius;
  scan();
  // A close brush can rouse the hidden ghost even without pressing Dig.
  if (!f[Home] && !f[Chasing] && !f[Strike] && !f[Jump] && f[Speed] > .15f &&
      f[Near] >= 0) {
    int i = (int)f[Near];
    auto &p = piles[i];
    if (p.type == GHOST && dist(wrap(f[X] - p.x), wrap(f[Z] - p.z)) < .94f) {
      wake(i);
      scan();
    }
  }
  if (f[Chasing])
    pursue(dt);
}
