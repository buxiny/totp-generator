# TOTP Token Generator (基于时间的一次性密码生成器)

一个轻量级的、纯前端的动态基于时间的一次性密码 (TOTP) 生成器，直接在您的网络浏览器中运行。

## 功能特点

- **无需后端**: 100% 客户端应用程序。整个密码学运算过程安全地发生在您的浏览器内部。您的密钥永远不会离开您的机器。
- **极致轻量**: 在 UI 层面完全没有依赖。零虚拟 DOM (Virtual-DOM)，零前端框架（移除了 Vue/React），并使用极简的原生 CSS 替代了臃肿的 UI 库。
- **动态配置**: 实时自定义密钥、时间周期和生成的密码位数。
- **一键复制**: 使用现代 `navigator.clipboard` API 实现单击复制令牌功能。
- **URL 参数支持**: 通过 URL 轻松共享或书签保存预配置的密码生成器。

## 快速开始

因为这是一个没有任何构建步骤的纯 HTML/JS 应用程序，运行它只需打开文件一样简单：

1. 克隆或下载此代码库。
2. 在任何现代网络浏览器中打开 `index.html`。

就这么简单！

## URL 参数（自动配置）

您可以通过传递 URL 查询参数或哈希 (hash) 来自动填充生成器的状态。这对于将常用的密码器保存为书签非常完美。

- **`key`** (或哈希 `#`): Base32 编码的密钥。
- **`digits`**: 生成的 TOTP 的数字位数（默认值: 6）。
- **`period`**: 令牌有效的持续时间，单位为秒（默认值: 30）。
- **`algorithm`**: 哈希算法（默认值: SHA1）。

**示例：**

基础哈希密钥:
```
http://localhost:8080/#JBSWY3DPEHPK3PXP
```

完整的查询参数:
```
http://localhost:8080/?key=JBSWY3DPEHPK3PXX&digits=8&period=60&algorithm=SHA256
```

## 使用技术构建

- **HTML5 & Vanilla JS** - 核心布局和极度轻量的状态逻辑。
- **[OTPAuth](https://github.com/hectorm/otpauth)** - 用于 OTP 计算的微小独立 JavaScript 库 (`js/assets/otpauth-9.1.3.min.js`)。
- 包含了精心制作的、极简的布局样式，位于 `css/style.css` 内部。

> 最初基于 [Dan Hersam 的作品](https://github.com/jaden/totp-generator)，为了极致的性能和零依赖占用进行了重新架构和现代化改造。
