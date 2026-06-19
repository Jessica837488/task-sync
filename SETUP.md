# 云端同步配置指南

## 📖 如何获取 GitHub Token

云端同步功能使用 GitHub Gist 作为免费存储服务。需要配置 GitHub Token 才能使用。

### 第一步：创建 GitHub Token

1. **访问 Token 设置页面**  
   https://github.com/settings/tokens/new

2. **配置 Token**
   - **Note（名称）**: 输入 `Task Sync App`
   - **Expiration（过期时间）**: 选择 `No expiration`（不过期）
   - **Select scopes（权限）**: 勾选 `gist`（必须勾选！）

3. **生成 Token**  
   滚动到页面底部，点击 **"Generate token"** 按钮

4. **复制 Token** ⚠️ 重要
   - Token 只显示一次！
   - 立即复制并保存
   - Token 格式：`ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

---

## 🚀 如何使用云端同步

### 方法一：在线版本（推荐）

1. **打开应用**  
   https://test-jiaxishao-d9gnvlrh91eb1e5a5-1306240557.tcloudbaseapp.com/cloud-sync-final.html

2. **配置 Token**
   - 点击右上角 "☁️ 未连接" 按钮
   - 粘贴刚才复制的 GitHub Token
   - Gist ID **留空**（首次使用会自动创建）
   - 点击 "保存设置"

3. **开始使用**
   - 右上角显示 "云端已连接 ✓"
   - 添加的任务会自动同步到云端
   - 其他设备使用相同 Token 可查看同步任务

---

### 方法二：本地版本（离线使用）

如果不需要云端同步，可以使用本地版本：

**在线访问：**
```
https://test-jiaxishao-d9gnvlrh91eb1e5a5-1306240557.tcloudbaseapp.com/app.html
```

**或下载到本地：**
1. 下载 `app.html` 文件
2. 双击打开即可使用
3. 数据保存在浏览器 localStorage

---

## 🔧 多设备同步

### 在同一 Token 下共享任务

1. **设备 A**：配置 Token 后添加任务
2. **设备 B**：使用**相同的 Token** 配置
3. 两台设备的任务会自动同步！

### 邀请他人协作

1. 将你的 **GitHub Token** 分享给朋友（注意安全）
2. 朋友在应用中配置相同的 Token
3. 你们可以共享任务列表

⚠️ **安全提示**：Token 相当于密码，只分享给信任的人！

---

## ❓ 常见问题

### Q1: Token 泄露了怎么办？

**立即撤销 Token：**
1. 访问 https://github.com/settings/tokens
2. 找到对应的 Token
3. 点击 "Delete" 删除
4. 重新生成新的 Token

### Q2: 忘记保存 Token 怎么办？

**重新生成：**
1. 访问 https://github.com/settings/tokens
2. 删除旧的 Token
3. 按照"第一步"重新生成

### Q3: 可以不用云端同步吗？

**可以！** 使用 `app.html` 本地版本，所有数据保存在本地浏览器。

### Q4: Gist ID 是什么？

- **首次使用**：Gist ID **留空**，系统会自动创建
- **使用已有 Gist**：如果你之前创建过 Gist，可以填写 Gist ID 来继续使用

查看 Gist ID 方法：
```
Gist URL: https://gist.github.com/用户名/abc123def456
                                      ^^^^^^^^^^^^
                                      这就是 Gist ID
```

---

## 📊 技术说明

### 数据存储方式

| 版本 | 存储位置 | 同步方式 | 适用场景 |
|------|----------|----------|----------|
| `cloud-sync-final.html` | GitHub Gist | 自动同步 | 多设备、多人协作 |
| `app.html` | 浏览器 localStorage | 手动导出/导入 | 单设备、隐私优先 |

### GitHub Gist 限制

- ✅ 完全免费
- ✅ 无存储空间限制（单个文件最大 1MB）
- ✅ 支持私有 Gist
- ⚠️ Token 需要 `gist` 权限

---

## 🔗 相关链接

- **在线体验**：https://test-jiaxishao-d9gnvlrh91eb1e5a5-1306240557.tcloudbaseapp.com/cloud-sync-final.html
- **GitHub 仓库**：https://github.com/Jessica837488/task-sync
- **Token 管理**：https://github.com/settings/tokens

---

## 💡 提示

- Token 仅保存在你的浏览器本地，不会上传到服务器
- 清除浏览器数据会导致 Token 丢失，需要重新配置
- 建议将 Token 保存在密码管理器中

---

**如有问题，欢迎提 Issue！** 🎉
