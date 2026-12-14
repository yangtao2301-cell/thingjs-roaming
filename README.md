# thingjs-roaming

Vue 3 + TypeScript 漫游源码组件。业务仓库持有完整子包，可以直接改界面、交互、采集与存储。通过 pnpm Workspace 引用，开发和生产均由宿主编译源码。

## 快速开始

在 Codex 打开**业务项目**，按顺序分别发送以下三段提示词。无需手动克隆组件仓库。完整步骤、跳过条件和排错方法见[漫游组件接入指南](docs/漫游组件接入指南.md)，可将该文件单独发给团队成员。

**① 首次安装用户级技能**。已有可用的迁移技能可跳过。

```text
请使用 $skill-installer 将以下技能安装到当前用户的 Codex 技能目录：
https://github.com/yangtao2301-cell/thingjs-roaming/tree/main/.agents/skills/thingjs-component-monorepo
```

**② 引入源码**。确认技能可用后，在同一业务项目新会话中发送。

```text
$thingjs-component-monorepo
请从默认 GitHub 仓库引入漫游组件到当前业务项目，保留已有定制，交付接入和审查技能及根目录指南，暂不修改业务页面。
```

**③ 接入页面**。引入成功后新建会话。

```text
$thingjs-roaming-integration
请在主场景接入漫游，复用已有场景和业务能力。说明缺失的业务回调、实际存储模式和验证结果。
```

## 手动引入业务仓库（可选）

手动操作时按以下顺序执行。

1. 将 src、package.json、tsconfig.json、测试、文档、许可证及第三方声明放在业务项目的 `packages/thingjs-roaming/`。不复制 Git 目录、依赖目录、标准仓库的锁文件或工作区配置。用 UPSTREAM.md 记录初始来源与版本。已有子包先比较差异，保留项目修改。
2. 在宿主 pnpm-workspace.yaml 的 packages 中追加 `packages/*`。保留独立浏览器测试时，也将 `packages/thingjs-roaming/tests/host` 加入工作区匹配规则。在实际消费应用的 dependencies 下声明 `"thingjs-roaming": "workspace:*"`。使用业务根锁文件。Vue 3.5+ 与宿主共享，确保构建器支持 TypeScript 和 Vue 单文件组件。JavaScript 页面仍可直接 import。
3. 合并 .agents/skills 下的 thingjs-roaming-integration 和 thingjs-roaming-audit 到业务根同名目录，并把 `docs/漫游组件接入指南.md` 放入业务根 docs 目录。保留本地定制和相关资源。
4. 从业务根运行 `pnpm install`，然后按项目脚本运行 `pnpm dev` 和 `pnpm build`。开发时直接编辑子包源码，验证热更新和生产预览。与业务工程一起提交源文件、工作区配置和锁文件。

## 接入与个性化修改

在业务项目中开新会话，可直接使用以下提示词。

- `$thingjs-roaming-integration 帮我在主场景接入漫游，复用已有楼层、主题和设备弹窗。`
- `$thingjs-roaming-integration 直接修改子包播放器样式，与本项目工具栏保持一致，保留暂停和停止行为。`
- `$thingjs-roaming-audit 只读复核定制结果，检查采集、播放、数据兼容和页面销毁，列出未验证项。`

| 修改目标 | 源码入口 |
| --- | --- |
| 挂载、入口、编辑器、播放器 | [根组件](src/Roaming.vue)、[入口](src/RoamingEntry.vue)、[编辑器](src/RoamingEditor.vue)、[编辑器样式](src/editor.css)、[播放器](src/RoamingPlayer.vue) |
| 编辑流程、拖拽、滚动 | [状态和操作](src/useRoaming.ts)、[拖拽](src/useDrag.ts)、[滚动条](src/useScrollbar.ts) |
| 快照、播放、持久化 | [采集](src/capture.ts)、[播放引擎](src/player.ts)、[存储](src/storage.ts) |
| 对外调用和类型 | [入口](src/index.ts)、[类型](src/types.ts) |

## 默认接入

每个点位默认采集主题、层级、相机 position 和 target、弹窗。以下 store、switchTheme、panels 由项目提供，按实际弹窗类型注册处理函数，无弹窗时 currentPopups 为 []。

```js
import { Roaming } from 'thingjs-roaming'
import 'thingjs-roaming/style.css'

const roaming = new Roaming({
  app,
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
await roaming.ready
roaming.open()
```

在 HTTPS 或 localhost 中运行，新增路线和点位使用浏览器 crypto.randomUUID。离开页面时调用 `roaming.destroy()`。默认关闭底座存储，无需传入 coreIns 和 storage。路线仅保存在当前实例内，刷新页面或销毁实例后丢失。旧项目省略 enabled 但传入 sceneCode 或 businessKey 时仍按底座配置校验。新接入请显式设置开关，详见[存储迁移和回归案例](docs/integration-cases/001-storage.md)。点击纸飞机打开面板，选中点位并采集当前状态，再保存。编辑面板可直接预览当前完整草稿。

### 旧项目迁移

