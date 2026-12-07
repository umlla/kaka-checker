# 卡卡查克 · 云存档同步（Cloudflare Workers + D1）

用**昵称 + 密码**注册一个账号，存档跟着账号走：在 A 电脑登录上传，在 B 电脑登录就能拉回来。

## 目录里有什么

```
kaka-sync/
├─ wrangler.toml    ← 配置文件（只需改一处：database_id）
├─ src/index.js     ← 接口代码（不用改）
├─ schema.sql       ← 建表语句
└─ README.md        ← 本文件
```

---

## 第一步：建 D1 数据库（网页点几下）

1. 打开 https://dash.cloudflare.com 并登录
2. 左侧菜单点 **Storage & databases** → **D1 SQL Database**
3. 右上角 **Create database**，名字填 `kaka-save`，点 **Create**
4. 进入数据库后，页面上有一行 **Database ID**（一长串字符），**复制它**

然后建表：

5. 在数据库页面点顶部 **Console** 标签
6. 用记事本打开本目录的 `schema.sql`，全选复制，粘贴进 Console
7. 点 **Execute**（或 Ctrl+Enter），看到成功提示

> 免费版每个账号可建 10 个数据库，你已有 1 个，再建这个没问题。

---

## 第二步：改 wrangler.toml

用记事本打开 `wrangler.toml`，找到：

```toml
database_id = "在这里粘贴你的 database_id"
```

把引号里换成第一步复制的 ID，保存。

---

## 第三步：装 Wrangler 并登录

打开 PowerShell（开始菜单搜 PowerShell），执行：

```powershell
npm install -g wrangler
wrangler login
```

会弹浏览器让你授权 Cloudflare，点 **Allow**。

> 提示 `npm 不是内部或外部命令` 的话，先装 Node.js：https://nodejs.org （选 LTS）

---

## 第四步：部署

```powershell
cd D:\ex\kaka-sync
wrangler deploy
```

成功后终端会打印一个地址，类似：

```
https://kaka-sync.abc123xyz.workers.dev
```

**记下这个地址**，这就是你的接口地址。

---

## 第五步：验证

浏览器打开（换成你的地址）：

```
https://kaka-sync.abc123xyz.workers.dev/health
```

看到 `{"ok":true,"service":"kaka-sync"}` 就成功了。

---

## 第六步：在游戏里用

游戏 → 设置页 → 「☁️ 云端存档」：

1. 第一次：填昵称 + 密码，点 **注册**（或已有账号点 **登录**）
2. 登录后点 **上传到云端**
3. 换一台电脑：同样填昵称密码点 **登录**，再点 **从云端恢复**
4. 打开「自动同步」会定时帮你上传

登录状态会保留 30 天，过期后重新登录即可。

---

## 接口说明

| 方法 | 路径 | 需要登录 | 说明 |
|---|---|---|---|
| GET | `/health` | 否 | 健康检查 |
| POST | `/register` | 否 | `{name, password}` → `{token}` |
| POST | `/login` | 否 | `{name, password}` → `{token}` |
| GET | `/me` | 是 | 当前账号 |
| GET | `/load` | 是 | 读存档 |
| POST | `/save` | 是 | `{data, updated_at}` 写存档 |

登录接口返回的 `token` 放在请求头：`Authorization: Bearer <token>`。

冲突保护：云端记录比你提交的新时返回 `409 {conflict:true}`，不会覆盖；加 `"force": true` 强制覆盖。

---

## 安全说明

- 密码用 **PBKDF2-SHA256（10 万次迭代 + 每用户独立盐）** 存储，数据库泄露也拿不到明文密码
- token 只存它的 SHA-256，即使数据库泄露也拿不到可用 token
- token 有效期 30 天，过期自动失效
- 昵称规则：2~16 位，中文/字母/数字/下划线/短横线
- 密码规则：6~64 位

---

## 常见问题

**Q：忘了密码怎么办？**
目前没有找回功能（没做邮箱）。可以在 D1 Console 里删掉账号重建：
```sql
DELETE FROM users WHERE name='你的昵称';
```
但存档会一起删掉，所以请务必先导出备份。

**Q：昵称会不会被别人抢注？**
会，昵称唯一。如果提示已被占用，换一个。

**Q：免费额度够吗？**
Worker 每天 10 万次请求、D1 每天 10 万行写。正常一天几十次，用不完。

**Q：部署报 database_id 错误？**
第一步的 ID 没粘对，重新复制（注意别带空格）。
