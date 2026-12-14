# thingjs-roaming

面向 ThingJS 的路线编辑器和播放器。构建产物内置 Vue 运行时、图标和样式，可从原生 JS、Vue 或 React 初始化。项目提供已就绪的 ThingJS app、底座 coreIns 和业务回调。

## 安装

本地开发时在接入项目执行 `npm install E:/Project/thingjs-roaming`。远程仓库同步后，有权限的项目可使用以下命令。版本固定时在地址末尾加上 `#提交哈希`。

```sh
npm install git+https://github.com/yangtao2301-cell/thingjs-roaming.git
```

## 最小接入

```js
import { Roaming } from 'thingjs-roaming'
import 'thingjs-roaming/style.css'

const roaming = new Roaming({
  app,
  coreIns,
  storage: { sceneCode: 'CAMPUS', businessKey: '综合态势' },
  capture: { level: false }
})
await roaming.ready
roaming.open()
```

在 HTTPS 或 localhost 中运行，新增路线和点位使用浏览器 crypto.randomUUID。离开页面时调用 `roaming.destroy()`。实例启动后立即加载底座路线。点击纸飞机打开面板，选中点位并采集当前状态，再保存。编辑面板可直接预览当前完整草稿。

## 项目配置

以下示例中 store、api、panels 和业务方法均由项目提供。未配置的主题、弹窗和自定义项保持关闭。相机、层级默认开启。关闭的字段不参与采集、发布判断和恢复。

```js
const options = {
  app, coreIns,
  storage: {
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
- 时间、启用的采集字段均完整时发布，其他情况下保留上次发布版本。每条路线独立保存，UniqueCode 为 场景编码|业务标识|路线ID。底座需准备表单对象、UniqueCode、富文本字段和读写权限。读取使用 coreIns.Api.getTwinsObjectData，写入使用 JRM post、put、delete。版本 4 保留路线信息、点位列表、已发布点位三段 HTML 富文本及缩进 JSON。旧版 objectId、deviceType 在读取时移入 params，原 type 不变。

## API

```js
await roaming.ready
const routes = roaming.getRoutes()
const route = routes.find(item => item.published)
if (route) await roaming.play(route.id) // 播放指定路线的已发布版本
roaming.setStyle('entry', { left: '16px', top: '60px' })
const snapshot = await roaming.capture()
```

面板方法为 open、close。播放中可调用 pause、resume、stop。reload 会用底座数据替换本地编辑内容。setStyle 支持 entry、editor、player。回调包括 onReady、onEditorChange、onSave、onPlay、onStepChange、onPause、onResume、onStop、onComplete、onError。参数见 [类型声明](src/index.d.ts)。

## 开发

使用 Node 22.18+。执行 npm ci、npm test、npm run test:browser。浏览器测试依赖本机 Chrome，使用模拟场景和模拟底座。执行 npm run build 后将 dist 与源码一起提交，Git 安装无需在接入项目重新编译。
