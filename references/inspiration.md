# 网页案例怎么选、怎么用

先提出一个具体问题，例如“手机上怎样让访客同时看到器物细节和下一场课程？”或“这几个筛选项要占据多大面积？”打开相关案例的详情、原站或演示。先看一个能回答问题的案例，只有缺少某个维度时才补另一个。图库缩略图适合筛选，具体判断以实际看到的内容为准。

| 当前要解决的问题 | 入口与取用方式 |
|---|---|
| 整站的氛围、结构或某个主题的提示词 | [MotionSites](https://motionsites.ai/) 可按行业和页面部位筛选。按[站点使用条款](https://motionsites.ai/terms)，用其许可的访问方式查看单个条目或分析用户提供的预览。将有权使用的提示词转化为本项目的构图或镜头说明，保留在项目内。 |
| 想同时看模板演示、设计系统和构建提示词 | [VibeFather 中文](https://vibefather.ai/zh)。当前环境可用 VibeFather MCP 搜模板，读取详情、`get_design_md` 或 `get_prompt`。已有项目借视觉时优先读设计系统；按模板建新站才需要整份构建提示词。 |
| 滚动应该何时触发、展开或结束 | [Scrolltide 免费库](https://www.scrolltide.co/free)有滚动效果和模板。例如 [Selene](https://www.scrolltide.co/templates/selene)。先看具体演示，再取条目开放的提示词。 |
| 想把文字动画、卡片交互或动态背景用到 React 页面 | 在 [React Bits](https://www.reactbits.dev/) 打开组件演示，调整参数观察效果。需要复用时，在 Code 页签选择与项目一致的 JavaScript 或 TypeScript、普通 CSS 或 Tailwind 版本，核对所需依赖，再取用该组件源码。[官方代码仓库](https://github.com/DavidHDev/react-bits) |
| 某块背景需要流动纹理或着色器 | [Scroll Shaders](https://scrollshaders.com/shaders) 提供效果预览，例如 [Contour](https://scrollshaders.com/shaders/waves-lines/contour)。看运动速度、密度、循环点与前景文字的关系。要导出代码或视频时看条目的可用格式和许可。 |
| 组织页脚里真正要找的内容 | [Footer Design](https://www.footer.design/) 可按布局查实例，例如 [Baseten](https://www.footer.design/sites/baseten)。跟到原站观察多列导航、联系入口和版权信息在窄屏上的次序。 |
| 用户决定预约、订阅或下载前需要知道什么 | [CTA Gallery](https://www.cta.gallery/) 可按行为挑案例。看按钮动词、附近的解释、主次操作距离，并映射到自己的真实操作。案例本身不提供转化率证据。 |
| 产品中的字体、颜色角色和组件密度怎样统一 | [Refero Styles](https://styles.refero.design/) 的样式页可查看设计说明及样式变量。挑与当前表单、列表或导航有关的层级，再映射到项目已有的样式变量。 |
| 想参考成熟网站的配色、字体层级、组件或间距 | [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md#collection) 按网站类型收录设计规范。挑与当前场景接近的一份，读相关的设计规则，有预览时一起看。将用得上的做法映射到项目自己的内容和组件，优先遵循已有品牌规范。 |
| 首屏图片、标题和按钮怎样构图 | [Supahero](https://supahero.io/) 收录网站首屏。例如 [Better Stack 首屏](https://supahero.io/hero/better-stack)有截图与原站入口。先看图文重心，再到原站验证移动端裁切和交互。 |
| 需要同系列的 3D 物体，帮助识别具体概念 | [3dicons](https://3dicons.co/) 是“3D Icons”的一个具体素材来源。关注同组的视角、光向、留白和底色，按所选素材包的说明使用。 |
| 想找液态玻璃界面的视觉与动效案例 | [Liquid Glass Design](https://liquidglassdesign.com/) 收录 UI、视觉艺术和视频案例，也提供风格提示词。按当前组件挑选案例，观察透过玻璃的背景、边缘高光和文字可读性。 |
| 需要在照片或实时内容上叠一层玻璃控件 | [Glass by Samasante](https://glass.samasante.com/) 和[作者代码库](https://github.com/samasante/liquid-glass)可用于研究折射、边缘高光与交互。先找真正需要透出底图的位置，再试最简材质及普通实色的回退效果。 |

## 从案例写出可实现的提示

- **公开提示词。** 优先打开条目自带的复制或查看入口。找出对布局、视觉素材和交互的具体约束，把它们换成当前项目的内容和技术栈。直接使用模板、素材或代码时，查看本条目的许可及署名要求。遇到访问限制，可换开放案例或用已看到的视觉重新设计。
- **只有截图。** 看信息出现的顺序、主体相对画布的大小、图文共用的对齐线，以及内容如何切换疏密。写下自己在本项目选定的尺寸或断点。把从画面估算的数值与原作者给出的参数分清。
- **会动的案例。** 观察页面静止时、触发途中和动作结束后的画面，用触控或反向滚动再试一次。检查动画是随滚动进度变化还是进入视口后自行播放。实现时定义输入、被驱动的元素、终态、窄屏和减少动态效果的行为。只有视频时可以逐帧观察，明确视频无法验证的操作。
- **场景不同。** 主参考负责整体排版和图像语言。其他参考只解决明确的局部问题，让它们共用项目自己的字号、间距和色彩角色。浏览受限时，使用用户给的截图或项目素材，把新设计和外部观察说清楚。

例如，[VibeFather 水族馆案例](https://vibefather.ai/zh/templates/aquarium-exhibits-and-tickets-website)的公开说明把活动时间表和分时入场选择器放在同一参观流程。给印刷工作坊做开放日，可借它的预约逻辑，写出自己的实现提示：

> 用项目提供的印刷成品照片和真实场次。桌面把场次选择放在作品旁边，手机让日期紧挨预约入口。切换日期时更新时段和余位，售罄时段保留可读状态。调用项目原有预约入口。照片裁切要保留压印边缘，标题和场次共用一条左对齐线。

这样，参考提供的是一个可用的决定。场次数据、图片选择、版式以及最终验证都落实到自己的项目。
