// 卡卡查克 · 云存档同步 Worker
// 用"昵称 + 密码"注册登录，登录后拿 token，用 token 读写自己的存档
//
// 接口：
//   POST /register  {name, password}        → 注册
//   POST /login     {name, password}        → 登录，返回 token
//   GET  /me         Header: Authorization  → 当前账号信息
//   GET  /load       Header: Authorization  → 读取自己的存档
//   POST /save       Header: Authorization  {data, updated_at} → 写入存档
//   GET  /health                            → 健康检查

const TOKEN_TTL_MS = 30 * 24 * 3600 * 1000;   // token 有效期 30 天
const MAX_SIZE = 400 * 1024;                  // 存档上限 400KB

function cors(env) {
    return {
        'Access-Control-Allow-Origin': (env && env.ALLOWED_ORIGIN) || '*',
        'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type,Authorization',
        'Access-Control-Max-Age': '86400'
    };
}
function json(obj, status, env) {
    return new Response(JSON.stringify(obj), {
        status: status || 200,
        headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cors(env))
    });
}

// ---------- 加密工具 ----------
const enc = new TextEncoder();

function toHex(buf) {
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function randomHex(bytes) {
    const a = new Uint8Array(bytes);
    crypto.getRandomValues(a);
    return toHex(a);
}
async function sha256(text) {
    const buf = await crypto.subtle.digest('SHA-256', enc.encode(text));
    return toHex(buf);
}
// PBKDF2 加盐哈希（10 万次迭代，比单纯 sha256 安全得多）
async function hashPassword(password, salt) {
    const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt: enc.encode(salt), iterations: 100000, hash: 'SHA-256' },
        key, 256
    );
    return toHex(bits);
}

// ---------- 鉴权 ----------
function getToken(req) {
    const h = req.headers.get('Authorization') || '';
    const m = /^Bearer\s+(.+)$/i.exec(h);
    return m ? m[1].trim() : '';
}
async function authUser(req, env) {
    const token = getToken(req);
    if (!token) return null;
    const tokenHash = await sha256(token);
    const row = await env.DB
        .prepare('SELECT u.id, u.name, u.created_at, t.expires_at FROM sessions t JOIN users u ON u.id = t.user_id WHERE t.token_hash = ?')
        .bind(tokenHash).first();
    if (!row) return null;
    if (Number(row.expires_at) < Date.now()) {
        await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(tokenHash).run();
        return null;
    }
    return row;
}

// ---------- 校验 ----------
const NAME_RE = /^[\u4e00-\u9fa5A-Za-z0-9_-]{2,16}$/;
function checkName(name) {
    if (!NAME_RE.test(name)) return '昵称需 2~16 位，只能用中文、字母、数字、下划线或短横线';
    return '';
}
function checkPassword(pw) {
    if (typeof pw !== 'string' || pw.length < 6 || pw.length > 64) return '密码长度需 6~64 位';
    return '';
}

export default {
    async fetch(request, env) {
        if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(env) });

        const url = new URL(request.url);
        const path = url.pathname.replace(/\/+$/, '') || '/';

        if (path === '/health') return json({ ok: true, service: 'kaka-sync' }, 200, env);

        // ===== 注册 =====
        if (request.method === 'POST' && path === '/register') {
            let body;
            try { body = await request.json(); } catch { return json({ error: '请求体不是合法 JSON' }, 400, env); }
            const name = String(body.name || '').trim();
            const password = String(body.password || '');
            const err = checkName(name) || checkPassword(password);
            if (err) return json({ error: err }, 400, env);

            const exists = await env.DB.prepare('SELECT id FROM users WHERE name = ?').bind(name).first();
            if (exists) return json({ error: '这个昵称已经被占用了' }, 409, env);

            const salt = randomHex(16);
            const pwHash = await hashPassword(password, salt);
            await env.DB.prepare(
                'INSERT INTO users (name, pw_hash, salt, created_at) VALUES (?, ?, ?, ?)'
            ).bind(name, pwHash, salt, Date.now()).run();

            const user = await env.DB.prepare('SELECT id, name FROM users WHERE name = ?').bind(name).first();
            const token = await createSession(user.id, env);
            return json({ ok: true, token, name: user.name }, 200, env);
        }

        // ===== 登录 =====
        if (request.method === 'POST' && path === '/login') {
            let body;
            try { body = await request.json(); } catch { return json({ error: '请求体不是合法 JSON' }, 400, env); }
            const name = String(body.name || '').trim();
            const password = String(body.password || '');
            const user = await env.DB.prepare('SELECT id, name, pw_hash, salt FROM users WHERE name = ?').bind(name).first();
            if (!user) return json({ error: '昵称或密码不对' }, 401, env);
            const pwHash = await hashPassword(password, user.salt);
            if (pwHash !== user.pw_hash) return json({ error: '昵称或密码不对' }, 401, env);
            const token = await createSession(user.id, env);
            return json({ ok: true, token, name: user.name }, 200, env);
        }

        // ===== 当前账号 =====
        if (request.method === 'GET' && path === '/me') {
            const u = await authUser(request, env);
            if (!u) return json({ error: '未登录或登录已过期' }, 401, env);
            return json({ ok: true, name: u.name, created_at: u.created_at }, 200, env);
        }

        // ===== 读取存档 =====
        if (request.method === 'GET' && path === '/load') {
            const u = await authUser(request, env);
            if (!u) return json({ error: '未登录或登录已过期' }, 401, env);
            const row = await env.DB.prepare('SELECT data, updated_at FROM saves WHERE user_id = ?').bind(u.id).first();
            if (!row) return json({ found: false }, 200, env);
            return json({ found: true, data: JSON.parse(row.data), updated_at: Number(row.updated_at) }, 200, env);
        }

        // ===== 写入存档 =====
        if (request.method === 'POST' && path === '/save') {
            const u = await authUser(request, env);
            if (!u) return json({ error: '未登录或登录已过期' }, 401, env);
            let body;
            try { body = await request.json(); } catch { return json({ error: '请求体不是合法 JSON' }, 400, env); }
            if (!body.data || typeof body.data !== 'object') return json({ error: '缺少 data' }, 400, env);
            const ts = Number(body.updated_at) || Date.now();
            let text;
            try { text = JSON.stringify(body.data); } catch { return json({ error: '存档无法序列化' }, 400, env); }
            if (text.length > MAX_SIZE) return json({ error: '存档太大（上限 400KB）' }, 413, env);

            const cur = await env.DB.prepare('SELECT updated_at FROM saves WHERE user_id = ?').bind(u.id).first();
            if (cur && Number(cur.updated_at) > ts && !body.force) {
                return json({ conflict: true, remote_updated_at: Number(cur.updated_at) }, 409, env);
            }
            await env.DB.prepare(
                'INSERT INTO saves (user_id, data, updated_at) VALUES (?, ?, ?) ' +
                'ON CONFLICT(user_id) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at'
            ).bind(u.id, text, ts).run();
            return json({ ok: true, updated_at: ts }, 200, env);
        }

        return json({ error: 'not found' }, 404, env);
    }
};

async function createSession(userId, env) {
    const token = randomHex(32);
    const tokenHash = await sha256(token);
    await env.DB.prepare(
        'INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)'
    ).bind(tokenHash, userId, Date.now() + TOKEN_TTL_MS).run();
    return token;
}
