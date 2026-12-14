# 001 无底座接入与旧路线迁移

旧版把 JRM 作为初始化前提。改为可选后，如果只认 enabled: true，原有项目会读取空的内存实例，保存的修改在销毁后丢失。底座原记录仍在。

| 配置 | 预期 |
| --- | --- |
| 省略 storage 或空对象 | 仅当前实例有效 |
| enabled: false | 即使带旧参数也不访问底座 |
| enabled: true | 要求 coreIns、sceneCode、businessKey |
| 省略开关但含任一业务标识 | 沿用底座模式，缺必要参数时报错 |

升级时先查实际安装版本，保留原 coreIns、tag、dataField、sceneCode 和 businessKey，并显式设 enabled: true。不要更换业务标识，否则原路线会被筛掉。若临时版本已在内存中编辑，先记录未持久化的改动，再销毁实例。

## 验收

运行 npm run verify。tests/roaming.test.js 检查旧配置读写、开关优先级和草稿隔离，tests/browser.mjs 检查保存提示和模拟底座。现场在授权测试范围内读取已知路线，保存测试路线后销毁并重新创建实例，确认路线仍可读取。内存模式重建后应为空。

后续案例记录触发条件、影响、修复、验收与对应测试。配置语义改变时同步更新类型声明、审查快照、接入说明和审查判据。
