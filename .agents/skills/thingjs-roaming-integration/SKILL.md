---
name: thingjs-roaming-integration
description: 在业务项目接入 ThingJS 漫游，直接定制项目内漫游子包的 UI、交互、采集、播放与存储，并处理生命周期和回归验证。
---

# 接入 ThingJS 漫游

先定位承载场景的业务项目、场景就绪回调和销毁位置。用户询问原因时，先核对依赖和页面代码并解释。用户要求接入时，在业务项目完成初始化和验证，复用已有 ThingJS app。

## 识别项目与能力

从路由或页面入口追踪实际使用的场景初始化、注入或 store、工具栏、销毁路径及已有漫游实例。多应用按目标页面选工作区，检查异步场景切换、路由缓存与延迟返回，避免旧请求覆盖新实例。已有实例优先扩展，沿用宿主 app。

按用户目标列出可复用的代码位置、需封装的回调和缺失能力，再实施最小改动。核实楼层的稳定 ID、父级与切换完成信号，非标准层级用 capture.level 的 capture/restore 对接。弹窗跟踪现有打开、关闭和取数路径，保存可序列化的 type、params，空状态用 []，停止后用 signal 阻止异步回写。未找到必需接口时说明影响，先完成可独立验证的部分。不要虚构接口或用关闭功能来通过验收。

## 先识别依赖来源

从实际消费应用的 package.json、工作区配置、锁文件和 Vite 解析结果判断来源。业务页面接入只使用现有来源。用户明确要求迁入源码时，先按可用的 `thingjs-component-monorepo` 完成迁移。

### 仓库内源码子包

- 如果工作区包含同名子包，核实实际路径、exports 和类型声明。消费应用应使用 `workspace:*`，在工作区根安装依赖。若已有同名外部依赖与内部子包冲突，先追踪实际引用和项目意图，避免安装第二份组件。
- 保持包名和样式子路径导入。源码模式下直接运行宿主 dev 和 build，检查 Vue 单文件组件样式及图片是否加载。不要运行外部安装脚本、技能覆盖命令或要求预先构建 dist。以仓库根技能和子包实际 API 为准。

## 直接定制业务子包

已有接入时先复现并阅读当前项目定制和 UPSTREAM.md。按目标定位代码，直接在业务仓库修改。不要把项目样式堆到宿主全局覆盖层，不为单项目需求强加通用配置，不回写公共仓库。

| 需求 | 默认入口 |
| --- | --- |
| 入口、编辑器、播放器外观 | RoamingEntry.vue、RoamingEditor.vue、RoamingPlayer.vue、editor.css 和 buttons.css |
| 点位拖拽、滚动条 | useDrag.ts、useScrollbar.ts |
| 草稿、保存、交互状态 | useRoaming.ts |
| 快照与完整性、异步播放、持久化 | capture.ts、player.ts、storage.ts |
| 调用契约 | types.ts、index.ts 和业务调用处 |

保留用户已改行为。涉及数据格式时兼容旧记录，修改后同步相关类型、文档和回归测试。已有定制只验证实际启用项，新增验证目标行为和受影响的原功能。

## 绑定场景生命周期

Vue 3 示例适用于已有异步场景初始化的页面。合并到现有钩子，保留原有业务逻辑。其他框架使用对应的挂载和清理时机。

```ts
import { Roaming } from 'thingjs-roaming'
import 'thingjs-roaming/style.css'

let roaming: Roaming | undefined
let disposed = false

function disposeRoaming() {
  roaming?.destroy()
  roaming = undefined
}
```

在场景初始化成功的分支中执行以下代码。例如在 thingjs-demo-tree 的 `src/views/DashboardView.vue` 中，使用 `await initializeScene(...)` 返回的 `scene.app`。将示例中的 store、switchTheme、panels 和弹窗类型替换为项目真实实现，把错误处理接入项目已有的报错机制。

```ts
if (scene && !disposed) {
  disposeRoaming()
  let instance: Roaming | undefined
  try {
    instance = new Roaming({
      app: scene.app,
      capture: {
        camera: true,
        level: true,
        theme: {
          capture: () => store.currentTheme,
          restore: (theme, signal) => switchTheme(theme.id, theme.subTheme, signal)
        },
        popups: {
          capture: () => store.currentPopups,
          close: signal => panels.closeAll(signal),
          types: {
            building: { open: (_, params, signal) => panels.building(params, signal) }
          }
        }
      }
    })
    roaming = instance
    await instance.ready
    // 仅在要求自动展开时启用下一行
    // if (roaming === instance) instance.open()
  } catch (error) {
    if (instance && roaming === instance) disposeRoaming()
    console.error('漫游初始化失败', error)
  }
}
```

在已有的 `onBeforeUnmount` 中先设置 `disposed = true`，再调用 `disposeRoaming()`，最后销毁 ThingJS app。场景在同一页面被替换时，也要先清理旧实例。

- 默认通过纸飞机入口打开面板。嵌入已有工具栏时，确保 `ui.entry.container` 在初始化前存在，并按布局调整 `ui.entry.style`。
- 默认接入主题、层级、弹窗和相机 position、target。核对宿主层级接口，非标准层级提供采集和恢复回调。缺少业务接口时报告缺口，不能用空实现代替。仅在业务明确要求只接相机时用 `capture: { theme: false, level: false, popups: false }`。当前版本省略主题或弹窗会导致初始化失败。
- 未配置存储时路线仅保留在当前实例内。升级先确认旧配置和业务标识，保留原数据范围。当前版省略 enabled 但传 sceneCode 或 businessKey 会按底座配置校验；明确只用内存时传 enabled: false。需要底座持久化时，核对子包源码类型与 README，传入真实的 `coreIns`、`storage.enabled: true` 和业务存储参数。

## 验证接入

1. 运行业务项目已有的类型检查和构建。入口缺失时依次检查初始化分支是否执行、样式导入、控制台错误、`ui.entry.visible`、挂载容器和遮挡。
2. 在 localhost 或 HTTPS 下打开场景，确认只有一个入口，点击后可打开编辑器。使用临时草稿采集两个不同视角，核对主题、层级、相机双向量和弹窗（含无弹窗）并预览，避免覆盖已有路线。
3. 离开页面再进入，确认入口无残留、无重复。说明实际验证结果和未验证的环节，区分依赖安装、构建通过和页面可用。
4. 对照同级 [审查技能](../thingjs-roaming-audit/SKILL.md) 复核实际改动。缺少技能时按子包 README 和类型核对并说明限制。审查只读，回到接入流程修复范围内已确认的问题，重跑相关检查，直到通过或遇到明确的外部阻断。权限、真实底座写入、无法复现的行为单独列出，不反复尝试。
5. 报告接入位置、存储模式、已验证项及证据、未验证项与原因。用户要求持久化时，使用模拟底座或获准的测试环境验证销毁后重建仍能读取；仅在同一实例 reload 不足以证明持久化。业务联动按需验证恢复顺序和中途停止。
