---
name: thingjs-roaming-integration
description: 在已有 ThingJS 场景中安装和初始化 thingjs-roaming，接入漫游入口、路线编辑器和播放器，或排查安装后入口不显示、重复挂载和页面退出后残留的问题。
---

# 接入 ThingJS 漫游

先定位承载场景的业务项目、场景就绪回调和销毁位置。用户询问原因时，先核对依赖和页面代码并解释。用户要求接入时，在业务项目完成初始化和验证，复用已有 ThingJS app。

## 识别项目与能力

从路由或页面入口追踪实际使用的场景初始化、注入或 store、工具栏、销毁路径及已有漫游实例。多应用按目标页面选工作区，检查异步场景切换、路由缓存与延迟返回，避免旧请求覆盖新实例。已有实例优先扩展，沿用宿主 app。

按用户目标列出可复用的代码位置、需封装的回调和缺失能力，再实施最小改动。核实楼层的稳定 ID、父级与切换完成信号，非标准层级用 capture.level 的 capture/restore 对接。弹窗跟踪现有打开、关闭和取数路径，保存可序列化的 type、params，空状态用 []，停止后用 signal 阻止异步回写。未找到必需接口时说明影响，先完成可独立验证的部分。不要虚构接口或用关闭功能来通过验收。

## 检查依赖

- 根据业务项目的 `packageManager` 和锁文件选择包管理器。已安装时先检查 `thingjs-roaming` 和 `thingjs-roaming/style.css` 能否解析，能解析就直接接入。
- 远程安装可用 `pnpm add git+https://github.com/yangtao2301-cell/thingjs-roaming.git`，npm 项目使用 `npm install` 加同一地址。沿用项目已有的版本固定策略。
- 同级目录本地联调可在业务项目执行 `pnpm add "thingjs-roaming@link:../thingjs-roaming"` 或 `npm install ../thingjs-roaming`。按真实路径调整。组件入口指向 dist，修改组件源码后需在组件仓库重新构建。不要把仅本机可用的链接当作团队部署依赖。
- npm 报 `workspace:*` 时检查是否在 pnpm 项目混用了 npm。出现 `Permission denied (publickey)` 时检查日志中实际使用的 Git 协议，用 `git ls-remote https://github.com/yangtao2301-cell/thingjs-roaming.git HEAD` 单独验证 HTTPS 访问。区分认证失败和网络超时。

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
  try {
    const instance = new Roaming({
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
    if (roaming === instance) disposeRoaming()
    console.error('漫游初始化失败', error)
  }
}
```

在已有的 `onBeforeUnmount` 中先设置 `disposed = true`，再调用 `disposeRoaming()`，最后销毁 ThingJS app。场景在同一页面被替换时，也要先清理旧实例。

- 默认通过纸飞机入口打开面板。嵌入已有工具栏时，确保 `ui.entry.container` 在初始化前存在，并按布局调整 `ui.entry.style`。
- 默认接入主题、层级、弹窗和相机 position、target。核对宿主层级接口，非标准层级提供采集和恢复回调。缺少业务接口时报告缺口，不能用空实现代替。仅在业务明确要求时显式关闭对应项。
- 未配置存储时路线仅保留在当前实例内。升级先确认旧配置和业务标识，保留原数据范围。当前版省略 enabled 但传 sceneCode 或 businessKey 会按底座配置校验；明确只用内存时传 enabled: false。需要底座持久化时，核对所安装版本的类型声明与 README，传入真实的 `coreIns`、`storage.enabled: true` 和业务存储参数。

## 验证接入

1. 运行业务项目已有的类型检查和构建。入口缺失时依次检查初始化分支是否执行、样式导入、控制台错误、`ui.entry.visible`、挂载容器和遮挡。
2. 在 localhost 或 HTTPS 下打开场景，确认只有一个入口，点击后可打开编辑器。使用临时草稿采集两个不同视角，核对主题、层级、相机双向量和弹窗（含无弹窗）并预览，避免覆盖已有路线。
3. 离开页面再进入，确认入口无残留、无重复。说明实际验证结果和未验证的环节，区分依赖安装、构建通过和页面可用。
4. 对照同级 [审查技能](../thingjs-roaming-audit/SKILL.md) 复核实际改动。缺少技能时按已安装包 README 和类型核对并说明限制。审查只读，回到接入流程修复范围内已确认的问题，重跑相关检查，直到通过或遇到明确的外部阻断。权限、真实底座写入、无法复现的行为单独列出，不反复尝试。
5. 报告接入位置、存储模式、已验证项及证据、未验证项与原因。用户要求持久化时，使用模拟底座或获准的测试环境验证销毁后重建仍能读取；仅在同一实例 reload 不足以证明持久化。业务联动按需验证恢复顺序和中途停止。
