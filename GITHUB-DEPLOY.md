# GitHub Pages 托管指南

本指南将帮助您将项目部署到 GitHub Pages 完全免费的静态托管服务。

## 🚀 快速开始（5分钟部署）

### 步骤 1：创建 GitHub 仓库

1. 登录 [GitHub](https://github.com)
2. 点击右上角 `+` → `New repository`
3. 填写仓库信息：
   - **Repository name**: 输入仓库名称（例如：`youan-website`）
   - **Description**: 可选，填写仓库描述
   - **Public/Private**: 选择 `Public`（免费）
   - **Add a README file**: 可选勾选
4. 点击 `Create repository`

### 步骤 2：上传文件到 GitHub

#### 方法 A：使用 GitHub 网页上传（推荐新手）

1. 在新创建的仓库页面，点击 `Add file` → `Upload files`
2. 将以下文件拖拽到上传区域：
   - `index.html`
   - `styles.css`
   - `script.js`
   - `.gitignore`
   - `README.md`
3. 填写提交信息：`Initial commit`
4. 点击 `Commit changes`

#### 方法 B：使用 Git 命令行（推荐开发者）

1. 在本地项目目录打开终端：
   ```bash
   cd F:\友安工作文件\projects
   ```

2. 初始化 Git 仓库：
   ```bash
   git init
   ```

3. 添加所有文件：
   ```bash
   git add .
   ```

4. 提交更改：
   ```bash
   git commit -m "Initial commit"
   ```

5. 关联远程仓库（替换为你的仓库地址）：
   ```bash
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   ```

6. 推送到 GitHub：
   ```bash
   git branch -M main
   git push -u origin main
   ```

### 步骤 3：启用 GitHub Pages

1. 进入你的 GitHub 仓库
2. 点击顶部的 `Settings` 标签
3. 在左侧菜单中找到 `Pages`（通常在 "Code and automation" 部分下）
4. 在 "Source" 部分：
   - **Source**: 选择 `Deploy from a branch`
   - **Branch**: 选择 `main`
   - **Folder**: 选择 `/ (root)`
5. 点击 `Save`

### 步骤 4：等待部署

GitHub 会自动部署你的网站，通常需要 1-5 分钟。

1. 在 `Settings` → `Pages` 页面，你会看到：
   ```
   Your site is live at:
   https://你的用户名.github.io/你的仓库名/
   ```

2. 如果显示 "Your site is deploying"，请耐心等待

3. 部署完成后，点击链接访问你的网站！

---

## 🎯 自定义域名（可选）

如果你有自己的域名，可以绑定到 GitHub Pages。

### 步骤 1：添加自定义域名

1. 进入仓库 `Settings` → `Pages`
2. 在 "Custom domain" 输入框中输入你的域名（例如：`www.youan.com`）
3. 点击 `Save`

### 步骤 2：配置 DNS

根据你的域名服务商，添加以下 DNS 记录：

#### 阿里云配置

```
类型: CNAME
主机记录: www
记录值: 你的用户名.github.io
TTL: 600
```

#### 腾讯云配置

```
记录类型: CNAME
主机记录: www
记录值: 你的用户名.github.io
TTL: 600
```

#### Cloudflare 配置

```
Type: CNAME
Name: www
Target: 你的用户名.github.io
Proxy status: DNS only（不要开启代理）
```

### 步骤 3：强制 HTTPS

1. 进入仓库 `Settings` → `Pages`
2. 在 "HTTPS" 部分，勾选 `Enforce HTTPS`
3. 等待证书生成（可能需要几分钟）

---

## 📝 项目文件说明

### 必需文件（3个）

- `index.html` - 主页面
- `styles.css` - 样式文件
- `script.js` - JavaScript 文件

### 配置文件（2个）

- `.gitignore` - Git 忽略配置
- `README.md` - 项目说明文档

---

## 🔧 修改网站内容

### 修改方式

1. **在 GitHub 网页上修改**（适合小改动）
   - 进入仓库
   - 点击要修改的文件
   - 点击右上角 `✏️` 编辑按钮
   - 修改完成后，在页面底部填写提交信息
   - 点击 `Commit changes`

2. **本地修改后推送**（适合大量改动）
   ```bash
   # 修改文件
   # 添加文件
   git add .
   # 提交
   git commit -m "Update content"
   # 推送
   git push
   ```

### 修改哪些内容

#### 修改公司信息
编辑 `script.js`：
```javascript
const companyName = "南昌友安软件咨询服务有限公司";
const phoneNumber = "133-1791-6012";
```

#### 添加新案例
编辑 `script.js` 中的 `cases` 数组：
```javascript
const cases = [
    // ... 已有案例
    {
        title: "新案例标题",
        client: "客户名称",
        industry: "行业",
        year: "2024",
        description: "案例描述",
        results: ["结果1", "结果2"],
        services: ["服务1", "服务2"]
    }
];
```

#### 修改样式
编辑 `styles.css`：
```css
:root {
    --primary-color: #2563eb; /* 修改主题色 */
}
```

#### 修改 Logo 和图片
编辑 `index.html`，替换图片 URL：
```html
<!-- Logo -->
<img src="你的Logo地址" alt="Logo">

<!-- 背景图片 -->
<img src="你的背景图片地址" alt="背景">
```

---

## 🔄 自动部署

每次你推送代码到 `main` 分支，GitHub Pages 会自动重新部署网站。

### 部署流程

1. 本地修改文件
2. `git add .`
3. `git commit -m "Update"`
4. `git push`
5. 等待 1-5 分钟
6. 网站自动更新！

### 查看部署状态

1. 进入仓库 `Settings` → `Pages`
2. 查看 "Recent deployments" 部分
3. 点击 "View deployment" 查看部署日志

---

## ❓ 常见问题

### Q1: 网站无法访问，显示 404

**A:**
1. 检查文件名是否为 `index.html`（小写）
2. 检查 GitHub Pages 是否已启用
3. 等待几分钟让部署完成

### Q2: 图片无法加载

**A:**
1. 确保图片 URL 是公开可访问的
2. 检查图片 URL 是否正确
3. 图片文件上传到 GitHub 仓库后，使用相对路径

### Q3: 修改后网站没有更新

**A:**
1. 检查代码是否已推送到 `main` 分支
2. 查看部署状态：`Settings` → `Pages`
3. 清除浏览器缓存并刷新
4. 如果部署失败，查看部署日志

### Q4: 如何将 GitHub Pages 设置为主域名？

**A:**
1. 仓库名必须为：`你的用户名.github.io`
2. 启用 GitHub Pages 后，网站地址为：`https://你的用户名.github.io`

### Q5: 自定义域名 HTTPS 无法开启

**A:**
1. 确保 DNS 记录已正确配置
2. 等待 24 小时让 DNS 传播完成
3. 检查 DNS 记录类型是否为 CNAME

---

## 📊 项目结构（最终）

```
你的仓库名/
│
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # JavaScript 文件
├── .gitignore          # Git 忽略配置
├── README.md           # 项目说明
└── GITHUB-DEPLOY.md    # 本文件
```

---

## 🎉 完成！

现在你的网站已经在 GitHub Pages 上运行了！

### 访问地址
- 标准地址：`https://你的用户名.github.io/你的仓库名/`
- 主域名（如果使用）：`https://www.youan.com`

### 管理网站
- 修改内容：编辑文件后推送到 GitHub
- 查看统计：GitHub 提供 Page Views 统计
- 自定义域名：按照上面的步骤绑定

---

## 📞 更多帮助

- [GitHub Pages 官方文档](https://docs.github.com/pages)
- [GitHub Pages 快速入门](https://pages.github.com/)

---

**祝您使用愉快！** 🚀