省略主题或弹窗配置会在初始化时报错。升级时补齐回调并重新采集缺少字段的旧点位。相机的 position 和 target 都必须是三个有限数字组成的数组。若明确只需相机，可传入 `capture: { theme: false, level: false, popups: false }`。主题和弹窗也兼容原有的 `{ enabled: false }`。

## 项目配置

以下示例中 store、api、panels 和业务方法均由项目提供。相机、层级默认开启。主题和弹窗需要业务回调，自定义项按需添加。关闭的字段不参与采集、发布判断和恢复。

```js
const options = {
  app, coreIns,
  storage: {
    enabled: true,
    tag: 'MAN_YOU_PEI_ZHI', dataField: 'PEIZHISHUJU',
    sceneCode: 'CAMPUS', businessKey: '综合态势'
  },
  ui: {
    container: '#screen',
    entry: { visible: true, container: '#toolbar', style: { position: 'static' } },
    editor: { style: { top: '5%', right: '24px', height: '90%' } },
    player: { style: { bottom: '40px' } },
    editable: true
  },
  debug: true,
  playback: { transitionMs: 2000, stayMs: 5000, loop: false, lockCamera: false },
  capture: {
    camera: true,
    level: true,
    theme: {
      capture: () => store.currentTheme,
      restore: theme => switchTheme(theme.id, theme.subTheme)
    },
    popups: {
      capture: () => store.currentPopups,
      close: () => panels.closeAll(),
      types: {
        building: {
          request: (params, signal) => api.building(params, signal),
          open: (data, params) => panels.building(data, params)
        },
        twin: { open: (_, params) => panels.twin(params) }
      }
    },
    custom: {
      layers: {
        enabled: true, name: '图层',
        capture: () => store.layers,
        restore: layers => switchLayers(layers)
      }
    }
  },
  events: {
    onEditorChange: open => panels.showSidebar(!open),
    onError: error => console.error(error)
  }
}
```

- 容器支持 DOM 元素和 CSS 选择器，默认 document.body。绝对定位时给容器设置 position: relative。三个区域各自覆盖公共容器。隐藏默认入口使用 entry.visible=false。只读模式 editable=false 仅展示已发布路线的播放入口，实际写权限由底座管理。debug=false 隐藏 JSON 预览。
- 主题建议包含 id、name 和可选的 subTheme。层级默认读取 Campus、Building 或 Floor。自定义层级可传入与主题相同的 capture、restore 对象。
- 每个点位单独保存可 JSON 序列化的快照。弹窗示例为 `[{type:'building',params:{buildingId:'B001'}}]`，无弹窗返回空数组。params 原样交给 request 和 open。无接口时 open 的首个参数为 undefined。请求失败只跳过该弹窗。
- 播放时先关闭弹窗，再恢复主题、层级、按配置顺序恢复自定义字段。并行发出弹窗请求并飞行，均结束后按采集顺序展示成功的弹窗，再计算停留时间。restore、request、open 的最后一个参数为 AbortSignal。业务回调需要自行响应取消，避免停止后写入项目状态。
- 过渡和停留单位为毫秒，0 表示立即完成。lockCamera 使用 app.camera.control.enable，结束后恢复原值。停止后保留当时的场景。
- 时间、启用的采集字段均完整时发布，其他情况下保留上次发布版本。启用底座存储后，每条路线独立保存，UniqueCode 为 场景编码|业务标识|路线ID。底座需准备表单对象、UniqueCode、富文本字段和读写权限。读取使用 coreIns.Api.getTwinsObjectData，写入使用 JRM post、put、delete。版本 4 保留路线信息、点位列表、已发布点位三段 HTML 富文本及缩进 JSON。旧版 objectId、deviceType 在读取时移入 params，原 type 不变。

## API

```js
await roaming.ready
const routes = roaming.getRoutes()
const route = routes.find(item => item.published)
if (route) await roaming.play(route.id) // 播放指定路线的已发布版本
roaming.setStyle('entry', { left: '16px', top: '60px' })
const snapshot = await roaming.capture()
```

面板方法为 open、close。播放中可调用 pause、resume、stop。reload 会丢弃未保存的编辑，恢复当前实例上次保存的内容，启用底座后则重新读取底座数据。setStyle 支持 entry、editor、player。回调包括 onReady、onEditorChange、onSave、onPlay、onStepChange、onPause、onResume、onStop、onComplete、onError。参数见 [类型声明](src/types.ts)。

## 标准仓库验证

使用 Node 22.18+、pnpm 和本机 Chrome。根目录执行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm verify
```

verify 执行 Vue 严格类型检查、核心行为测试，以及开发服务和生产构建的浏览器验证。tests/host 是通过 workspace:* 引用源码的自动化测试宿主，使用模拟相机和底座。生产测试产物在临时目录生成并清理。

真实项目需另测跨楼层、弹窗请求中途停止、离开重进和授权环境下的持久化。变更业务契约时同步更新类型、测试和对应技能。通用问题可按[存储兼容案例](docs/integration-cases/001-storage.md)记录。
