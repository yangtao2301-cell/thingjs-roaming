# 接入判据

## 先区分消费应用和组件实现

- Monorepo 下分开记录应用入口、组件子包、测试和示例。扫描命中的类定义、模拟实例和组件内部调用不能证明业务页面已接入。从路由沿 import 查到实际实例和清理路径。
- 对源码子包，核对工作区匹配规则、消费方 workspace 依赖、锁文件指向、exports、Vite 别名与类型路径。锁文件中 pnpm 生成的仓库内相对 link 属于正常解析，需核实最终路径是否越出工作区。关注旧外部安装脚本、旧 dist、重复 Vue 和子包内重复技能。仅对要求直接消费源码的项目检查无预构建运行、热更新和生产构建，缺乏运行证据时标记未验证。
- 追踪样式子路径及 Vue scoped 样式、图片和图标的实际加载。未生成 dist 或没有 CLI 安装记录不影响直接消费源码的项目。定制 UI 应与目标设计和业务布局对照，检查入口遮挡、只读模式和窄屏交互。

## 页面与业务行为

- 入口（package.json、src/index.ts、src/Roaming.vue、src/useRoaming.ts） 检查 ESM 命名导出 Roaming 与 thingjs-roaming/style.css 或等效样式加载。包内置 Vue 和图标，宿主可为原生、Vue 或 React。浏览器 DOM、挂载容器及 ThingJS app 就绪后 new Roaming({ app, capture })，SSR 推迟到客户端。依赖路线的操作应在 ready 成功后执行或确认内部已等待，检查失败处理。页面卸载或实例替换时 destroy()，检查异步初始化晚于卸载和重复挂载。close/stop 各有独立用途。新增点位、路线需要 crypto.randomUUID，核实 HTTPS 或 localhost 等安全上下文。
- 场景（src/capture.ts、src/player.ts） camera 默认开，检查可复制和赋值的 camera.position/target、flyTo({position,target,time})、isFlying。相机或层级启用时检查 camera.stopFlying()。lockCamera 开启需可读写 camera.control.enable。level 默认开，从 app.level.current 向上找 Campus、Building、Floor，需稳定 id、app.query('#'+id)[0] 和 app.level.change，切换后 current.id 要更新。Floor 先切 parentId。无标准层级可显式 capture.level=false 或提供 capture/restore，按业务需求判断是否接受。
- 业务状态（src/capture.ts） theme、custom 各项及自定义 level 需 capture()、restore(value, signal)。默认接入主题、层级、弹窗和相机。theme、popups 省略会导致初始化失败，显式 false 或 enabled:false 关闭。核对关闭项是否符合业务要求。custom 按需配置。相机 position、target 均须为三个有限数字组成的数组。快照按 JSON 往返，检查循环引用、丢失字段、非数据对象。发布需至少一点，每点启用的相机、主题、层级非空，custom 有对应键，弹窗为数组，transitionMs 和 stayMs 均是有限非负毫秒数，允许 0。草稿不完整可保留旧发布版本。play 传已发布路线 id。
- 弹窗与取消（src/player.ts） capture() 返回 [{type,params}]，无弹窗返回 []。提供 close(signal) 及每种 type 的 open(data,params,signal)。request(params,signal) 可省，此时 data 为 undefined。旧记录迁移由存储层处理。顺序为关窗、主题、层级、自定义项，再并发请求和飞行，按采集顺序开窗。检查异步回调停止后是否仍会写状态，允许等效取消机制，同步回调不强求声明 signal。
- 存储（src/storage.ts） storage.enabled 为 true 时启用底座，false 强制内存。省略开关时，出现 sceneCode 或 businessKey 即按旧版底座配置校验，否则使用内存。底座模式要求顶层 coreIns、storage.sceneCode 和 storage.businessKey 非空。默认 tag 为 MAN_YOU_PEI_ZHI，dataField 为 PEIZHISHUJU。读取 coreIns.Api.getTwinsObjectData([tag]) 的 tag+'[]'，核对 uuid、UniqueCode（场景编码|业务标识|路线ID）、富文本字段和查询权限。写入需要 coreIns.Api.request.request 或 coreIns.Request.post 及 JRM 新增、更新、删除权限。v4 存路线信息、点位列表、已发布点位三段富文本。默认内存模式仅当前实例有效，reload 回到上次保存状态，销毁后丢失。
- UI（src/Roaming.vue） 检查容器选择器或元素的存在时机及定位，entry/editor/player 可独立覆盖。隐藏入口时核实业务是否需要其他打开方式。editable:false 仅展示已发布路线播放入口，写权限另由底座控制。事件名、参数和公开方法对照子包 src/types.ts。
