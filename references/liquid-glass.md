# 液态玻璃组件选型

以现有项目的关键操作为起点。液态玻璃适合覆盖在插画、渐变或滚动内容上的少量控件。先看控件在静止、按下、松开和切换时的变化，再确定本项目用在哪个状态。[Liquid Glass Design 案例库](https://liquidglassdesign.com/) · [Liquid Glass UI 源码](https://github.com/bilalgursen/liquid-glass)

| 当前需要 | 可用组件与适配 |
|---|---|
| 庭院背景、封面或图表上的短摘要 | [GlassCard](https://liquidglass.onemorethink.dev/docs/card) 用带色磨砂承载内容，在边缘呈现折射。静态背景用默认设置，背景确实在动时再评估 `live` 的每帧开销。 |
| 同一页切换少量视图、时间范围或语言 | [GlassTabs 与 GlassLens](https://liquidglass.onemorethink.dev/docs/tabs) 用滑动高光标记选中项。已有可用的分段控件时，可以沿用它的键盘与状态逻辑，把效果加到选中层。 |
| 图片或深色背景上的单个主要操作 | [GlassButton](https://liquidglass.onemorethink.dev/docs/button) 可参考边缘高光和按压反馈。使用链接或按钮应对应原本的操作语义。 |
| 发布或保存需要等真实结果 | [GlassActionButton](https://liquidglass.onemorethink.dev/docs/action-button) 把按下、进行中、成功及失败反馈放在按钮里。回调返回业务操作本身的 Promise，拒绝时展示实际失败及重试提示。 |

接入原组件前，核对 React 19、Tailwind CSS v4、`@/` 路径别名，以及该组件的额外依赖，例如 GlassButton、GlassTabs 所需的 UI SDK。技术栈兼容时，按上游文档只取所需组件和共享文件，保留 [MIT 许可与版权声明](https://github.com/bilalgursen/liquid-glass/blob/main/LICENSE)。已有组件库或缺少上述条件时，复用本项目的控件、样式变量和事件，借鉴边缘高光、半透明底色或选中层移动。CSS 模糊方案可注明为磨砂玻璃近似效果。

验收时在亮、暗背景各走一遍实际操作，确认字和图标清楚、点击区可用、键盘焦点可见。开启减少动态效果时，直接显示选中或完成状态。渲染特性不可用时，控件仍应有足够遮盖力的底色，并保留正常操作与反馈。
