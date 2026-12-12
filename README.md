# Web Design Director · 网页设计总指挥

一个用于新建、改版和评审 Web 界面的 Codex Skill。你可以从一句模糊的想法开始。它会先了解访客要做什么，给出能想象到的页面选项，和你确认方向后再实现。已有项目会先看现有页面、组件和操作流程。

[在线体验三种花店首页](https://l0x0hhh.github.io/web-design-director/) · [安装](#install) · [使用示例](#usage)

## 一家花店，三种首页

> 帮我给 Floraison 做个花店首页。我还说不清想要什么风格。

可以先想想，顾客点进来的第一件事是什么？点击截图，试试三种回答。

| [A · 法式浪漫](https://l0x0hhh.github.io/web-design-director/gift.html) | [B · 极简艺术](https://l0x0hhh.github.io/web-design-director/art.html) | [C · 清新生活](https://l0x0hhh.github.io/web-design-director/daily.html) |
|:---|:---|:---|
| [![花束旁的随花卡片入口](docs/assets/gift-preview.jpg)](https://l0x0hhh.github.io/web-design-director/gift.html) | [![黑陶红掌作品与取景切换](docs/assets/art-preview.jpg)](https://l0x0hhh.github.io/web-design-director/art.html) | [![按预算挑选今日花束](docs/assets/daily-preview.jpg)](https://l0x0hhh.github.io/web-design-director/daily.html) |
| **想给人送一束花**。看花礼详情，写一句祝福，加上落款再预览。 | **想看清一件作品**。切换全貌、花面和枝叶，放大查看细节。 | **想快速挑一束花**。筛选预算、选送达时段，把几束花放进花篮比较总价。 |

每页右上角都能切换案例。想离线体验，可以[下载 ZIP](https://github.com/l0x0hhh/web-design-director/archive/refs/heads/main.zip)，解压后双击 [docs/index.html](docs/index.html)。页面使用本地 HTML、CSS、JavaScript 和图片，浏览器直接打开即可。

花店、价格和配送信息都是演示数据。寄语与花篮只在当前页面保留，刷新后重置。花卉图片由 OpenAI 图像生成工具制作。

<a id="install"></a>

## 安装到 Codex

选择一种安装方式即可。核心设计流程包含在这个仓库里，其他设计 Skill 可按需使用。

### 让 Codex 安装

把下面这句话发给 Codex。仓库根目录就是 Skill 目录。

```text
$skill-installer 请安装 GitHub 上的 l0x0hhh/web-design-director，使用 --repo l0x0hhh/web-design-director --path . --name web-design-director
```

### 用 Git 安装

在 Windows PowerShell、macOS 或 Linux 终端运行以下命令，安装到当前用户的技能目录。

```sh
git clone https://github.com/l0x0hhh/web-design-director.git "$HOME/.agents/skills/web-design-director"
```

通过 Git 安装后，可以在终端更新。

```sh
git -C "$HOME/.agents/skills/web-design-director" pull --ff-only
```

安装后，在 Codex 输入 `$` 查找 `web-design-director`。若列表里还没出现，重启 Codex 再试。更多安装位置见 [Codex Skills 官方说明](https://developers.openai.com/codex/skills/)。

<a id="usage"></a>

## 使用示例

**方向还没想好**

```text
$web-design-director 帮我设计一个周末陶艺课的预约首页。
我有成品照片和课程表，风格还没定。先带我选方向，确认后再写页面。
```

**改版时保留熟悉的操作**

```text
$web-design-director 改一下现有订单列表。手机上勾选订单后，最后一行被底栏挡住了。
保留桌面端的批量发货和筛选逻辑，用现有组件修改，检查手机和桌面效果。
```

**只要评审意见**

```text
$web-design-director 评审这个预约页。第一次来的访客能找到最近的可约日期吗？
请指出具体位置、影响和验证方法，先别改文件。
```

核心流程见 [SKILL.md](SKILL.md)。还可以查看[设计参考来源](references/inspiration.md)、[成品评审指南](references/review.md)、[专项工具](references/specialists.md)和[液态玻璃选型](references/liquid-glass.md)。
