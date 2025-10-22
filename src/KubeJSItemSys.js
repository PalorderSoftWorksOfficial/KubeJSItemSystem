// Use directly in kubejs/server_scripts

// Custom Logging:
globalThis.log = {
    info: (...args) => console.log('[INFO]', ...args),
    warn: (...args) => console.warn('[WARN]', ...args),
    error: (...args) => console.error('[ERROR]', ...args)
};
globalThis.chatLog = msg => {
    onEvent('server.load', event => {
        event.server.players.forEach(player => player.tell(msg));
        console.info(msg);
    });
};
/**
 * @typedef {'right_click'|'left_click'|'use_on_block'|'craft'|'smelt'} ItemEventType
 * @typedef {'step_on'|'right_click'|'left_click'|'break'} BlockEventType
 * @typedef {'attack'|'death'|'spawn'} EntityEventType
 * @typedef {'login'|'logout'|'tick'} PlayerEventType
 * @typedef {ItemEventType|BlockEventType|EntityEventType|PlayerEventType} EventType
 * @typedef {'item'|'block'|'entity'|'player'} ObjectType
 */

/**
 * Create a new custom item
 * @param {{id: string, displayName: string, tooltip?: string, group?: string, stackSize?: number}} options
 */
globalThis.CreateItem = function ({ id, displayName, tooltip, group, stackSize }) {
    onEvent('item.registry', event => {
        const item = event.create(id)
            .displayName(displayName)
            .tooltip(tooltip || '')
            .group(group || '');
        if (stackSize) item.maxStackSize(stackSize);
        return item;
    });
}

/**
 * Create a new custom block
 * @param {{id: string, displayName: string, material: string, hardness: number, group?: string, lightLevel?: number}} options
 */
globalThis.CreateBlock = function ({ id, displayName, material, hardness, group, lightLevel }) {
    onEvent('block.registry', event => {
        const block = event.create(id)
            .material(material)
            .hardness(hardness)
            .displayName(displayName)
            .group(group || '');
        if (lightLevel) block.lightLevel(lightLevel);
        return block;
    });
}

/**
 * Link an event to an item, block, entity, or player
 * @param {{id?: string, type: ObjectType, eventType: EventType, whitelist?: string[], condition?: Function, callback: Function}} options
 */
globalThis.LinkEvent = function ({ id, type, eventType, whitelist, condition, callback }) {
    const handler = event => {
        if (whitelist && 'player' in event && !whitelist.includes(event.player.name)) return;

        if (id) {
            if (type === 'item' && event.item?.id !== id) return;
            if (type === 'block' && event.block?.id !== id) return;
            if (type === 'entity' && event.entity?.id !== id) return;
            if (type === 'player' && event.player?.id !== id) return;
        }

        if (condition && !condition(event)) return;
        callback(event);
    }

    switch (type) {
        case 'item':
            onEvent(`item.${eventType}`, handler);
            break;
        case 'block':
            if (eventType === 'step_on') onEvent('entity.step_on_block', handler);
            else onEvent(`block.${eventType}`, handler);
            break;
        case 'entity':
            onEvent(`entity.${eventType}`, handler);
            break;
        case 'player':
            onEvent(`player.${eventType}`, handler);
            break;
    }
}

/**
 * Link a custom item/block/entity/player to functionality of a mod object
 * Supports dynamic object type, event type, whitelist, and conditions
 * @param {{
 *   customId: string,
 *   mod?: string,
 *   modType?: string,
 *   objectType?: 'item'|'block'|'entity'|'player',
 *   eventType?: string,
 *   whitelist?: string[],
 *   condition?: Function,
 *   action: Function
 * }} options
 */
globalThis.LinkToModEvent = function ({
    customId,
    mod,
    modType,
    objectType = 'item',
    eventType,
    whitelist,
    condition,
    action
}) {
    // Default event type based on objectType
    if (!eventType) {
        switch (objectType) {
            case 'item': eventType = 'item.right_click'; break;
            case 'block': eventType = 'block.right_click'; break;
            case 'entity': eventType = 'entity.spawn'; break;
            case 'player': eventType = 'player.login'; break;
        }
    }

    onEvent(eventType, event => {
        // Player whitelist
        if (whitelist && event.player && !whitelist.includes(event.player.name)) return;

        // Custom ID matching
        if (objectType === 'item' && event.item?.id !== customId) return;
        if (objectType === 'block' && event.block?.id !== customId) return;
        if (objectType === 'entity' && event.entity?.id !== customId) return;
        if (objectType === 'player' && event.player?.id !== customId) return;

        // Mod prefix filtering
        const targetId = event.item?.id || event.block?.id || event.entity?.id || event.player?.id;
        if (mod && (!targetId || !targetId.startsWith(mod + ':'))) return;

        // Mod type filtering
        if (modType && !targetId.includes(modType)) return;

        // Custom condition
        if (condition && !condition(event)) return;

        // Call user-defined action
        action(event);
    });
},
globalThis.CrapTheShitOutOfThePlayer = function (player, durationSeconds = 10) {
    const ticks = durationSeconds * 2;
    let count = 0;
    const interval = setInterval(() => {
        if (count >= ticks) {
            clearInterval(interval);
            return;
        }
        chatLog("§k§c NULLNULLNULLNULLNULLNULLNULLNULLNULLNULLNULLNULLNULLNULLNULLNULLNULLNULLNULLN§r");
        count++;
    }, 1);
}
log.info('KubeJSItemSys.js loaded without errors (node js ONLY)');
chatLog('§aKubeJSItemSys.js loaded without errors');