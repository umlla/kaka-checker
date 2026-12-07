-- 卡卡查克 · 云存档表结构（账号版）
-- 用法二选一：
--   A. 网页控制台：D1 数据库 → Console → 粘贴本文件内容 → 执行
--   B. 命令行：wrangler d1 execute kaka-save --remote --file=./schema.sql

-- 用户表：昵称唯一，密码只存 PBKDF2 加盐哈希，绝不存明文
CREATE TABLE IF NOT EXISTS users (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT    NOT NULL UNIQUE,   -- 昵称（登录用）
    pw_hash    TEXT    NOT NULL,          -- PBKDF2 哈希
    salt       TEXT    NOT NULL,          -- 每个用户独立的盐
    created_at INTEGER NOT NULL
);

-- 会话表：登录后发的 token（只存 token 的 sha256，泄露数据库也拿不到可用 token）
CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT    PRIMARY KEY,
    user_id    INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

-- 存档表：每个用户一份，存整个 JSON
CREATE TABLE IF NOT EXISTS saves (
    user_id    INTEGER PRIMARY KEY,
    data       TEXT    NOT NULL,
    updated_at INTEGER NOT NULL
);
