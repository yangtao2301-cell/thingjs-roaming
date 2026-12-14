export function createDraft() {
  return { name: '园区漫游', groups: [{ id: 'default', name: '默认线路' }], steps: [] }
}

function readRoute(content) {
  if (content.startsWith('<h3>')) {
    const sections = [...content.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/g)].map((match) =>
      JSON.parse(match[1].replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&')),
    )
    return { ...sections[0], steps: sections[1], published: sections[2] }
  }
  if (!content.startsWith('<pre')) return JSON.parse(content)
  const json = content
    .slice(content.indexOf('>') + 1, content.lastIndexOf('</pre>'))
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&')
  return JSON.parse(json)
}

function formatRoute(route) {
  const code = (value) =>
    JSON.stringify(value, null, 2).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const block = (title, description, value) =>
    `<h3>${title}</h3><p>${description}</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">${code(value)}</pre>`
  return (
    block('路线信息', '路线标识、名称、排序和更新时间。', {
      schemaVersion: route.schemaVersion,
      group: route.group,
      order: route.order,
      updatedAt: route.updatedAt,
    }) +
    block('点位列表', '按播放顺序保存的点位、场景状态及过渡和停留时间。', route.steps) +
    block('已发布点位', '上一次完整采集并发布的点位；未发布时为 null。', route.published)
  )
}

function decode(content) {
  const route = readRoute(content)
  if (route.schemaVersion !== 4) {
    for (const step of [...route.steps, ...(route.published || [])]) {
      if (step.popups) step.popups = step.popups.map(({ type, ...params }) => ({ type, params }))
    }
  }
  return route
}

function createMemoryStorage(canPublish) {
  let saved = { draft: createDraft(), records: [] }
  return {
    persistent: false,
    async loadRoaming() {
      return structuredClone(saved)
    },
    async saveRoaming(draft) {
      const snapshot = JSON.parse(JSON.stringify(draft))
      const records = snapshot.groups.map((group) => {
        const steps = snapshot.steps.filter((step) => step.groupId === group.id)
        const old = saved.records.find((item) => item.group.id === group.id)
        return { group, steps, published: canPublish({ steps }) ? steps : (old?.published ?? null) }
      })
      saved = { draft: snapshot, records }
      return structuredClone(saved)
    },
  }
}

export function createStorage(coreIns, storage, canPublish) {
  const enabled = storage?.enabled
  if (enabled !== undefined && typeof enabled !== 'boolean')
    throw new TypeError('storage.enabled 必须是布尔值')
  // 旧版没有 enabled，传入业务标识时继续使用底座，配置不全时明确报错。
  const legacy = storage && ('sceneCode' in storage || 'businessKey' in storage)
  if (enabled === false || (enabled === undefined && !legacy)) return createMemoryStorage(canPublish)
  if (!coreIns) throw new Error('启用底座存储需要提供 coreIns')
  const { tag = 'MAN_YOU_PEI_ZHI', dataField = 'PEIZHISHUJU', businessKey, sceneCode } = storage
  if (!sceneCode || !businessKey) throw new Error('启用底座存储需要提供 sceneCode 和 businessKey')
  const prefix = sceneCode + '|' + businessKey + '|'
  function requestJrmData(url, data) {
    if (coreIns.Api.request?.request) return coreIns.Api.request.request({ url, method: 'post', data })
    return coreIns.Request.post(url, data)
  }
  async function loadRoaming() {
    const response = await coreIns.Api.getTwinsObjectData([tag])
    if (!response) throw new Error('未查询到漫游对象，请检查底座对象及查询权限')
    const records = (response[`${tag}[]`] || [])
      .filter((item) => item.UniqueCode.startsWith(prefix))
      .map((item) => ({
        uuid: item.uuid,
        needsFormat: !item[dataField].startsWith('<h3>'),
        ...decode(item[dataField]),
      }))
      .sort((a, b) => a.order - b.order)
    const draft = records.length
      ? {
          name: '园区漫游',
          groups: records.map((item) => item.group),
          steps: records.flatMap((item) => item.steps),
        }
      : createDraft()
    return { draft, records }
  }

  async function saveRoaming(draft, previous) {
    const deletedIds = []
    for (const old of previous.records) {
      if (!draft.groups.some((group) => group.id === old.group.id)) {
        await requestJrmData('/twinx/jrm/delete', { uuid: old.uuid })
        deletedIds.push(old.group.id)
      }
    }
    for (const [order, group] of draft.groups.entries()) {
      const steps = draft.steps.filter((step) => step.groupId === group.id)
      const old = previous.records.find((item) => item.group.id === group.id)
      if (
        old &&
        !old.needsFormat &&
        old.order === order &&
        JSON.stringify(old.group) === JSON.stringify(group) &&
        JSON.stringify(old.steps) === JSON.stringify(steps)
      )
        continue
      const route = {
        schemaVersion: 4,
        group,
        steps,
        order,
        published: canPublish({ steps }) ? steps : (old?.published ?? null),
        updatedAt: new Date().toISOString(),
      }
      const record = { UniqueCode: prefix + group.id, [dataField]: formatRoute(route) }
      if (old) record.uuid = old.uuid
      await requestJrmData(old ? '/twinx/jrm/put' : '/twinx/jrm/post', { tag, [tag]: record })
    }
    const loaded = await loadRoaming()
    if (loaded.records.some((item) => deletedIds.includes(item.group.id)))
      throw new Error('路线删除未在底座生效')
    return loaded
  }

  return { persistent: true, loadRoaming, saveRoaming }
}
