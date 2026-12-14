# thingjs-roaming

面向 ThingJS 的路线编辑器和播放器。构建产物内置 Vue 运行时、图标和样式，可从原生 JS、Vue 或 React 初始化。项目提供已就绪的 ThingJS app 和业务回调。

本项目采用 [MIT 许可证](./LICENSE)。构建产物包含 Vue 和 Element Plus 图标，详见[第三方许可声明](./THIRD_PARTY_NOTICES.md)。ThingJS 引擎和业务底座由接入项目提供，授权及数据访问权限由各自的平台管理。

## 安装

安装 Node.js 和 Git 后，在业务项目根目录执行以下命令。公开仓库支持匿名读取，无需 GitHub 账号。要固定版本，可在地址末尾加上 `#提交哈希`。

```sh
npm install git+https://github.com/yangtao2301-cell/thingjs-roaming.git
```

## 在 Codex 中使用接入技能

安装组件后，在业务项目根目录按包管理器选择一条命令。安装依赖本身不会修改项目的技能目录。

```sh
pnpm exec thingjs-roaming init
# npm 项目
npm exec -- thingjs-roaming init
```

在 Codex 中打开该项目，输入 `$thingjs-roaming-integration 帮我接入漫游功能`。如果列表没有刷新，重启 Codex。也可输入 `$thingjs-roaming-audit 检查当前项目` 做只读审查。团队共享时，将两个技能目录连同子目录和各自的 `.thingjs-roaming.sha256` 一起提交。

- `pnpm exec thingjs-roaming status` 检查技能与已安装组件是否一致。缺失或不一致时返回非零退出码。
- 升级组件后运行 `pnpm exec thingjs-roaming update` 同步随包提供的技能。遇到本地修改或缺少校验记录时会保留原文件，确认可覆盖后再加 `--force`。
- 仅个人跨项目使用时，可在以上命令末尾加 `--global`，目标为 `~/.agents/skills/`。建议在项目级和用户级中选一种，避免重复显示。

## 从零接入与独立验收

以下以 Vue 3 项目 `thingjs-demo-tree` 为例。两个仓库放在同一父目录，业务项目使用 pnpm，已有可运行的 ThingJS 主场景。新项目可直接开始。已有接入的项目建议在独立测试分支验证，保留现有业务代码和路线数据。

### 1. 安装本地组件

从两个仓库的父目录开始执行。组件入口指向 `dist`，修改组件源码后需要重新构建。

```sh
cd thingjs-roaming
npm ci
npm run build
cd ../thingjs-demo-tree
pnpm install
pnpm add "thingjs-roaming@link:../thingjs-roaming"
```

本地链接用于联调。团队部署时改用可访问的 Git 版本，并固定到已验证的提交。

### 2. 安装并检查两个技能

在业务项目根目录继续执行。

```sh
pnpm exec thingjs-roaming init
pnpm exec thingjs-roaming status
```

确认 `.agents/skills/` 下有 `thingjs-roaming-integration` 和 `thingjs-roaming-audit`，且 `status` 返回成功。已有旧版技能时按上节说明运行 `update`。

### 3. 用新会话接入主场景

在 Codex 中打开业务项目，新建会话。为了验证技能能否自行识别项目，只提供业务目标，先不指定文件、初始化位置或实现方式。

> $thingjs-roaming-integration 帮我在当前项目的主场景中接入漫游功能。

检查接入结果是否复用了已就绪的 app、说明了存储模式，并在场景销毁前释放漫游实例。让接入会话完成自查、修复和复验。

在示例项目中执行以下命令。若开发服务已启动，直接打开现有页面。

```sh
pnpm type-check
pnpm build
pnpm dev
```

使用 localhost 或 HTTPS 打开主场景，确认只有一个漫游入口。用临时草稿采集两个不同视角，预览并中途停止，检查相机控制是否恢复。离开页面再返回，确认入口无残留或重复。内存模式重建实例后路线应消失。底座模式仅在获准的测试环境保存测试路线，重建实例后核对能否重新读取。

### 4. 另开会话独立审查

在同一业务项目新建会话，保留代码改动，无需复制上个会话的结论。

> $thingjs-roaming-audit 帮我全面检查当前项目的漫游功能接入情况，给出审查结果和存在的问题，暂时不要修改代码。

核对报告中的文件位置、触发条件和验证证据。将已确认的问题交回接入会话修复，再重复相关验收。单独记录因权限、接口或运行环境无法验证的部分。

### 5. 分轮增加业务能力

基础验收通过后，按项目需要逐轮发送以下提示。每轮复验通过后再继续，方便定位问题来源。

1. 帮我实现漫游过程中楼层状态的采集和恢复。
2. 帮我实现漫游过程中已有设备详情弹窗的采集和恢复。
3. 分析当前项目还有哪些业务状态适合纳入漫游，给出接入建议，暂时不要修改代码。

楼层切换后核对目标楼层和视角。弹窗核对设备、内容及展示顺序，并在请求返回前停止播放，确认迟到的响应不会重新打开弹窗。

### 6. 将现场问题带回组件仓库

保留组件版本、最小复现步骤、预期与实际表现、脱敏日志和审查结论。参考[存储兼容案例](docs/integration-cases/001-storage.md)，将通用问题记录到 `docs/integration-cases/`。组件缺陷补回归测试，接入失误更新接入技能，漏检问题补审查判据。

在组件仓库运行 `npm run verify`。验证通过后，回到本地链接的业务项目运行 `pnpm exec thingjs-roaming update` 和 `pnpm exec thingjs-roaming status`，重新验证原问题。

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

面板方法为 open、close。播放中可调用 pause、resume、stop。reload 会丢弃未保存的编辑，恢复当前实例上次保存的内容，启用底座后则重新读取底座数据。setStyle 支持 entry、editor、player。回调包括 onReady、onEditorChange、onSave、onPlay、onStepChange、onPause、onResume、onStop、onComplete、onError。参数见 [类型声明](src/index.d.ts)。

## 开发

使用 Node 22.18+。执行 `npm ci` 和 `npm run verify`，依次验证单元与 CLI 测试、构建、浏览器行为、实际打包与离线安装、类型快照和审查脚本。浏览器测试依赖本机 Chrome，使用模拟场景和模拟底座。执行 npm run build 后将 dist 与源码一起提交，Git 安装无需在接入项目重新编译。
